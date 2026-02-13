import React from 'react';
import { useNavigate } from 'react-router';
import { Server, Zap, Shield, Globe } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Zap className="w-8 h-8 text-blue-500" />,
      title: 'Automated Docker Deployment',
      description: 'Upload your project and let our automated Docker pipeline handle the rest.'
    },
    {
      icon: <Globe className="w-8 h-8 text-blue-500" />,
      title: 'Instant Live URL Generation',
      description: 'Get a live URL instantly after deployment with automatic SSL certificates.'
    },
    {
      icon: <Server className="w-8 h-8 text-blue-500" />,
      title: 'NGINX Reverse Proxy Setup',
      description: 'Automatic NGINX configuration for optimal performance and routing.'
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-500" />,
      title: 'Secure User Authentication',
      description: 'Enterprise-grade security with encrypted data and secure sessions.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
              <Server className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold text-gray-900">DevDeploy</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-blue-500 font-medium">Features</a>
              <a href="#about" className="text-gray-600 hover:text-blue-500 font-medium">About</a>
              <a href="#documentation" className="text-gray-600 hover:text-blue-500 font-medium">Docs</a>
              <a href="#contact" className="text-gray-600 hover:text-blue-500 font-medium">Contact</a>
            </div>

            <div className="flex items-center gap-3">
              <Button
                onClick={() => navigate('/login')}
                variant="ghost"
                className="text-gray-700 hover:text-blue-500"
              >
                Login
              </Button>
              <Button
                onClick={() => navigate('/register')}
                className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
              >
                Register
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-6xl font-bold text-gray-900 mb-6">
              Deploy Your Projects Instantly<br />with Docker Automation
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
              DevDeploy is a powerful DevOps platform that automates your deployment workflow. 
              Upload your static website projects and get them live in seconds with Docker and NGINX.
            </p>
            <div className="flex gap-4 justify-center">
              <Button 
                onClick={() => navigate('/register')}
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 text-lg rounded-xl"
              >
                Start Deploying
              </Button>
              <Button 
                onClick={() => navigate('/login')}
                variant="outline"
                className="border-2 border-blue-500 text-blue-500 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl"
              >
                Login
              </Button>
              <Button 
                onClick={() => navigate('/register')}
                variant="outline"
                className="border-2 border-blue-500 text-blue-500 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl"
              >
                Register
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            Powerful Features for Modern DevOps
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 hover:border-blue-500"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              About DevDeploy
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              DevDeploy is a modern DevOps platform designed to simplify the deployment process. 
              Built with cutting-edge technology, we provide automated Docker containerization and 
              NGINX reverse proxy configuration to get your projects live in seconds.
            </p>
            <p className="text-lg text-gray-600">
              Whether you're a solo developer or part of a larger team, DevDeploy streamlines your 
              workflow and eliminates the complexity of manual deployment configurations.
            </p>
          </div>
        </div>
      </section>

      {/* Documentation Section */}
      <section id="documentation" className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            Getting Started
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-blue-500">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Create Account</h3>
              <p className="text-gray-600">
                Sign up for a free account to get started with DevDeploy. No credit card required.
              </p>
            </Card>
            
            <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-blue-500">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Upload Project</h3>
              <p className="text-gray-600">
                Zip your static website files and upload them through our intuitive dashboard.
              </p>
            </Card>
            
            <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-blue-500">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Deploy & Go Live</h3>
              <p className="text-gray-600">
                Watch your deployment happen in real-time and get your live URL instantly.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Have questions or need support? We're here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => window.location.href = 'mailto:support@devdeploy.app'}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 text-lg rounded-xl"
            >
              Contact Support
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/register')}
              className="border-2 border-blue-500 text-blue-500 hover:bg-blue-50 px-8 py-6 text-lg rounded-xl"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Server className="w-8 h-8 text-blue-500" />
              <span className="text-2xl font-bold text-gray-900">DevDeploy</span>
            </div>
            <div className="flex gap-8 text-gray-600">
              <a href="#" className="hover:text-blue-500">About</a>
              <a href="#" className="hover:text-blue-500">Documentation</a>
              <a href="#" className="hover:text-blue-500">Support</a>
              <a href="#" className="hover:text-blue-500">Contact</a>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-500">
            © 2026 DevDeploy. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};