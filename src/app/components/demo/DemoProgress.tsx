/**
 * DemoProgress - Progress indicator for the interactive demo
 * Shows step indicators with current progress
 */

import { motion } from 'motion/react';

interface DemoStep {
  id: number;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  duration: number;
}

interface DemoProgressProps {
  steps: DemoStep[];
  currentStep: number;
  onStepClick: (step: number) => void;
  stepProgress: number;
}

export default function DemoProgress({
  steps,
  currentStep,
  onStepClick,
  stepProgress,
}: DemoProgressProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0px',
      }}
    >
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = index < currentStep;
        const isPending = index > currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div key={step.id} style={{ position: 'relative' }}>
            <button
              onClick={() => onStepClick(index)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 12px',
                background: isActive ? 'rgba(124, 133, 237, 0.08)' : 'transparent',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                textAlign: 'left',
                width: '100%',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(0, 0, 0, 0.03)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              {/* Step Indicator with Line */}
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                {/* Circle Indicator */}
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    flexShrink: 0,
                  }}
                >
              {/* Background Circle */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  background: isCompleted
                    ? '#6C63FF'
                    : isActive
                    ? 'transparent'
                    : 'rgba(0, 0, 0, 0.06)',
                  border: isActive ? '2px solid #6C63FF' : 'none',
                  transition: 'all 0.3s ease',
                }}
              />

              {/* Progress Ring for Active Step */}
              {isActive && (
                <svg
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '32px',
                    height: '32px',
                    transform: 'rotate(-90deg)',
                  }}
                >
                  <circle
                    cx="16"
                    cy="16"
                    r="14"
                    fill="none"
                    stroke="rgba(124, 133, 237, 0.2)"
                    strokeWidth="2"
                  />
                  <motion.circle
                    cx="16"
                    cy="16"
                    r="14"
                    fill="none"
                    stroke="#6C63FF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: stepProgress / 100 }}
                    transition={{ duration: 0.1 }}
                    style={{
                      strokeDasharray: '88',
                      strokeDashoffset: 0,
                    }}
                  />
                </svg>
              )}

              {/* Step Number or Checkmark */}
              {isCompleted ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  style={{ position: 'relative', zIndex: 1 }}
                >
                  <motion.path
                    d="M4 8L7 11L12 5"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </svg>
              ) : (
                <span
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    fontSize: '13px',
                    fontWeight: 600,
                    color: isActive ? '#6C63FF' : isPending ? 'var(--text-muted)' : '#FFFFFF',
                  }}
                >
                  {index + 1}
                </span>
              )}
                </div>
              </div>

              {/* Step Label */}
              <span
                style={{
                  fontSize: '14px',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive
                    ? 'var(--text-primary)'
                    : isCompleted
                    ? 'var(--text-primary)'
                    : 'var(--text-muted)',
                  transition: 'all 0.2s ease',
                }}
              >
                {step.titleEn}
              </span>
            </button>

            {/* Connecting Line */}
            {!isLast && (
              <div
                style={{
                  position: 'absolute',
                  left: '27px',
                  top: '42px',
                  width: '2px',
                  height: '20px',
                  background: isCompleted
                    ? '#6C63FF'
                    : 'rgba(0, 0, 0, 0.1)',
                  transition: 'background 0.3s ease',
                  zIndex: 0,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
