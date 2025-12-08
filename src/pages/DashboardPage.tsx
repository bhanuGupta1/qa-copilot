import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Loading } from '@/components/ui/Loading';
import { useDashboard } from '@/hooks/useDashboard';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FolderKanban, FileText, Bug, Plus } from 'lucide-react';

export function DashboardPage() {
  const navigate = useNavigate();
  const { stats, loading, error } = useDashboard();

  const SEVERITY_COLORS = {
    Critical: '#dc2626',
    High: '#ea580c',
    Medium: '#ca8a04',
    Low: '#16a34a',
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
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  const bugSeverityData = stats
    ? Object.entries(stats.bugsBySeverity).map(([name, value]) => ({
        name,
        value,
      }))
    : [];

  const hasData = stats && stats.totalProjects > 0;

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <Button onClick={() => navigate('/app/projects')}>
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Total Projects</CardTitle>
                <FolderKanban className="w-5 h-5 text-primary-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary-600">
                {stats?.totalProjects || 0}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Test Cases</CardTitle>
                <FileText className="w-5 h-5 text-green-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">
                {stats?.totalTestCases || 0}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Bug Reports</CardTitle>
                <Bug className="w-5 h-5 text-red-600" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">
                {stats?.totalBugs || 0}
              </p>
            </CardContent>
          </Card>
        </div>

        {hasData ? (
          <>
            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bug Severity Chart */}
              {stats.totalBugs > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Bugs by Severity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={bugSeverityData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => (value > 0 ? `${name}: ${value}` : '')}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {bugSeverityData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={SEVERITY_COLORS[entry.name as keyof typeof SEVERITY_COLORS]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              )}

              {/* Test Cases by Project Chart */}
              {stats.testCasesByProject.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Test Cases by Project</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={stats.testCasesByProject}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="projectName" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="count" fill="#0ea5e9" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              )}
            </div>
          </>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Getting Started</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Welcome to QA Copilot! Create your first project to start generating test
                cases and bug reports with AI.
              </p>
              <Button onClick={() => navigate('/app/projects')}>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Project
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
