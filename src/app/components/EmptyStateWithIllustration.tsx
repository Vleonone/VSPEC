/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * VSPEC Empty State Components (Illustrated Version)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * 
 * Empty states with editorial comic-style illustrations
 * 
 * DESIGN PRINCIPLES:
 * - Calm, observational mood
 * - Illustrations support UI, don't dominate
 * - Monochrome + ONE accent color (#E5531A)
 * - Neutral system language (no marketing copy)
 * 
 * USAGE:
 * - Only shown when content is truly empty or pending
 * - Intentional, not broken
 * - Centered or slightly right-aligned layout
 * 
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import {
  PendingIllustration,
  UnresolvedIllustration,
  NotCanonicalIllustration,
  ListEmptyIllustration
} from './EmptyStateIllustrations';

type EmptyStateType = 'pending' | 'unresolved' | 'not-canonical';

interface EmptyStateProps {
  type: EmptyStateType;
  context?: string;
  height?: string;
  align?: 'center' | 'right';
}

const STATE_CONFIG = {
  pending: {
    label: 'Pending',
    description: 'No resolved structure',
    Illustration: PendingIllustration
  },
  unresolved: {
    label: 'Unresolved',
    description: 'Awaiting canonical data',
    Illustration: UnresolvedIllustration
  },
  'not-canonical': {
    label: 'Not Canonical',
    description: 'Structure undefined',
    Illustration: NotCanonicalIllustration
  }
};

/**
 * BASE EMPTY STATE WITH ILLUSTRATION
 * Main component with comic-style illustration
 */
export function EmptyStateIllustrated({
  type,
  context,
  height = '400px',
  align = 'center'
}: EmptyStateProps) {
  const config = STATE_CONFIG[type];
  const Illustration = config.Illustration;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-end',
        justifyContent: 'center',
        height,
        padding: '48px 32px',
        background: '#FAFAFA',
        border: '2px dashed #E0E0E0',
        borderRadius: '12px'
      }}
    >
      {/* Illustration - positioned first, dominant but not overwhelming */}
      <div style={{ marginBottom: '32px', opacity: 0.95 }}>
        <Illustration width={240} height={180} />
      </div>

      {/* Text content - below illustration */}
      <div
        style={{
          textAlign: align === 'center' ? 'center' : 'right',
          maxWidth: '360px'
        }}
      >
        {/* State label */}
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '18px',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            marginBottom: '8px',
            letterSpacing: '-0.01em'
          }}
        >
          {config.label}
        </div>

        {/* Description with context */}
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
            fontWeight: 450,
            color: 'var(--text-muted)',
            lineHeight: '1.6'
          }}
        >
          {config.description}
          {context && (
            <>
              {' • '}
              <span style={{ fontWeight: 400 }}>{context}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * LIST EMPTY STATE (Compact version for lists)
 * Height: 240px
 */
export function ListEmptyStateIllustrated({
  type = 'unresolved',
  context
}: Omit<EmptyStateProps, 'height'>) {
  return (
    <EmptyStateIllustrated
      type={type}
      context={context}
      height="240px"
      align="center"
    />
  );
}

/**
 * SECTION EMPTY STATE (Smallest version for sidebar/sections)
 * Height: 200px, uses simplified list illustration
 */
export function SectionEmptyStateIllustrated({
  type = 'unresolved',
  context
}: Omit<EmptyStateProps, 'height'>) {
  const config = STATE_CONFIG[type];

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '200px',
        padding: '24px 20px',
        background: '#FAFAFA',
        border: '2px dashed #E0E0E0',
        borderRadius: '8px'
      }}
    >
      {/* Simplified illustration for compact spaces */}
      <div style={{ marginBottom: '20px', opacity: 0.9 }}>
        <ListEmptyIllustration width={160} height={120} />
      </div>

      {/* Compact text */}
      <div style={{ textAlign: 'center', maxWidth: '280px' }}>
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '15px',
            fontWeight: 600,
            color: 'var(--text-secondary)',
            marginBottom: '6px'
          }}
        >
          {config.label}
        </div>
        <div
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: '13px',
            fontWeight: 450,
            color: 'var(--text-muted)',
            lineHeight: '1.5'
          }}
        >
          {config.description}
          {context && ` • ${context}`}
        </div>
      </div>
    </div>
  );
}

/**
 * CONTAINER WRAPPER (Conditional rendering helper)
 * Automatically shows/hides empty state based on isEmpty prop
 */
interface EmptyStateContainerProps {
  isEmpty: boolean;
  type?: EmptyStateType;
  context?: string;
  height?: string;
  children: React.ReactNode;
}

export function EmptyStateContainer({
  isEmpty,
  type = 'unresolved',
  context,
  height,
  children
}: EmptyStateContainerProps) {
  if (isEmpty) {
    return (
      <EmptyStateIllustrated
        type={type}
        context={context}
        height={height}
      />
    );
  }

  return <>{children}</>;
}

/**
 * FULL PAGE EMPTY STATE
 * For when the entire page content area is empty
 * Height: 60vh (responsive to viewport)
 */
export function PageEmptyStateIllustrated({
  type = 'pending',
  context
}: Omit<EmptyStateProps, 'height'>) {
  return (
    <EmptyStateIllustrated
      type={type}
      context={context}
      height="60vh"
      align="center"
    />
  );
}
