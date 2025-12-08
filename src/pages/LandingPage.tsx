import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { FileText, Bug, Code } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();
  
  console.log('📄 LandingPage is rendering');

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
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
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
                key={index}
                className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow duration-200"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Testimonials Placeholder */}
      <div className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Trusted by QA teams
        </h2>
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto text-center">
          <p className="text-gray-600 italic">
            Testimonials coming soon...
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-primary-600 rounded-2xl p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to supercharge your QA workflow?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join teams already using QA Copilot to save time and improve quality.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate('/auth')}
            className="text-lg px-8 py-4"
          >
            Get Started Now
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-600">
        <p>&copy; 2024 QA Copilot. All rights reserved.</p>
      </footer>
    </div>
  );
}
