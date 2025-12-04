import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Loading } from '@/components/ui/Loading';
import { useTestCases } from '@/hooks/useTestCases';
import { ChevronDown, ChevronRight, Trash2, Sparkles } from 'lucide-react';
import type { TestCase } from '@/types';

interface TestCasesTabProps {
  projectId: string;
}

export function TestCasesTab({ projectId }: TestCasesTabProps) {
  const { testCases, loading, error, generateAndSaveTestCases, deleteTestCase } = useTestCases(projectId);
  const [requirements, setRequirements] = useState('');
  const [url, setUrl] = useState('');
  const [module, setModule] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState('');
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const handleGenerate = async () => {
    if (!requirements.trim()) {
      setGenerateError('Requirements are required');
      return;
    }

    setGenerating(true);
    setGenerateError('');

    try {
      await generateAndSaveTestCases(requirements, url || undefined, module || undefined);
      setRequirements('');
      setUrl('');
      setModule('');
    } catch (err: any) {
      setGenerateError(err.message || 'Failed to generate test cases');
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (testCaseId: string) => {
    if (!confirm('Are you sure you want to delete this test case?')) return;

    try {
      await deleteTestCase(testCaseId);
    } catch (err: any) {
      alert(err.message || 'Failed to delete test case');
    }
  };

  const toggleRow = (testCaseId: string) => {
    const newExpanded = new Set(expandedRows);
    if (newExpanded.has(testCaseId)) {
      newExpanded.delete(testCaseId);
    } else {
      newExpanded.add(testCaseId);
    }
    setExpandedRows(newExpanded);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'P0': return 'text-red-600 bg-red-50';
      case 'P1': return 'text-orange-600 bg-orange-50';
      case 'P2': return 'text-yellow-600 bg-yellow-50';
      case 'P3': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'functional': return 'text-blue-600 bg-blue-50';
      case 'regression': return 'text-purple-600 bg-purple-50';
      case 'smoke': return 'text-green-600 bg-green-50';
      case 'negative': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
