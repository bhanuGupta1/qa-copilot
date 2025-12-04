import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { testCaseOperations } from '@/lib/firestore';
import { generateTestCases } from '@/lib/openaiService';
import type { TestCase } from '@/types';
import { Timestamp } from 'firebase/firestore';

export function useTestCases(projectId: string) {
  const { currentUser } = useAuth();
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTestCases = async () => {
    if (!projectId) return;

    try {
      setLoading(true);
      setError(null);
      const testCasesList = await testCaseOperations.list(projectId);
      setTestCases(testCasesList);
    } catch (err: any) {
      console.error('Error fetching test cases:', err);
      setError(err.message || 'Failed to fetch test cases');
    } finally {
      setLoading(false);
    }
  };

  const generateAndSaveTestCases = async (requirements: string, url?: string, module?: string) => {
    if (!currentUser) throw new Error('User not authenticated');

    try {
      // Generate test cases using OpenAI
      const generatedTestCases = await generateTestCases({ requirements, url, module });

      // Save each test case to Firestore
      const savePromises = generatedTestCases.map((testCase) =>
        testCaseOperations.create(projectId, {
          ...testCase,
          createdBy: currentUser.uid,
        })
      );

      await Promise.all(savePromises);
      await fetchTestCases();
    } catch (err: any) {
      console.error('Error generating test cases:', err);
      throw new Error(err.message || 'Failed to generate test cases');
    }
  };

  const deleteTestCase = async (testCaseId: string) => {
    try {
      await testCaseOperations.delete(projectId, testCaseId);
      await fetchTestCases();
    } catch (err: any) {
      console.error('Error deleting test case:', err);
      throw new Error(err.message || 'Failed to delete test case');
    }
  };

  useEffect(() => {
    fetchTestCases();
  }, [projectId]);

  return {
    testCases,
    loading,
    error,
    generateAndSaveTestCases,
    deleteTestCase,
    refetch: fetchTestCases,
  };
}
