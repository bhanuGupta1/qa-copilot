import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { FileText, Bug, Code } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: FileText,
      title: 'Test Case Generation',
      description: 'Transform requirements into comprehensive test cases with AI. Save hours of manual work.',
    },
    {
      icon: Bug,
      title: 'Bug Report Generation',
      description: 'Convert rough bug descriptions into professional, structured bug reports instantly.',
    },
    {
      icon: Code,
      title: 'Automation Scripts',
      description: 'Generate Playwright automation scripts from your test cases automatically.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            AI-Powered QA Testing Tool
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Generate test cases, bug reports, and automation scripts with the power of AI.
            Save time and improve quality.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/auth')}
            className="text-lg px-8 py-4"
          >
            Start Free
          </Button>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Everything you need for QA testing
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
