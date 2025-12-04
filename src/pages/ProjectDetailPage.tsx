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
          <Button
            variant="ghost"
            onClick={() => navigate('/app/projects')}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </Button>
          <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
          {project.description && (
            <p className="text-gray-600 mt-2">{project.description}</p>
          )}
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={clsx(
                    'flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors',
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  )}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'test-cases' && (
            <Card>
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Test Cases tab - Coming soon</p>
              </div>
            </Card>
          )}
          {activeTab === 'bugs' && (
            <Card>
              <div className="text-center py-12">
                <Bug className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Bug Reports tab - Coming soon</p>
              </div>
            </Card>
          )}
          {activeTab === 'automation' && (
            <Card>
              <div className="text-center py-12">
                <Code className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Automation tab - Coming soon</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </AppShell>
  );
}
