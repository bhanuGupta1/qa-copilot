import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { automationScriptOperations, testCaseOperations } from '@/lib/firestore';
import { generateAutomationScript } from '@/lib/openaiService';
import type { AutomationScript, TestCase } from '@/types';

export function useAutomation(projectId: string) {
  const { currentUser } = useAuth();
  const [scripts, setScripts] = useState<AutomationScript[]>([]);
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    if (!projectId) return;

    try {
      setLoading(true);
      setError(null);
      const [scriptsList, testCasesList] = await Promise.all([
        automationScriptOperations.list(projectId),
        testCaseOperations.list(projectId),
      ]);
      setScripts(scriptsList);
      setTestCases(testCasesList);
    } catch (err: any) {
      console.error('Error fetching automation data:', err);
      setError(err.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const generateScript = async (testCaseIds: string[], saveToFirestore: boolean = false) => {
    if (!currentUser) throw new Error('User not authenticated');

    try {
      // Get selected test cases
      const selectedTestCases = testCases.filter((tc) => testCaseIds.includes(tc.id));

      if (selectedTestCases.length === 0) {
        throw new Error('No test cases selected');
      }

      // Generate automation script using OpenAI
      const code = await generateAutomationScript({
        testCases: selectedTestCases,
        framework: 'playwright',
      });

      // Optionally save to Firestore
      if (saveToFirestore) {
        const scriptName = `Automation Script - ${new Date().toLocaleDateString()}`;
        await automationScriptOperations.create(projectId, {
          name: scriptName,
          framework: 'playwright',
          code,
          createdBy: currentUser.uid,
        });
        await fetchData();
      }

      return code;
    } catch (err: any) {
      console.error('Error generating automation script:', err);
      throw new Error(err.message || 'Failed to generate automation script');
    }
  };

  const deleteScript = async (scriptId: string) => {
    try {
      await automationScriptOperations.delete(projectId, scriptId);
      await fetchData();
    } catch (err: any) {
      console.error('Error deleting script:', err);
      throw new Error(err.message || 'Failed to delete script');
    }
  };

  useEffect(() => {
    fetchData();
  }, [projectId]);

  return {
    scripts,
    testCases,
    loading,
    error,
    generateScript,
    deleteScript,
    refetch: fetchData,
  };
}
