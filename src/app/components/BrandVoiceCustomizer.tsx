/**
 * Brand Voice Customizer - Inspired by Copy.ai's brand voice feature
 * Define and enforce consistent brand voice across all documentation
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Mic, Volume2, Sparkles, Check } from 'lucide-react';

interface VoiceProfile {
  id: string;
  name: string;
  tone: string;
  formality: number;
  vocabulary: string;
  examples: string[];
}

const VOICE_PRESETS: VoiceProfile[] = [
  {
    id: 'professional',
    name: 'Professional',
    tone: 'Formal, authoritative, clear',
    formality: 80,
    vocabulary: 'Technical, precise, industry-standard',
    examples: [
      'This feature enables users to...',
      'The system architecture comprises...',
      'Implementation requires careful consideration of...',
    ],
  },
  {
    id: 'friendly',
    name: 'Friendly',
    tone: 'Conversational, approachable, helpful',
    formality: 40,
    vocabulary: 'Simple, accessible, everyday language',
    examples: [
      "Let's walk through how this works...",
      "You'll find this feature really helpful when...",
      "Here's a quick tip to get started...",
    ],
  },
  {
    id: 'technical',
    name: 'Technical',
    tone: 'Precise, detailed, expert-level',
    formality: 90,
    vocabulary: 'Specialized terminology, technical accuracy',
    examples: [
      'The algorithm utilizes a binary search tree to...',
      'Initialize the configuration object with the following parameters...',
      'The asynchronous operation returns a Promise that resolves...',
    ],
  },
  {
    id: 'casual',
    name: 'Casual',
    tone: 'Relaxed, friendly, engaging',
    formality: 30,
    vocabulary: 'Everyday language, contractions, colloquial',
    examples: [
      "You're gonna love this feature...",
      "Here's the deal with how this works...",
      "Don't worry if it seems confusing at first...",
    ],
  },
];

export default function BrandVoiceCustomizer() {
  const [selectedVoice, setSelectedVoice] = useState<VoiceProfile>(VOICE_PRESETS[0]);
  const [customTone, setCustomTone] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyzeSample = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div
      style={{
        background: 'white',
        borderRadius: '20px',
        border: '1px solid var(--color-border)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: '24px',
          borderBottom: '1px solid var(--color-border)',
          background: 'linear-gradient(135deg, #FFF8F0 0%, #FFFFFF 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Mic size={20} color="white" />
          </div>
          <div>
            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 700,
                fontSize: '20px',
                color: 'var(--text-primary)',
                margin: 0,
              }}
            >
              Brand Voice Customizer
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '14px',
                color: 'var(--text-secondary)',
                margin: 0,
              }}
            >
              Define your documentation style and tone
            </p>
          </div>
        </div>
      </div>

      <div style={{ padding: '24px' }}>
        {/* Voice Presets */}
        <div style={{ marginBottom: '32px' }}>
          <h4
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '16px',
              color: 'var(--text-primary)',
              marginBottom: '16px',
            }}
          >
            Choose Voice Preset
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            {VOICE_PRESETS.map((voice) => (
              <motion.div
                key={voice.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedVoice(voice)}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: `2px solid ${selectedVoice.id === voice.id ? '#6C63FF' : 'var(--color-border)'}`,
                  background: selectedVoice.id === voice.id ? 'rgba(124, 133, 237, 0.05)' : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  position: 'relative',
                }}
              >
                {selectedVoice.id === voice.id && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: '#6C63FF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Check size={12} color="white" />
                  </div>
                )}
                <h5
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '16px',
                    color: 'var(--text-primary)',
                    marginBottom: '8px',
                  }}
                >
                  {voice.name}
                </h5>
                <p
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {voice.tone}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Voice Details */}
        <div
          style={{
            padding: '24px',
            borderRadius: '12px',
            background: 'var(--color-bg-base)',
            border: '1px solid var(--color-border)',
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '24px' }}>
            {/* Formality Meter */}
            <div>
              <div style={{ marginBottom: '12px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: 'var(--text-primary)',
                  }}
                >
                  Formality Level
                </span>
                <span
                  style={{
                    float: 'right',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: 'var(--text-accent)',
                  }}
                >
                  {selectedVoice.formality}%
                </span>
              </div>
              <div
                style={{
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--color-border)',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedVoice.formality}%` }}
                  transition={{ duration: 0.5 }}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #6C63FF 0%, #9BA3EF 100%)',
                  }}
                />
              </div>
            </div>

            {/* Vocabulary */}
            <div>
              <h5
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontWeight: 600,
                  fontSize: '14px',
                  color: 'var(--text-primary)',
                  marginBottom: '8px',
                }}
              >
                Vocabulary Style
              </h5>
              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '14px',
                  color: 'var(--text-secondary)',
                }}
              >
                {selectedVoice.vocabulary}
              </p>
            </div>
          </div>

          {/* Examples */}
          <div>
            <h5
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 600,
                fontSize: '14px',
                color: 'var(--text-primary)',
                marginBottom: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Volume2 size={16} />
              Example Phrases
            </h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {selectedVoice.examples.map((example, index) => (
                <div
                  key={index}
                  style={{
                    padding: '12px 16px',
                    borderRadius: '8px',
                    background: 'white',
                    border: '1px solid var(--color-border)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    color: 'var(--text-primary)',
                    fontStyle: 'italic',
                  }}
                >
                  "{example}"
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Custom Voice Training */}
        <div style={{ marginTop: '24px' }}>
          <h4
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '16px',
              color: 'var(--text-primary)',
              marginBottom: '12px',
            }}
          >
            Train Custom Voice
          </h4>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              color: 'var(--text-secondary)',
              marginBottom: '16px',
            }}
          >
            Paste sample text from your existing documentation to analyze your brand voice
          </p>
          <textarea
            placeholder="Paste your documentation samples here..."
            value={customTone}
            onChange={(e) => setCustomTone(e.target.value)}
            style={{
              width: '100%',
              minHeight: '120px',
              padding: '16px',
              borderRadius: '12px',
              border: '1px solid var(--color-border)',
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              color: 'var(--text-primary)',
              resize: 'vertical',
              outline: 'none',
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = 'var(--text-accent)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = 'var(--color-border)';
            }}
          />
          <button
            onClick={handleAnalyzeSample}
            disabled={!customTone.trim() || isAnalyzing}
            style={{
              marginTop: '12px',
              padding: '12px 24px',
              borderRadius: '100px',
              border: 'none',
              background: customTone.trim() ? 'var(--text-accent)' : 'var(--color-border)',
              color: 'white',
              fontFamily: 'var(--font-sans)',
              fontWeight: 600,
              fontSize: '14px',
              cursor: customTone.trim() ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'all 0.2s ease',
              opacity: customTone.trim() ? 1 : 0.5,
            }}
          >
            {isAnalyzing ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  style={{
                    width: '16px',
                    height: '16px',
                    border: '2px solid white',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                  }}
                />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Analyze Voice
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
