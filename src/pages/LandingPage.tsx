import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { FileText, Bug, Code, Sparkles, Zap, Shield } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();
  
  console.log('📄 LandingPage is rendering');

  const features = [
    {
      icon: FileText,
      title: 'Test Case Generation',
      description: 'Transform requirements into comprehensive test cases with AI. Save hours of manual work.',
      color: 'bg-blue-500',
      lightColor: 'bg-blue-100',
    },
    {
      icon: Bug,
      title: 'Bug Report Generation',
      description: 'Convert rough bug descriptions into professional, structured bug reports instantly.',
      color: 'bg-red-500',
      lightColor: 'bg-red-100',
    },
    {
      icon: Code,
      title: 'Automation Scripts',
      description: 'Generate Playwright automation scripts from your test cases automatically.',
      color: 'bg-green-500',
      lightColor: 'bg-green-100',
    },
  ];

  const stats = [
    { icon: Sparkles, label: 'AI-Powered', value: '100%' },
    { icon: Zap, label: 'Time Saved', value: '80%' },
    { icon: Shield, label: 'Quality', value: 'High' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      {/* Navigation Bar */}
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bug className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold text-white">QA Copilot</span>
            </div>
            <Button
              variant="secondary"
              onClick={() => navigate('/auth')}
              className="bg-white text-blue-600 hover:bg-gray-100"
            >
              Sign In
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <span className="text-white font-medium">Powered by GPT-4</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            AI-Powered QA
            <br />
            <span className="bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              Testing Tool
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed">
            Generate test cases, bug reports, and automation scripts with the power of AI.
            <br />
            <strong>Save 80% of your time</strong> and improve quality instantly.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              onClick={() => navigate('/auth')}
              className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-10 py-6 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all"
            >
              Start Free →
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => navigate('/auth')}
              className="bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white/30 text-lg px-10 py-6"
            >
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full mb-3">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything you need for QA testing
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Three powerful AI features to transform your testing workflow
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border-2 border-gray-100"
                >
                  <div className={`w-16 h-16 ${feature.lightColor} rounded-2xl flex items-center justify-center mb-6`}>
                    <Icon className={`w-8 h-8 text-${feature.color.split('-')[1]}-600`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Get started in 3 simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Create Project</h3>
              <p className="text-gray-600 text-lg">
                Set up your testing project in seconds
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Input Requirements</h3>
              <p className="text-gray-600 text-lg">
                Paste your requirements or describe the bug
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mx-auto mb-6 shadow-lg">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Generate with AI</h3>
              <p className="text-gray-600 text-lg">
                Get professional test cases instantly
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to supercharge your QA workflow?
            </h2>
            <p className="text-xl text-white/90 mb-10 leading-relaxed">
              Join teams already using QA Copilot to save time and improve quality.
              <br />
              <strong>Start for free</strong> - no credit card required.
            </p>
            <Button
              size="lg"
              onClick={() => navigate('/auth')}
              className="bg-white text-blue-600 hover:bg-gray-100 text-xl px-12 py-6 shadow-2xl transform hover:scale-105 transition-all"
            >
              Get Started Now →
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Bug className="w-8 h-8 text-white" />
              <span className="text-2xl font-bold text-white">QA Copilot</span>
            </div>
            <div className="text-gray-400">
              &copy; 2024 QA Copilot. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
