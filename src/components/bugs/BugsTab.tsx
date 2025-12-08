import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Loading } from '@/components/ui/Loading';
import { useBugs } from '@/hooks/useBugs';
import { Trash2, Sparkles, ExternalLink } from 'lucide-react';
import type { BugSeverity } from '@/types';

interface BugsTabProps {
  projectId: string;
}

export function BugsTab({ projectId }: BugsTabProps) {
  const navigate = useNavigate();
  const { bugs, loading, error, generateAndSaveBug, deleteBug } = useBugs(projectId);
  const [rawDescription, setRawDescription] = useState('');
  const [severityHint, setSeverityHint] = useState('');
  const [environment, setEnvironment] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generateError, setGenerateError] = useState('');

  const handleGenerate = async () => {
    if (!rawDescription.trim()) {
      setGenerateError('Bug description is required');
      return;
    }

    setGenerating(true);
    setGenerateError('');

    try {
      await generateAndSaveBug(
        rawDescription,
        severityHint || undefined,
        environment || undefined
      );
      setRawDescription('');
      setSeverityHint('');
      setEnvironment('');
    } catch (err: any) {
      setGenerateError(err.message || 'Failed to generate bug report');
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (bugId: string) => {
    if (!confirm('Are you sure you want to delete this bug report?')) return;

    try {
      await deleteBug(bugId);
    } catch (err: any) {
      alert(err.message || 'Failed to delete bug report');
    }
  };

  const getSeverityColor = (severity: BugSeverity) => {
    switch (severity) {
      case 'Critical':
        return 'text-red-700 bg-red-100';
      case 'High':
        return 'text-orange-700 bg-orange-100';
      case 'Medium':
        return 'text-yellow-700 bg-yellow-100';
      case 'Low':
        return 'text-green-700 bg-green-100';
      default:
        return 'text-gray-700 bg-gray-100';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'text-blue-700 bg-blue-100';
      case 'In Progress':
        return 'text-purple-700 bg-purple-100';
      case 'Resolved':
        return 'text-green-700 bg-green-100';
      case 'Closed':
        return 'text-gray-700 bg-gray-100';
      default:
