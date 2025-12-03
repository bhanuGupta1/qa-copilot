import React from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';

export function ProjectsPage() {
  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
          <Button>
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
