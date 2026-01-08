/**
 * VSPEC Empty State - Global Infrastructure
 * 
 * CONDITION: Empty State = no canonical data / no resolved structure
 * USAGE: Replaces content area only, preserves page layout
 * LANGUAGE: Pending / Unresolved / Not Canonical
 * 
 * DO NOT add variants, animations, or onboarding logic.
 * This is the minimal base layer.
 */

interface EmptyStateProps {
  type: 'pending' | 'unresolved' | 'not-canonical';
  context?: string;
  height?: string;
}

export function EmptyState({ 
  type, 
  context = 'content',
  height = '400px'
}: EmptyStateProps) {
  
  const messages = {
    'pending': {
      status: 'Pending',
      description: 'No resolved structure'
    },
    'unresolved': {
      status: 'Unresolved',
      description: 'Awaiting canonical data'
    },
    'not-canonical': {
      status: 'Not Canonical',
      description: 'Structure undefined'
    }
  };

  const message = messages[type];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: height,
      background: '#FAFAFA',
      border: '1px dashed #E0E0E0',
      borderRadius: '8px',
      padding: '48px 24px'
    }}>
      
      {/* Status Indicator */}
      <div style={{
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        border: '2px solid #E0E0E0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '16px',
        background: '#FFFFFF'
      }}>
        <div style={{
          width: '16px',
          height: '16px',
          borderRadius: '50%',
          background: '#CCCCCC'
        }} />
      </div>

      {/* Status Text */}
      <div style={{
        fontSize: '0.9375rem',
        fontWeight: 600,
        color: 'var(--text-secondary)',
        marginBottom: '4px',
        letterSpacing: '0.01em'
      }}>
        {message.status}
      </div>

      {/* Description */}
      <div style={{
        fontSize: '0.8125rem',
        fontWeight: 450,
        color: 'var(--text-muted)',
        textAlign: 'center',
        maxWidth: '320px'
      }}>
        {message.description}
        {context && context !== 'content' && ` • ${context}`}
      </div>

      {/* Skeleton Placeholder Structure */}
      <div style={{
        marginTop: '32px',
        width: '100%',
        maxWidth: '400px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        <div style={{
          height: '12px',
          background: '#F5F5F5',
          borderRadius: '4px',
          width: '100%'
        }} />
        <div style={{
          height: '12px',
          background: '#F5F5F5',
          borderRadius: '4px',
          width: '80%'
        }} />
        <div style={{
          height: '12px',
          background: '#F5F5F5',
          borderRadius: '4px',
          width: '60%'
        }} />
      </div>

    </div>
  );
}

/**
 * Empty State Container - Replaces content area only
 * Preserves existing page layout (nav, header, etc.)
 */
export function EmptyStateContainer({ 
  children,
  isEmpty,
  type = 'unresolved',
  context,
  height
}: {
  children: React.ReactNode;
  isEmpty: boolean;
  type?: 'pending' | 'unresolved' | 'not-canonical';
  context?: string;
  height?: string;
}) {
  if (isEmpty) {
    return <EmptyState type={type} context={context} height={height} />;
  }
  
  return <>{children}</>;
}

/**
 * List Empty State - For empty lists/tables
 */
export function ListEmptyState({ 
  type = 'unresolved',
  context
}: {
  type?: 'pending' | 'unresolved' | 'not-canonical';
  context?: string;
}) {
  return <EmptyState type={type} context={context} height="240px" />;
}

/**
 * Section Empty State - For empty sections within a page
 */
export function SectionEmptyState({ 
  type = 'unresolved',
  context
}: {
  type?: 'pending' | 'unresolved' | 'not-canonical';
  context?: string;
}) {
  return <EmptyState type={type} context={context} height="160px" />;
}