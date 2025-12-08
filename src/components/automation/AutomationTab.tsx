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
          <p className="text-red-600 mb-4">Error: {error}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Test Case Selection */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Select Test Cases</CardTitle>
            <Button variant="secondary" size="sm" onClick={handleSelectAll}>
              {selectedTestCases.size === testCases.length ? 'Deselect All' : 'Select All'}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {testCases.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-600">No test cases available</p>
              <p className="text-sm text-gray-500 mt-2">
                Create test cases first to generate automation scripts
              </p>
            </div>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {testCases.map((testCase) => (
                <label
                  key={testCase.id}
                  className="flex items-start p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedTestCases.has(testCase.id)}
                    onChange={() => handleToggleTestCase(testCase.id)}
                    className="mt-1 mr-3"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{testCase.title}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      {testCase.type} • {testCase.priority} • {testCase.module}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Generate Actions */}
      {testCases.length > 0 && (
        <Card>
          <CardContent className="pt-6">
            {generateError && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{generateError}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => handleGenerate(false)}
                loading={generating}
                disabled={selectedTestCases.size === 0}
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Script
              </Button>
              <Button
                variant="secondary"
                onClick={() => handleGenerate(true)}
                loading={generating}
                disabled={selectedTestCases.size === 0}
              >
                <Save className="w-4 h-4 mr-2" />
                Generate & Save
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Selected: {selectedTestCases.size} test case{selectedTestCases.size !== 1 ? 's' : ''}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Generated Code */}
      {generatedCode && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Generated Playwright Script</CardTitle>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleCopyToClipboard}
                disabled={copied}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy to Clipboard
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                <code>{generatedCode}</code>
              </pre>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Saved Scripts */}
      {scripts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Saved Scripts ({scripts.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {scripts.map((script) => (
                <div
                  key={script.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-center">
                    <Code className="w-5 h-5 text-gray-400 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">{script.name}</p>
                      <p className="text-sm text-gray-500">
                        {script.framework} •{' '}
                        {script.createdAt?.toDate
                          ? script.createdAt.toDate().toLocaleDateString()
                          : 'N/A'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setGeneratedCode(script.code);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      View
                    </Button>
                    <button
                      onClick={() => handleDeleteScript(script.id)}
                      className="text-red-600 hover:text-red-700 p-2"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
