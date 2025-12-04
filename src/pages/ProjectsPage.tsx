import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { Loading } from '@/components/ui/Loading';
import { ProjectModal } from '@/components/projects/ProjectModal';
import { useProjects } from '@/hooks/useProjects';
import { Plus, Edit, Trash2 } from 'lucide-react';
import type { Project } from '@/types';

export function ProjectsPage() {
  const navigate = useNavigate();
  const { projects, loading, error, createProject, updateProject, deleteProject, getProjectStats } = useProjects();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [projectStats, setProjectStats] = useState<Record<string, { testCaseCount: number; bugCount: number }>>({});
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    // Fetch stats for all projects
    const fetchStats = async () => {
      const stats: Record<string, { testCaseCount: number; bugCount: number }> = {};
      for (const project of projects) {
        stats[project.id] = await getProjectStats(project.id);
      }
      setProjectStats(stats);
    };

    if (projects.length > 0) {
      fetchStats();
    }
  }, [projects]);

  const handleCreateProject = async (name: string, description: string) => {
    await createProject(name, description);
  };

  const handleEditProject = async (name: string, description: string) => {
    if (!selectedProject) return;
    await updateProject(selectedProject.id, { name, description });
  };

  const handleDeleteProject = async (projectId: string) => {
    if (!confirm('Are you sure you want to delete this project? This will also delete all test cases, bugs, and automation scripts.')) {
      return;
    }

    setDeletingId(projectId);
    try {
      await deleteProject(projectId);
    } finally {
      setDeletingId(null);
    }
  };

  const openCreateModal = () => {
    setModalMode('create');
    setSelectedProject(null);
    setIsModalOpen(true);
  };

  const openEditModal = (project: Project) => {
    setModalMode('edit');
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <AppShell>
        <Loading size="lg" className="py-12" />
      </AppShell>
    );
  }

  if (error) {
    return (
      <AppShell>
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-red-600 mb-4">Error: {error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <Button onClick={openCreateModal}>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
        
        <Card>
          <CardContent className="text-center py-12">
            <p className="text-gray-600 mb-4">No projects yet</p>
            <p className="text-sm text-gray-500">
              Create your first project to get started
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
