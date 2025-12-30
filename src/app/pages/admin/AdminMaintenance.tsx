/**
 * Admin Maintenance Dashboard
 * Displays code health, i18n status, and system maintenance alerts
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle, CheckCircle, Info, XCircle,
  Globe, Code, Shield, Zap, RefreshCw,
  FileCode, Languages, Bug, Wrench,
  TrendingUp, Clock, Database, Server
} from 'lucide-react';
import { SUPPORTED_LOCALES } from '../../stores/i18nStore';

// Health report types
interface HealthIssue {
  type: 'error' | 'warning' | 'info';
  category: string;
  file: string;
  line?: number;
  message: string;
  suggestion?: string;
}

interface HealthReport {
  timestamp: string;
  summary: {
    total: number;
    errors: number;
    warnings: number;
    info: number;
    score: number;
  };
  categories: {
    [key: string]: {
      count: number;
      issues: HealthIssue[];
    };
  };
  i18n: {
    languages: { code: string; percentage: number }[];
    missingKeys: number;
  };
}

// Mock health data (in production, this would come from an API)
const mockHealthReport: HealthReport = {
  timestamp: new Date().toISOString(),
  summary: {
    total: 45,
    errors: 2,
    warnings: 18,
    info: 25,
    score: 85,
  },
  categories: {
    'i18n-hardcoded': { count: 25, issues: [] },
    'cleanup': { count: 12, issues: [] },
    'typescript': { count: 5, issues: [] },
    'security': { count: 2, issues: [] },
    'react-legacy': { count: 1, issues: [] },
  },
  i18n: {
    languages: SUPPORTED_LOCALES.map(l => ({
      code: l.code,
      percentage: 100,
    })),
    missingKeys: 387,
  },
};

export default function AdminMaintenance() {
  const [report, setReport] = useState<HealthReport>(mockHealthReport);
  const [isScanning, setIsScanning] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [lastScan, setLastScan] = useState<Date>(new Date());

  // Simulate scanning
  const runHealthCheck = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setLastScan(new Date());
      // In production, this would fetch from API
    }, 2000);
  };

  // Score color
  const getScoreColor = (score: number) => {
    if (score >= 90) return '#10B981';
    if (score >= 70) return '#F59E0B';
    if (score >= 50) return '#EF4444';
    return '#DC2626';
  };

  // Category icon
  const getCategoryIcon = (category: string) => {
    if (category.includes('i18n')) return Globe;
    if (category.includes('security')) return Shield;
    if (category.includes('react')) return Code;
    if (category.includes('typescript')) return FileCode;
    if (category.includes('cleanup')) return Bug;
    return Wrench;
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 700, color: '#1A1A1A', margin: 0 }}>
            System Maintenance
          </h1>
          <button
            onClick={runHealthCheck}
            disabled={isScanning}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 20px',
              background: '#6C63FF',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: isScanning ? 'not-allowed' : 'pointer',
              opacity: isScanning ? 0.7 : 1,
            }}
          >
            <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
            {isScanning ? 'Scanning...' : 'Run Health Check'}
          </button>
        </div>
        <p style={{ color: '#6B7280', fontSize: '14px', margin: 0 }}>
          Monitor code health, i18n status, and system performance
        </p>
        <p style={{ color: '#9CA3AF', fontSize: '12px', marginTop: '4px' }}>
          Last scan: {lastScan.toLocaleString()}
        </p>
      </div>

      {/* Health Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: '#FFFFFF',
          borderRadius: '16px',
          padding: '24px',
          marginBottom: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {/* Score Circle */}
          <div style={{ position: 'relative', width: '120px', height: '120px' }}>
            <svg viewBox="0 0 100 100" style={{ transform: 'rotate(-90deg)' }}>
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="8"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={getScoreColor(report.summary.score)}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${report.summary.score * 2.83} 283`}
                style={{ transition: 'stroke-dasharray 1s ease' }}
              />
            </svg>
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{
                fontSize: '32px',
                fontWeight: 700,
                color: getScoreColor(report.summary.score),
              }}>
                {report.summary.score}
              </span>
              <span style={{ fontSize: '12px', color: '#6B7280' }}>Health Score</span>
            </div>
          </div>

          {/* Summary Stats */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            <StatCard
              icon={XCircle}
              label="Errors"
              value={report.summary.errors}
              color="#EF4444"
            />
            <StatCard
              icon={AlertTriangle}
              label="Warnings"
              value={report.summary.warnings}
              color="#F59E0B"
            />
            <StatCard
              icon={Info}
              label="Info"
              value={report.summary.info}
              color="#3B82F6"
            />
            <StatCard
              icon={CheckCircle}
              label="Total Issues"
              value={report.summary.total}
              color="#6B7280"
            />
          </div>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* i18n Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(124, 133, 237, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Languages className="w-5 h-5" style={{ color: '#6C63FF' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1A1A1A', margin: 0 }}>
                i18n Translation Status
              </h3>
              <p style={{ fontSize: '12px', color: '#6B7280', margin: 0 }}>
                {report.i18n.missingKeys} hardcoded strings detected
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {report.i18n.languages.map(lang => {
              const localeInfo = SUPPORTED_LOCALES.find(l => l.code === lang.code);
              return (
                <div key={lang.code} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '20px', width: '28px' }}>{localeInfo?.flag}</span>
                  <span style={{ width: '80px', fontSize: '13px', color: '#374151' }}>
                    {localeInfo?.nativeName}
                  </span>
                  <div style={{ flex: 1, height: '8px', background: '#E5E7EB', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${lang.percentage}%`,
                      height: '100%',
                      background: lang.percentage === 100 ? '#10B981' : '#F59E0B',
                      borderRadius: '4px',
                      transition: 'width 0.5s ease',
                    }} />
                  </div>
                  <span style={{
                    width: '45px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: lang.percentage === 100 ? '#10B981' : '#F59E0B',
                    textAlign: 'right',
                  }}>
                    {lang.percentage}%
                  </span>
                </div>
              );
            })}
          </div>

          <div style={{
            marginTop: '16px',
            padding: '12px',
            background: report.i18n.missingKeys > 100 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <AlertTriangle className="w-4 h-4" style={{ color: report.i18n.missingKeys > 100 ? '#EF4444' : '#F59E0B' }} />
            <span style={{ fontSize: '13px', color: '#374151' }}>
              {report.i18n.missingKeys} strings need translation
            </span>
          </div>
        </motion.div>

        {/* Issues by Category */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'rgba(239, 68, 68, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Bug className="w-5 h-5" style={{ color: '#EF4444' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1A1A1A', margin: 0 }}>
                Issues by Category
              </h3>
              <p style={{ fontSize: '12px', color: '#6B7280', margin: 0 }}>
                Click to view details
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {Object.entries(report.categories)
              .sort((a, b) => b[1].count - a[1].count)
              .map(([category, { count }]) => {
                const Icon = getCategoryIcon(category);
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(isSelected ? null : category)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px',
                      background: isSelected ? 'rgba(124, 133, 237, 0.1)' : '#F9FAFB',
                      border: isSelected ? '1px solid rgba(124, 133, 237, 0.3)' : '1px solid transparent',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      textAlign: 'left',
                      width: '100%',
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: '#6B7280' }} />
                    <span style={{ flex: 1, fontSize: '13px', color: '#374151' }}>
                      {category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </span>
                    <span style={{
                      padding: '2px 8px',
                      background: count > 10 ? '#FEE2E2' : count > 5 ? '#FEF3C7' : '#E5E7EB',
                      color: count > 10 ? '#DC2626' : count > 5 ? '#D97706' : '#6B7280',
                      borderRadius: '12px',
                      fontSize: '12px',
                      fontWeight: 600,
                    }}>
                      {count}
                    </span>
                  </button>
                );
              })}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1A1A1A', marginBottom: '16px' }}>
            Quick Actions
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <ActionButton
              icon={Languages}
              label="Run i18n Check"
              description="Scan for missing translations"
              command="pnpm run i18n:check"
            />
            <ActionButton
              icon={Wrench}
              label="Auto-fix Issues"
              description="Fix safe issues automatically"
              command="pnpm run health:fix"
            />
            <ActionButton
              icon={FileCode}
              label="Generate Report"
              description="Create detailed JSON report"
              command="pnpm run health:report"
            />
            <ActionButton
              icon={Database}
              label="Clear Cache"
              description="Clear build and dev cache"
              command="pnpm run clean"
            />
          </div>
        </motion.div>

        {/* System Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{
            background: '#FFFFFF',
            borderRadius: '16px',
            padding: '24px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1A1A1A', marginBottom: '16px' }}>
            System Information
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <InfoRow icon={Server} label="Node Version" value="v20.x" />
            <InfoRow icon={Database} label="Build Tool" value="Vite 6.4.1" />
            <InfoRow icon={Code} label="React Version" value="19.1.0" />
            <InfoRow icon={Zap} label="TypeScript" value="5.8.3" />
            <InfoRow icon={Clock} label="Last Deploy" value={new Date().toLocaleDateString()} />
            <InfoRow icon={TrendingUp} label="Bundle Size" value="~1.2 MB (gzip: ~400 KB)" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon: Icon, label, value, color }: {
  icon: typeof XCircle;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div style={{
      padding: '16px',
      background: '#F9FAFB',
      borderRadius: '12px',
      textAlign: 'center',
    }}>
      <Icon className="w-5 h-5 mx-auto mb-2" style={{ color }} />
      <div style={{ fontSize: '24px', fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: '12px', color: '#6B7280' }}>{label}</div>
    </div>
  );
}

// Action Button Component
function ActionButton({ icon: Icon, label, description, command }: {
  icon: typeof Languages;
  label: string;
  description: string;
  command: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      style={{
        padding: '16px',
        background: '#F9FAFB',
        border: '1px solid #E5E7EB',
        borderRadius: '12px',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.2s',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
        <Icon className="w-4 h-4" style={{ color: '#6C63FF' }} />
        <span style={{ fontSize: '14px', fontWeight: 600, color: '#1A1A1A' }}>{label}</span>
      </div>
      <p style={{ fontSize: '12px', color: '#6B7280', margin: '0 0 8px 0' }}>{description}</p>
      <code style={{
        display: 'block',
        padding: '6px 8px',
        background: '#1F2937',
        color: copied ? '#10B981' : '#E5E7EB',
        borderRadius: '4px',
        fontSize: '11px',
        fontFamily: 'monospace',
      }}>
        {copied ? '✓ Copied!' : command}
      </code>
    </button>
  );
}

// Info Row Component
function InfoRow({ icon: Icon, label, value }: {
  icon: typeof Server;
  label: string;
  value: string;
}) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '8px 12px',
      background: '#F9FAFB',
      borderRadius: '8px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Icon className="w-4 h-4" style={{ color: '#6B7280' }} />
        <span style={{ fontSize: '13px', color: '#6B7280' }}>{label}</span>
      </div>
      <span style={{ fontSize: '13px', fontWeight: 500, color: '#1A1A1A' }}>{value}</span>
    </div>
  );
}
