/**
 * VSPEC Contact Sales Page
 * Professional enterprise contact form
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Building2,
  Users,
  Send,
  Check,
  Loader2,
  Globe
} from 'lucide-react';
import { useResponsive } from '../hooks/useResponsive';
import { NavigationHeader } from '../components/NavigationHeader';

interface FormData {
  name: string;
  email: string;
  company: string;
  role: string;
  teamSize: string;
  message: string;
}

export default function Contact() {
  const { isMobile, isTablet } = useResponsive();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    role: '',
    teamSize: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const teamSizeOptions = [
    { value: '', label: 'Select team size' },
    { value: '1-10', label: '1-10 employees' },
    { value: '11-50', label: '11-50 employees' },
    { value: '51-200', label: '51-200 employees' },
    { value: '201-500', label: '201-500 employees' },
    { value: '500+', label: '500+ employees' }
  ];

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '10px',
    border: '1px solid #E5E7EB',
    background: 'white',
    fontFamily: 'var(--font-sans)',
    fontSize: '15px',
    color: '#111827',
    outline: 'none',
    transition: 'all 0.2s ease',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: 'var(--font-sans)',
    fontSize: '14px',
    fontWeight: 600,
    color: '#374151',
    marginBottom: '8px',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)',
      fontFamily: 'var(--font-sans)',
    }}>
      {/* Header */}
      <NavigationHeader
        pageTitle="Contact Sales"
        showBack
        backTo="/pricing"
        backLabel="Pricing"
      />

      {/* Main Content */}
      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: isMobile ? '40px 20px' : '80px 40px',
      }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile || isTablet ? '1fr' : '1fr 1fr',
          gap: isMobile ? '40px' : '80px',
          alignItems: 'start',
        }}>
          {/* Left: Info Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: isMobile ? '32px' : '48px',
              color: '#111827',
              marginBottom: '16px',
              letterSpacing: '-0.02em',
            }}>
              Let's talk about Enterprise
            </h1>
            <p style={{
              fontFamily: 'var(--font-sans)',
              fontSize: isMobile ? '16px' : '18px',
              color: '#6B7280',
              lineHeight: 1.7,
              marginBottom: '40px',
            }}>
              Get personalized pricing and learn how VSPEC can help your organization create better documentation at scale.
            </p>

            {/* Benefits */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                { icon: Building2, title: 'Custom Deployment', desc: 'Private cloud or on-premises options' },
                { icon: Users, title: 'Unlimited Team', desc: 'Scale to any organization size' },
                { icon: Globe, title: 'Global Support', desc: 'Dedicated account manager 24/7' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, rgba(124, 133, 237, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <item.icon size={24} color="#6C63FF" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 style={{
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 600,
                      fontSize: '16px',
                      color: '#111827',
                      marginBottom: '4px',
                    }}>
                      {item.title}
                    </h3>
                    <p style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '14px',
                      color: '#6B7280',
                    }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Contact */}
            <div style={{
              marginTop: '48px',
              padding: '24px',
              background: '#F9FAFB',
              borderRadius: '16px',
              border: '1px solid #E5E7EB',
            }}>
              <p style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                fontWeight: 600,
                color: '#374151',
                marginBottom: '16px',
              }}>
                Prefer to reach us directly?
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <a href="mailto:enterprise@vspec.app" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  color: '#6C63FF',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '15px',
                  fontWeight: 500,
                }}>
                  <Mail size={18} />
                  enterprise@vspec.app
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {isSubmitted ? (
              <div style={{
                background: 'white',
                borderRadius: '24px',
                border: '1px solid #E5E7EB',
                padding: isMobile ? '40px 24px' : '64px 48px',
                textAlign: 'center',
                boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
              }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 24px',
                }}>
                  <Check size={40} color="white" strokeWidth={2.5} />
                </div>
                <h2 style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '28px',
                  color: '#111827',
                  marginBottom: '12px',
                }}>
                  Thank you!
                </h2>
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '16px',
                  color: '#6B7280',
                  lineHeight: 1.6,
                  marginBottom: '32px',
                }}>
                  We've received your inquiry and will get back to you within 24 hours.
                </p>
                <Link to="/pricing" style={{ textDecoration: 'none' }}>
                  <button style={{
                    padding: '14px 32px',
                    borderRadius: '10px',
                    border: 'none',
                    background: '#6C63FF',
                    color: 'white',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '16px',
                    cursor: 'pointer',
                  }}>
                    Back to Pricing
                  </button>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{
                background: 'white',
                borderRadius: '24px',
                border: '1px solid #E5E7EB',
                padding: isMobile ? '32px 24px' : '48px',
                boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)',
              }}>
                <h2 style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 700,
                  fontSize: '24px',
                  color: '#111827',
                  marginBottom: '8px',
                }}>
                  Get in touch
                </h2>
                <p style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '15px',
                  color: '#6B7280',
                  marginBottom: '32px',
                }}>
                  Fill out the form and we'll be in touch soon.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Name & Email Row */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: '16px',
                  }}>
                    <div>
                      <label style={labelStyle}>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Smith"
                        style={inputStyle}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#6C63FF'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E5E7EB'}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Work Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="john@company.com"
                        style={inputStyle}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#6C63FF'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E5E7EB'}
                      />
                    </div>
                  </div>

                  {/* Company & Role Row */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: '16px',
                  }}>
                    <div>
                      <label style={labelStyle}>Company *</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        required
                        placeholder="Acme Inc"
                        style={inputStyle}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#6C63FF'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E5E7EB'}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Your Role</label>
                      <input
                        type="text"
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        placeholder="Product Manager"
                        style={inputStyle}
                        onFocus={(e) => e.currentTarget.style.borderColor = '#6C63FF'}
                        onBlur={(e) => e.currentTarget.style.borderColor = '#E5E7EB'}
                      />
                    </div>
                  </div>

                  {/* Team Size */}
                  <div>
                    <label style={labelStyle}>Team Size *</label>
                    <select
                      name="teamSize"
                      value={formData.teamSize}
                      onChange={handleInputChange}
                      required
                      style={{
                        ...inputStyle,
                        cursor: 'pointer',
                        appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 16px center',
                      }}
                      onFocus={(e) => e.currentTarget.style.borderColor = '#6C63FF'}
                      onBlur={(e) => e.currentTarget.style.borderColor = '#E5E7EB'}
                    >
                      {teamSizeOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label style={labelStyle}>How can we help?</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your documentation needs..."
                      rows={4}
                      style={{
                        ...inputStyle,
                        resize: 'vertical',
                        minHeight: '120px',
                      }}
                      onFocus={(e) => e.currentTarget.style.borderColor = '#6C63FF'}
                      onBlur={(e) => e.currentTarget.style.borderColor = '#E5E7EB'}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      width: '100%',
                      padding: '16px 32px',
                      borderRadius: '12px',
                      border: 'none',
                      background: isSubmitting 
                        ? '#9CA3AF'
                        : 'linear-gradient(135deg, #6C63FF 0%, #6366F1 100%)',
                      color: 'white',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 700,
                      fontSize: '16px',
                      cursor: isSubmitting ? 'wait' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      marginTop: '8px',
                      transition: 'all 0.3s ease',
                      boxShadow: '0 4px 16px rgba(124, 133, 237, 0.4)',
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting) {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 8px 24px rgba(124, 133, 237, 0.5)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(124, 133, 237, 0.4)';
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={20} className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
