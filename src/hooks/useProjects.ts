import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { projectOperations, testCaseOperations, bugOperations } from '@/lib/firestore';
import type { Project } from '@/types';

export function useProjects() {
  const { currentUser } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    if (!currentUser) return;

    try {
      setLoading(true);
      setError(null);
      const projectsList = await projectOperations.list(currentUser.uid);
      setProjects(projectsList);
    } catch (err: any) {
      console.error('Error fetching projects:', err);
      setError(err.message || 'Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  const createProject = async (name: string, description: string, tags?: string[]) => {
    if (!currentUser) throw new Error('User not authenticated');

    try {
      const projectId = await projectOperations.create({
        name,
        description,
        createdBy: currentUser.uid,
        tags,
      });
      await fetchProjects();
      return projectId;
    } catch (err: any) {
      console.error('Error creating project:', err);
      throw new Error(err.message || 'Failed to create project');
    }
  };

  const updateProject = async (projectId: string, updates: Partial<Project>) => {
    try {
      await projectOperations.update(projectId, updates);
      await fetchProjects();
    } catch (err: any) {
      console.error('Error updating project:', err);
      throw new Error(err.message || 'Failed to update project');
    }
  };

  const deleteProject = async (projectId: string) => {
    try {
      await projectOperations.delete(projectId);
      await fetchProjects();
    } catch (err: any) {
      console.error('Error deleting project:', err);
      throw new Error(err.message || 'Failed to delete project');
    }
  };

  const getProjectStats = async (projectId: string) => {
    try {
      const [testCases, bugs] = await Promise.all([
        testCaseOperations.list(projectId),
        bugOperations.list(projectId),
      ]);

      return {
        testCaseCount: testCases.length,
        bugCount: bugs.length,
      };
    } catch (err: any) {
      console.error('Error fetching project stats:', err);
      return { testCaseCount: 0, bugCount: 0 };
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [currentUser]);

  return {
    projects,
    loading,
    error,
    createProject,
    updateProject,
    deleteProject,
    getProjectStats,
    refetch: fetchProjects,
  };
}
