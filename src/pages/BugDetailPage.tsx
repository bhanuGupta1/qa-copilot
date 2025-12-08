import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Loading } from '@/components/ui/Loading';
import { bugOperations } from '@/lib/firestore';
import { ArrowLeft } from 'lucide-react';
import type { Bug, BugStatus } from '@/types';

export function BugDetailPage() {
  const { projectId, bugId } = useParams<{ projectId: string; bugId: string }>();
  const navigate = useNavigate();
  const [bug, setBug] = useState<Bug | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const fetchBug = async () => {
      if (!projectId || !bugId) return;

      try {
        setLoading(true);
        const bugData = await bugOperations.get(projectId, bugId);
        setBug(bugData);
      } catch (error) {
        console.error('Error fetching bug:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBug();
  }, [projectId, bugId]);

  const handleStatusChange = async (newStatus: BugStatus) => {
    if (!projectId || !bugId) return;

    setUpdating(true);
    try {
      await bugOperations.update(projectId, bugId, { status: newStatus });
      setBug((prev) => (prev ? { ...prev, status: newStatus } : null));
    } catch (error) {
      console.error('Error updating bug status:', error);
      alert('Failed to update bug status');
    } finally {
      setUpdating(false);
    }
  };

  const getSeverityColor = (severity: string) => {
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

  const statusOptions = [
    { value: 'Open', label: 'Open' },
    { value: 'In Progress', label: 'In Progress' },
    { value: 'Resolved', label: 'Resolved' },
    { value: 'Closed', label: 'Closed' },
  ];

  if (loading) {
    return (
      <AppShell>
        <Loading size="lg" className="py-12" />
      </AppShell>
    );
  }

  if (!bug) {
    return (
      <AppShell>
        <Card className="text-center py-12">
          <p className="text-gray-600 mb-4">Bug report not found</p>
          <Button onClick={() => navigate(`/app/projects/${projectId}`)}>
            Back to Project
          </Button>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate(`/app/projects/${projectId}`)}
            className="mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Project
          </Button>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{bug.title}</h1>
              <div className="flex items-center gap-3 mt-2">
                <span
                  className={`px-3 py-1 rounded text-sm font-medium ${getSeverityColor(
                    bug.severity
                  )}`}
                >
                  {bug.severity}
                </span>
                <span className="text-gray-500">{bug.environment}</span>
              </div>
            </div>
            <div className="w-48">
              <Select
                label="Status"
                value={bug.status}
                onChange={(e) => handleStatusChange(e.target.value as BugStatus)}
                options={statusOptions}
                disabled={updating}
              />
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Description</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 whitespace-pre-wrap">{bug.description}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Steps to Reproduce</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2">
              {bug.stepsToReproduce.map((step, idx) => (
                <li key={idx} className="text-gray-700">
                  {step}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Expected Result</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{bug.expectedResult}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Actual Result</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{bug.actualResult}</p>
            </CardContent>
          </Card>
        </div>

        {bug.labels.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Labels</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {bug.labels.map((label, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
