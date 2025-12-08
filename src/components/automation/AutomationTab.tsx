import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';
import { useAutomation } from '@/hooks/useAutomation';
import { Code, Copy, Check, Sparkles, Trash2, Save } from 'lucide-react';

interface AutomationTabProps {
  projectId: string;
}

export function AutomationTab({ projectId }: AutomationTabProps) {
  const { scripts, testCases, loading, error, generateScript, deleteScript } =
    useAutomation(projectId);
  const [selectedTestCases, setSelectedTestCases] = useState<Set<string>>(new Set());
  const [generating, setGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState('');
  const [generateError, setGenerateError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleToggleTestCase = (testCaseId: string) => {
    const newSelected = new Set(selectedTestCases);
    if (newSelected.has(testCaseId)) {
      newSelected.delete(testCaseId);
    } else {
      newSelected.add(testCaseId);
    }
    setSelectedTestCases(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedTestCases.size === testCases.length) {
      setSelectedTestCases(new Set());
    } else {
      setSelectedTestCases(new Set(testCases.map((tc) => tc.id)));
    }
  };

  const handleGenerate = async (saveToDb: boolean = false) => {
    if (selectedTestCases.size === 0) {
      setGenerateError('Please select at least one test case');
      return;
    }

    setGenerating(true);
    setGenerateError('');

    try {
      const code = await generateScript(Array.from(selectedTestCases), saveToDb);
      setGeneratedCode(code);
    } catch (err: any) {
      setGenerateError(err.message || 'Failed to generate automation script');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      alert('Failed to copy to clipboard');
    }
  };

  const handleDeleteScript = async (scriptId: string) => {
    if (!confirm('Are you sure you want to delete this script?')) return;

    try {
      await deleteScript(scriptId);
    } catch (err: any) {
      alert(err.message || 'Failed to delete script');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Loading size="lg" className="py-12" />
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="text-center py-12">
