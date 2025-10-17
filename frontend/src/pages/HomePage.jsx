import React, { useEffect, useState } from 'react';
import { ArrowRight, Zap, Users, Calendar, TrendingUp, MousePointer, Cpu, BarChart3, Sparkles, Globe, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

const HomePage = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'AI-Powered Content Generation',
      description: 'Generate professional LinkedIn posts (text & polls) from a single keyword.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Multi-Account Management',
      description: 'Manage all your clients\' LinkedIn accounts from one central dashboard.'
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Daily Recurring Automation',
      description: 'Schedule once and let our AI post for you daily, hands-free.'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Smart Scheduling & Auto Hashtags',
      description: 'Automatically posts at optimal times with trending hashtags.'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Advanced Analytics',
      description: 'Visualize your performance with a detailed analytics dashboard.'
    },
    {
      icon: <MousePointer className="w-8 h-8" />,
      title: 'One-Click Posting',
      description: 'Generate content and hashtags instantly and post with a single click.'
    }
  ];

  const steps = [
    { number: '1', title: 'Connect Account(s)', description: 'Link your LinkedIn accounts securely to the platform' },
    { number: '2', title: 'Generate & Schedule Content', description: 'Use AI to create engaging posts and schedule them' },
    { number: '3', title: 'Automate & Analyze', description: 'Let AI handle posting while you track performance' }
  ];

  const useCases = [
    {
      title: 'Marketing Agencies',
      description: 'Manage multiple client accounts effortlessly and deliver consistent results.',
      benefits: ['Multi-account dashboard', 'Client reporting', 'Bulk scheduling']
    },
    {
      title: 'Social Media Managers',
      description: 'Automate your daily LinkedIn tasks and focus on strategy and engagement.',
      benefits: ['Time-saving automation', 'Content calendar', 'Performance insights']
    },
    {
      title: 'Founders',
      description: 'Build your personal brand on LinkedIn without the daily time commitment.',
      benefits: ['AI-powered writing', 'Consistent posting', 'Growth analytics']
    }
  ];

  const pricingTiers = [
    {
      name: 'Professional',
      price: '$29',
      period: '/month',
      description: 'Perfect for individuals',
      features: ['1 LinkedIn account', 'AI content generation', 'Basic analytics', 'Auto scheduling', '100 posts/month'],
      popular: false
    },
    {
      name: 'Agency',
      price: '$99',
      period: '/month',
      description: 'Best for growing teams',
      features: ['5 LinkedIn accounts', 'Advanced AI models', 'Advanced analytics', 'Priority support', 'Unlimited posts'],
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$299',
      period: '/month',
      description: 'For large organizations',
      features: ['Unlimited accounts', 'Custom AI training', 'White-label options', 'Dedicated support', 'API access'],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-primary text-text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-primary/90 backdrop-blur-lg border-b border-border-subtle">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-8 h-8 text-accent-primary" />
              <span className="text-2xl font-bold">PostPilot AI</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-text-secondary hover:text-accent-primary transition-colors">Features</a>
              <a href="#how-it-works" className="text-text-secondary hover:text-accent-primary transition-colors">How It Works</a>
              <a href="#pricing" className="text-text-secondary hover:text-accent-primary transition-colors">Pricing</a>
              <Button className="btn-primary bg-accent-primary text-bg-primary hover:bg-accent-hover">Start Free Trial</Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              The Ultimate LinkedIn Automation,
              <span className="text-accent-primary"> Powered by AI</span>
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
              Generate content, schedule posts for multiple accounts, and analyze your performance from a single dashboard. 
              Save hours every week with PostPilot AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button className="btn-primary bg-accent-primary text-bg-primary hover:bg-accent-hover px-8 py-6 text-lg font-semibold rounded-xl flex items-center gap-2 hover-lift">
                Start Your Free Trial
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button className="btn-secondary border-2 border-border-primary hover:border-accent-primary hover:text-accent-primary px-8 py-6 text-lg rounded-xl">
                Watch Demo
              </Button>
            </div>
            
            {/* Dashboard Mockup */}
            <div className="mt-16 relative" style={{ transform: `translateY(${scrollY * 0.1}px)` }}>
              <div className="relative mx-auto max-w-5xl">
                <div className="absolute inset-0 bg-accent-primary/20 blur-3xl rounded-full"></div>
                <div className="relative bg-bg-secondary border border-border-primary rounded-2xl p-4 shadow-2xl">
                  <div className="bg-bg-tertiary rounded-lg p-8 min-h-[400px] flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 bg-accent-primary/10 rounded-full flex items-center justify-center mx-auto">
                        <BarChart3 className="w-10 h-10 text-accent-primary" />
                      </div>
                      <p className="text-text-muted text-lg">PostPilot AI Dashboard Preview</p>
                      <div className="grid grid-cols-3 gap-4 mt-8 max-w-md mx-auto">
                        <div className="bg-bg-secondary p-4 rounded-lg">
                          <div className="text-2xl font-bold text-accent-primary">156</div>
                          <div className="text-sm text-text-muted">Posts</div>
                        </div>
                        <div className="bg-bg-secondary p-4 rounded-lg">
                          <div className="text-2xl font-bold text-accent-primary">12.5K</div>
                          <div className="text-sm text-text-muted">Reach</div>
                        </div>
                        <div className="bg-bg-secondary p-4 rounded-lg">
                          <div className="text-2xl font-bold text-accent-primary">8.2%</div>
                          <div className="text-sm text-text-muted">Engagement</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-bg-secondary/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Everything You Need to Dominate LinkedIn</h2>
            <p className="text-xl text-gray-300">Powerful features designed to save you time and maximize your impact</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="feature-card bg-bg-secondary border border-border-subtle rounded-2xl p-8 hover:border-accent-primary transition-all duration-300 hover-lift group">
                <div className="w-16 h-16 bg-accent-bg rounded-xl flex items-center justify-center mb-6 text-accent-primary group-hover:bg-accent-primary group-hover:text-bg-primary transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Get Started in 3 Simple Steps</h2>
            <p className="text-xl text-gray-300">From setup to automation in minutes</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-accent-primary rounded-2xl flex items-center justify-center mx-auto text-3xl font-bold text-bg-primary">
                    {step.number}
                  </div>
                  <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-border-primary"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 px-6 bg-bg-secondary/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Built for Professionals and Agencies</h2>
            <p className="text-xl text-gray-300">Tailored solutions for every use case</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <Card key={index} className="bg-bg-secondary border border-border-subtle rounded-2xl p-8 hover:border-accent-primary transition-all duration-300 hover-lift">
                <h3 className="text-2xl font-semibold mb-4 text-white">{useCase.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{useCase.description}</p>
                <ul className="space-y-3">
                  {useCase.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 className="w-5 h-5 text-accent-primary flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Future Vision Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gradient-to-r from-bg-secondary to-bg-tertiary border border-border-subtle rounded-2xl p-12 text-center">
            <Globe className="w-16 h-16 text-accent-primary mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-4 text-white">The Future is Multi-Platform</h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              We're expanding beyond LinkedIn. Coming soon: advanced poster generation features and seamless integrations 
              with Twitter, Instagram, and more platforms to power your entire social media strategy.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-bg-secondary/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-300">Choose the plan that fits your needs</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className={`relative bg-bg-secondary border rounded-2xl p-8 transition-all duration-300 hover-lift ${
                tier.popular ? 'border-accent-primary shadow-lg shadow-accent-primary/20' : 'border-border-subtle hover:border-accent-primary'
              }`}>
                {tier.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent-primary text-bg-primary px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className="text-center space-y-4">
                  <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                  <p className="text-gray-400">{tier.description}</p>
                  <div className="py-6">
                    <span className="text-5xl font-bold text-white">{tier.price}</span>
                    <span className="text-gray-400">{tier.period}</span>
                  </div>
                  <Button className={`w-full py-6 rounded-xl text-lg font-semibold ${
                    tier.popular 
                      ? 'bg-accent-primary text-bg-primary hover:bg-accent-hover' 
                      : 'bg-bg-tertiary text-white border border-border-primary hover:border-accent-primary hover:bg-accent-bg'
                  }`}>
                    Get Started
                  </Button>
                  <ul className="space-y-3 pt-6 text-left">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-300">
                        <CheckCircle2 className="w-5 h-5 text-accent-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-accent-primary rounded-2xl p-12 md:p-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-bg-primary mb-6">Ready to Transform Your LinkedIn Strategy?</h2>
            <p className="text-xl text-bg-primary/80 mb-8">Join thousands of professionals automating their LinkedIn presence</p>
            <Button className="bg-bg-primary text-accent-primary hover:bg-bg-secondary px-8 py-6 text-lg font-semibold rounded-xl flex items-center gap-2 mx-auto hover-lift">
              Get Started with PostPilot AI Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-secondary border-t border-border-subtle py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-8 h-8 text-accent-primary" />
                <span className="text-2xl font-bold text-white">PostPilot AI</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                The ultimate LinkedIn automation platform powered by AI. Save time, grow your presence, and dominate your industry.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Product</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#features" className="hover:text-accent-primary transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-accent-primary transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-accent-primary transition-colors">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white">Company</h4>
              <ul className="space-y-2 text-gray-300">
                <li><a href="#" className="hover:text-accent-primary transition-colors">About</a></li>
                <li><a href="#" className="hover:text-accent-primary transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-accent-primary transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border-subtle mt-12 pt-8 text-center text-gray-400">
            <p>© 2025 PostPilot AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;