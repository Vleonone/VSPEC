import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { IsometricIcon } from '../components/IsometricIcon';
import { NavigationHeader } from '../components/NavigationHeader';

export default function ExplorePage() {
  const categories = [
    {
      id: 'documentation',
      title: 'Documentation',
      description: 'Start with clear, structured documentation.',
      link: '/workspace',
      linkText: 'Get Started',
      icon: 'documentation' as const
    },
    {
      id: 'api',
      title: 'API Reference',
      description: 'Complete info for developers to build with our API.',
      link: '/api-docs',
      linkText: 'Go to API Reference',
      icon: 'api' as const
    },
    {
      id: 'changelog',
      title: 'Changelog',
      description: 'Stay up to date with the latest product updates.',
      link: '/changelog',
      linkText: 'View Changelog',
      icon: 'changelog' as const
    },
    {
      id: 'analytics',
      title: 'Analytics',
      description: 'Track document performance and user engagement.',
      link: '/docs',
      linkText: 'View Analytics',
      icon: 'analytics' as const
    },
    {
      id: 'security',
      title: 'Security',
      description: 'Enterprise-grade security and compliance features.',
      link: '/docs',
      linkText: 'Security Center',
      icon: 'security' as const
    },
    {
      id: 'collaboration',
      title: 'Collaboration',
      description: 'Real-time editing with your team, anywhere.',
      link: '/collaboration',
      linkText: 'Start Collaborating',
      icon: 'collaboration' as const
    }
  ];

  const communityLinks = [
    {
      id: 'community',
      icon: 'community' as const,
      title: 'Join the community',
      description: 'Join our active community on Discord.',
      link: '#',
      linkText: 'Join Now'
    },
    {
      id: 'support',
      icon: 'support' as const,
      title: 'Need help?',
      description: 'Get in touch with our support team.',
      link: '#',
      linkText: 'Contact Support'
    }
  ];

  return (
    <div
      className="min-h-screen"
      style={{
        background: 'var(--color-bg-base)',
        fontFamily: 'Inter, sans-serif'
      }}
    >
      {/* Navigation Header */}
      <NavigationHeader
        pageTitle="Explore"
        showBack
        backTo="/"
        backLabel="Home"
      />

      {/* Main Content */}
      <div className="px-6 py-12">
        <div className="max-w-[1400px] mx-auto mb-16">
          <h1 style={{
          fontSize: '48px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          marginBottom: '16px',
          letterSpacing: '-0.02em'
        }}>
          Explore Vspec
        </h1>
        <p style={{
          fontSize: '20px',
          color: 'var(--text-muted)',
          maxWidth: '600px'
        }}>
          Everything you need to create, manage, and publish world-class documentation.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="max-w-[1400px] mx-auto">
        <h2 style={{
          fontSize: '24px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: '24px'
        }}>
          Explore by category
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {categories.map((category) => (
            <Link
              key={category.id}
              to={category.link}
              className="group block"
              style={{ textDecoration: 'none' }}
            >
              <div
                className="h-full p-8 rounded-2xl transition-all duration-500"
                style={{
                  background: '#FAFAFA',
                  border: '1px solid #E5E5E5',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08)';
                  e.currentTarget.style.borderColor = '#D4D4D4';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)';
                  e.currentTarget.style.borderColor = '#E5E5E5';
                }}
              >
                {/* Icon */}
                <div className="mb-6 flex justify-center">
                  <IsometricIcon type={category.icon} size={120} />
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '8px'
                  }}>
                    {category.title}
                  </h3>
                  <p style={{
                    fontSize: '14px',
                    color: 'var(--text-muted)',
                    marginBottom: '16px',
                    lineHeight: '1.5'
                  }}>
                    {category.description}
                  </p>

                  {/* Link */}
                  <div 
                    className="inline-flex items-center gap-2 transition-all duration-300"
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#FF4F00'
                    }}
                  >
                    <span>{category.linkText}</span>
                    <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Community & Support Section */}
        <h2 style={{
          fontSize: '24px',
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: '24px'
        }}>
          Community & support
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {communityLinks.map((item) => (
            <a
              key={item.id}
              href={item.link}
              className="group block"
              style={{ textDecoration: 'none' }}
            >
              <div
                className="flex items-center gap-6 p-8 rounded-2xl transition-all duration-500"
                style={{
                  background: '#FAFAFA',
                  border: '1px solid #E5E5E5',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.08)';
                  e.currentTarget.style.borderColor = '#D4D4D4';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.04)';
                  e.currentTarget.style.borderColor = '#E5E5E5';
                }}
              >
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div 
                    className="flex items-center justify-center"
                    style={{
                      width: '80px',
                      height: '80px',
                      background: '#FFFFFF',
                      borderRadius: '12px',
                      border: '1px solid #E5E5E5'
                    }}
                  >
                    <IsometricIcon type={item.icon} size={64} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 style={{
                    fontSize: '18px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '6px'
                  }}>
                    {item.title}
                  </h3>
                  <p style={{
                    fontSize: '14px',
                    color: 'var(--text-muted)',
                    marginBottom: '0'
                  }}>
                    {item.description}
                  </p>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0">
                  <div 
                    className="inline-flex items-center gap-2 transition-all duration-300"
                    style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#FF4F00'
                    }}
                  >
                    <span className="hidden sm:inline">{item.linkText}</span>
                    <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}