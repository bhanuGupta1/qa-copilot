import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { projectOperations, testCaseOperations, bugOperations } from '@/lib/firestore';
import type { DashboardStats } from '@/types';

export function useDashboard() {
  const { currentUser } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStats = async () => {
    if (!currentUser) return;

    try {
      setLoading(true);
      setError(null);

      // Fetch all projects for the user
      const projects = await projectOperations.list(currentUser.uid);

      // Fetch test cases and bugs for each project
      const projectStats = await Promise.all(
        projects.map(async (project) => {
          const [testCases, bugs] = await Promise.all([
            testCaseOperations.list(project.id),
            bugOperations.list(project.id),
          ]);

          return {
            projectName: project.name,
            testCases,
            bugs,
          };
        })
      );

      // Calculate totals
      const totalTestCases = projectStats.reduce(
        (sum, p) => sum + p.testCases.length,
        0
      );
      const totalBugs = projectStats.reduce((sum, p) => sum + p.bugs.length, 0);

      // Calculate bugs by severity
      const bugsBySeverity = {
        Critical: 0,
        High: 0,
        Medium: 0,
        Low: 0,
      };

      projectStats.forEach((p) => {
        p.bugs.forEach((bug) => {
          bugsBySeverity[bug.severity]++;
        });
      });

      // Calculate test cases by project
      const testCasesByProject = projectStats.map((p) => ({
        projectName: p.projectName,
        count: p.testCases.length,
      }));

      setStats({
        totalProjects: projects.length,
        totalTestCases,
        totalBugs,
        bugsBySeverity,
        testCasesByProject,
      });
    } catch (err: any) {
      console.error('Error fetching dashboard stats:', err);
      setError(err.message || 'Failed to fetch dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [currentUser]);

  return {
    stats,
    loading,
    error,
    refetch: fetchStats,
  };
}
