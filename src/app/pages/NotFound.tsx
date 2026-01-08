/**
 * 404 Not Found Page
 */

import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { useResponsive } from '../hooks/useResponsive';
import { useTranslation } from '../stores/i18nStore';

export default function NotFound() {
  const { isMobile } = useResponsive();
  const { t } = useTranslation();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#FAFAFA',
        padding: isMobile ? '20px' : '40px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, rgba(124, 133, 237, 0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          maxWidth: '600px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* 404 Number */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            position: 'relative',
            marginBottom: isMobile ? '24px' : '40px',
          }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 900,
              fontSize: isMobile ? '120px' : '180px',
              color: '#E5E7EB',
              margin: 0,
              lineHeight: 1,
              letterSpacing: '-0.05em',
              position: 'relative',
            }}
          >
            404
            {/* Search icon positioned on the "0" */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
              }}
            >
              <Search size={isMobile ? 48 : 64} color="#7C85ED" strokeWidth={1.5} />
            </motion.div>
          </h1>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            marginBottom: isMobile ? '32px' : '48px',
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              fontSize: isMobile ? '28px' : '36px',
              color: 'var(--text-primary)',
              marginBottom: '16px',
              lineHeight: 1.2,
            }}
          >
            {t.notFound.title}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: isMobile ? '16px' : '18px',
              color: 'var(--text-muted)',
              lineHeight: 1.6,
              marginBottom: '8px',
            }}
          >
            {t.notFound.subtitle}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: isMobile ? '14px' : '16px',
              color: '#9CA3AF',
              lineHeight: 1.6,
            }}
          >
            {t.notFound.description}
          </p>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            gap: '16px',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Link to="/" style={{ textDecoration: 'none', width: isMobile ? '100%' : 'auto' }}>
            <button
              style={{
                padding: '14px 32px',
                borderRadius: '100px',
                border: 'none',
                background: '#7C85ED',
                color: 'white',
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '16px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 16px rgba(124, 133, 237, 0.3)',
                width: isMobile ? '100%' : 'auto',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(124, 133, 237, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(124, 133, 237, 0.3)';
              }}
            >
              <Home size={20} />
              {t.common.goHome}
            </button>
          </Link>

          <button
            onClick={() => window.history.back()}
            style={{
              padding: '14px 32px',
              borderRadius: '100px',
              border: '2px solid #E5E7EB',
              background: 'white',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'all 0.3s ease',
              width: isMobile ? '100%' : 'auto',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#7C85ED';
              e.currentTarget.style.color = '#7C85ED';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#E5E7EB';
              e.currentTarget.style.color = '#6B7280';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <ArrowLeft size={20} />
            {t.common.goBack}
          </button>
        </motion.div>

        {/* Helpful links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            marginTop: isMobile ? '40px' : '60px',
            paddingTop: isMobile ? '32px' : '40px',
            borderTop: '1px solid #E5E7EB',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              color: '#9CA3AF',
              marginBottom: '16px',
            }}
          >
            {t.notFound.helpText}
          </p>
          <div
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              gap: '12px',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            {[
              { label: t.nav.dashboard, path: '/dashboard' },
              { label: t.nav.workspace, path: '/workspace' },
              { label: t.footer.documentation, path: '/docs' },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                style={{
                  textDecoration: 'none',
                  padding: '8px 20px',
                  borderRadius: '100px',
                  background: '#F3F4F6',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                  display: 'inline-block',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#7C85ED';
                  e.currentTarget.style.color = 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#F3F4F6';
                  e.currentTarget.style.color = '#6B7280';
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
