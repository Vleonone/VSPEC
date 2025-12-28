/**
 * VSPEC Character Showcase
 * Displays all emotions and actions of the Logo animated character
 */

import { useState } from 'react';
import DocCharacter from '../components/DocCharacter';

export default function CharacterShowcase() {
  const [selectedEmotion, setSelectedEmotion] = useState<
    'happy' | 'excited' | 'thinking' | 'waving' | 'pointing' | 'celebrating' | 'normal' | 'working' | 'success' | 'curious'
  >('waving');
  const [showMorphing, setShowMorphing] = useState(true);

  const emotions = [
    { id: 'waving', name: '👋 Waving', desc: 'New user onboarding' },
    { id: 'happy', name: '😊 Happy', desc: 'Default state' },
    { id: 'excited', name: '🤩 Excited', desc: 'Important feature tips' },
    { id: 'thinking', name: '🤔 Thinking', desc: 'AI processing' },
    { id: 'pointing', name: '👉 Pointing', desc: 'Guide attention' },
    { id: 'celebrating', name: '🎉 Celebrating', desc: 'Task completed' },
    { id: 'working', name: '😌 Working', desc: 'Processing task' },
    { id: 'success', name: '😄 Success', desc: 'Operation successful' },
    { id: 'curious', name: '🧐 Curious', desc: 'Explore guidance' },
  ] as const;

  const handleReplay = () => {
    setShowMorphing(false);
    setTimeout(() => setShowMorphing(true), 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-[#7C85ED] to-[#6366D9] bg-clip-text text-transparent">
            VSPEC Character System
          </h1>
          <p className="text-gray-600 text-lg">Logo Morphing Character · 2.5D Glass Effect Design</p>
        </div>

        {/* Main Display Area */}
        <div className="bg-white rounded-2xl shadow-xl p-12 mb-8">
          <div className="flex flex-col items-center gap-8">
            <div className="relative">
              {/* Background Decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#7C85ED]/10 to-[#6366D9]/10 rounded-3xl blur-3xl -z-10 scale-150" />
              
              <DocCharacter 
                size={200} 
                emotion={selectedEmotion}
                animate={true}
                showArms={true}
                showLegs={true}
              />
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">
                {emotions.find(e => e.id === selectedEmotion)?.name}
              </h2>
              <p className="text-gray-600">
                {emotions.find(e => e.id === selectedEmotion)?.desc}
              </p>
            </div>

            <button
              onClick={handleReplay}
              className="px-6 py-3 bg-gradient-to-r from-[#7C85ED] to-[#6366D9] text-white rounded-full font-medium hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              🔄 Replay Morphing Animation
            </button>
          </div>
        </div>

        {/* Emotion Selector */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-bold mb-6">Select Emotion State</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {emotions.map((emotion) => (
              <button
                key={emotion.id}
                onClick={() => setSelectedEmotion(emotion.id as any)}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedEmotion === emotion.id
                    ? 'border-[#7C85ED] bg-[#7C85ED]/5 shadow-md'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="text-3xl mb-2">{emotion.name.split(' ')[0]}</div>
                <div className="text-sm font-medium">{emotion.name.split(' ')[1]}</div>
                <div className="text-xs text-gray-500 mt-1">{emotion.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Use Cases */}
        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-bold mb-6">Recommended Use Cases</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100/50 rounded-xl">
              <div className="mb-4">
                <DocCharacter size={80} emotion="waving" animate={false} showArms={true} showLegs={true} />
              </div>
              <h4 className="font-semibold mb-2">Onboarding</h4>
              <p className="text-sm text-gray-600">
                Character waves to welcome new users and introduces core features
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100/50 rounded-xl">
              <div className="mb-4">
                <DocCharacter size={80} emotion="pointing" animate={false} showArms={true} showLegs={true} />
              </div>
              <h4 className="font-semibold mb-2">AI Results Display</h4>
              <p className="text-sm text-gray-600">
                After AI processing, character points to key data and improvement suggestions
              </p>
            </div>

            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100/50 rounded-xl">
              <div className="mb-4">
                <DocCharacter size={80} emotion="celebrating" animate={false} showArms={true} showLegs={true} />
              </div>
              <h4 className="font-semibold mb-2">Success Celebration</h4>
              <p className="text-sm text-gray-600">
                Celebration animation for document publication and team milestones
              </p>
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="mt-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-2xl shadow-xl p-8">
          <h3 className="text-xl font-bold mb-6">Design Specifications</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 text-[#7C85ED]">Visual Features</h4>
              <ul className="space-y-2 text-sm">
                <li>✓ 2.5D Glass Effect (backdrop-filter blur)</li>
                <li>✓ Gradients + Glow Effects</li>
                <li>✓ Brand Color #7C85ED Primary</li>
                <li>✓ Soft Shadows + White Highlight Border</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-[#7C85ED]">Animation Technology</h4>
              <ul className="space-y-2 text-sm">
                <li>✓ Logo → Character Morphing (0.8s)</li>
                <li>✓ Cubic Bezier Elastic Curves</li>
                <li>✓ Phased Delay Animation (0.3-0.6s)</li>
                <li>✓ 10 Emotions + Custom Gestures</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
