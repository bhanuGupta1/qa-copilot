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
    }
  };

  return (
    <div className="space-y-6">
      {/* Generation Form */}
      <Card>
        <CardHeader>
          <CardTitle>Generate Test Cases</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {generateError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{generateError}</p>
              </div>
            )}

            <Textarea
              label="Requirements"
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Paste your requirements or user story here..."
              rows={6}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="URL (Optional)"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com"
              />

              <Input
                label="Module (Optional)"
                value={module}
                onChange={(e) => setModule(e.target.value)}
                placeholder="e.g., Login, Dashboard"
              />
            </div>

            <Button
              onClick={handleGenerate}
              loading={generating}
              disabled={!requirements.trim()}
              className="w-full md:w-auto"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Test Cases
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Test Cases List */}
      <Card>
        <CardHeader>
          <CardTitle>Test Cases ({testCases.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Loading size="md" className="py-8" />
          ) : error ? (
            <div className="text-center py-8">
              <p className="text-red-600">{error}</p>
            </div>
          ) : testCases.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No test cases yet</p>
              <p className="text-sm text-gray-500 mt-2">
                Generate your first test cases using the form above
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10"></TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Module</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {testCases.map((testCase) => (
                    <React.Fragment key={testCase.id}>
                      <TableRow>
                        <TableCell>
                          <button
                            onClick={() => toggleRow(testCase.id)}
                            className="text-gray-500 hover:text-gray-700"
                          >
                            {expandedRows.has(testCase.id) ? (
                              <ChevronDown className="w-4 h-4" />
                            ) : (
                              <ChevronRight className="w-4 h-4" />
                            )}
                          </button>
                        </TableCell>
                        <TableCell className="font-medium">{testCase.title}</TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(testCase.type)}`}>
                            {testCase.type}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(testCase.priority)}`}>
                            {testCase.priority}
                          </span>
                        </TableCell>
                        <TableCell>{testCase.module}</TableCell>
                        <TableCell>
                          <button
                            onClick={() => handleDelete(testCase.id)}
                            className="text-red-600 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </TableCell>
                      </TableRow>
                      {expandedRows.has(testCase.id) && (
                        <TableRow>
                          <TableCell colSpan={6} className="bg-gray-50">
                            <div className="p-4 space-y-4">
                              <div>
                                <h4 className="font-semibold text-sm text-gray-700 mb-2">Steps:</h4>
                                <ol className="list-decimal list-inside space-y-1">
                                  {testCase.steps.map((step, idx) => (
                                    <li key={idx} className="text-sm text-gray-600">{step}</li>
                                  ))}
                                </ol>
                              </div>
                              <div>
                                <h4 className="font-semibold text-sm text-gray-700 mb-2">Expected Result:</h4>
                                <p className="text-sm text-gray-600">{testCase.expectedResult}</p>
                              </div>
                              {testCase.testData.length > 0 && (
                                <div>
                                  <h4 className="font-semibold text-sm text-gray-700 mb-2">Test Data:</h4>
                                  <ul className="list-disc list-inside space-y-1">
                                    {testCase.testData.map((data, idx) => (
                                      <li key={idx} className="text-sm text-gray-600">{data}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
