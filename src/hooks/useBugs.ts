import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { bugOperations } from '@/lib/firestore';
import { generateBugReport } from '@/lib/openaiService';
import type { Bug } from '@/types';

export function useBugs(projectId: string) {
  const { currentUser } = useAuth();
  const [bugs, setBugs] = useState<Bug[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBugs = async () => {
    if (!projectId) return;

    try {
      setLoading(true);
      setError(null);
      const bugsList = await bugOperations.list(projectId);
      setBugs(bugsList);
    } catch (err: any) {
      console.error('Error fetching bugs:', err);
      setError(err.message || 'Failed to fetch bugs');
    } finally {
      setLoading(false);
    }
  };

  const generateAndSaveBug = async (
    rawDescription: string,
    severityHint?: string,
    environment?: string
  ) => {
    if (!currentUser) throw new Error('User not authenticated');

    try {
      // Generate bug report using OpenAI
      const generatedBug = await generateBugReport({
        rawDescription,
        severityHint,
        environment,
      });

      // Save bug to Firestore
      await bugOperations.create(projectId, {
        ...generatedBug,
        status: 'Open',
        createdBy: currentUser.uid,
      });

      await fetchBugs();
    } catch (err: any) {
      console.error('Error generating bug report:', err);
      throw new Error(err.message || 'Failed to generate bug report');
    }
  };

  const updateBugStatus = async (bugId: string, status: Bug['status']) => {
    try {
      await bugOperations.update(projectId, bugId, { status });
      await fetchBugs();
    } catch (err: any) {
      console.error('Error updating bug status:', err);
      throw new Error(err.message || 'Failed to update bug status');
    }
  };

  const deleteBug = async (bugId: string) => {
    try {
      await bugOperations.delete(projectId, bugId);
      await fetchBugs();
    } catch (err: any) {
      console.error('Error deleting bug:', err);
      throw new Error(err.message || 'Failed to delete bug');
    }
  };

  useEffect(() => {
    fetchBugs();
  }, [projectId]);

  return {
    bugs,
    loading,
    error,
    generateAndSaveBug,
    updateBugStatus,
    deleteBug,
    refetch: fetchBugs,
  };
}
