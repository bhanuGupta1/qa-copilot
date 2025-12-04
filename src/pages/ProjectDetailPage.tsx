import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Loading } from '@/components/ui/Loading';
import { Button } from '@/components/ui/Button';
import { projectOperations } from '@/lib/firestore';
import { ArrowLeft, FileText, Bug, Code } from 'lucide-react';
import type { Project } from '@/types';
import clsx from 'clsx';

type TabType = 'test-cases' | 'bugs' | 'automation';

export function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('test-cases');

  useEffect(() => {
    const fetchProject = async () => {
      if (!projectId) return;

      try {
        setLoading(true);
        const projectData = await projectOperations.get(projectId);
        setProject(projectData);
      } catch (error) {
        console.error('Error fetching project:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [projectId]);

  if (loading) {
    return (
      <AppShell>
        <Loading size="lg" className="py-12" />
      </AppShell>
    );
  }

  if (!project) {
    return (
      <AppShell>
        <Card className="text-center py-12">
          <p className="text-gray-600 mb-4">Project not found</p>
          <Button onClick={() => navigate('/app/projects')}>
            Back to Projects
          </Button>
        </Card>
      </AppShell>
    );
  }

  const tabs = [
    { id: 'test-cases' as TabType, label: 'Test Cases', icon: FileText },
    { id: 'bugs' as TabType, label: 'Bug Reports', icon: Bug },
    { id: 'automation' as TabType, label: 'Automation', icon: Code },
  ];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
