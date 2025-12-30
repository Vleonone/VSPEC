import { useEffect, useRef, useState } from 'react';
import { FileText } from 'lucide-react';
import DocCharacter from './DocCharacter';
// import backgroundDots from 'figma:asset/7313e4836adf58257dcd5cd7738c86e96ee03d4f.png';
const backgroundDots = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"%3E%3Cpattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"%3E%3Ccircle cx="20" cy="20" r="2" fill="%237C85ED" opacity="0.15"/%3E%3C/pattern%3E%3Crect fill="url(%23dots)" width="400" height="400"/%3E%3C/svg%3E';

interface Document {
  id: number;
  x: number;
  y: number;
  grabbed: boolean;
}

export default function SnakeGameAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [characterPos, setCharacterPos] = useState({ x: 50, y: 50 }); // percentage
  const [documents, setDocuments] = useState<Document[]>([]);
  const [grabbedDoc, setGrabbedDoc] = useState<number | null>(null);
  const [targetDoc, setTargetDoc] = useState<number | null>(null);
  const animationRef = useRef<number | undefined>(undefined);

  // Initialize documents
  useEffect(() => {
    const initialDocs: Document[] = [];
    for (let i = 0; i < 6; i++) {
      initialDocs.push({
        id: i,
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
        grabbed: false
      });
    }
    setDocuments(initialDocs);
  }, []);

  // Auto-move character to nearest document
  useEffect(() => {
    if (documents.length === 0) return;

    const moveToDocument = () => {
      // Find nearest ungrabbed document
      const ungrabbed = documents.filter(d => !d.grabbed);
      if (ungrabbed.length === 0) {
        // Reset all documents
        setDocuments(prev => prev.map(d => ({ ...d, grabbed: false })));
        return;
      }

      // Find closest document
      const nearest = ungrabbed.reduce((closest, doc) => {
        const distCurrent = Math.hypot(doc.x - characterPos.x, doc.y - characterPos.y);
        const distClosest = Math.hypot(closest.x - characterPos.x, closest.y - characterPos.y);
        return distCurrent < distClosest ? doc : closest;
      });

      setTargetDoc(nearest.id);

      // Move character towards target
      const dx = nearest.x - characterPos.x;
      const dy = nearest.y - characterPos.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 5) {
        // Grab the document
        setGrabbedDoc(nearest.id);
        setDocuments(prev => prev.map(d => 
          d.id === nearest.id ? { ...d, grabbed: true } : d
        ));
        
        // Release after a moment
        setTimeout(() => {
          setGrabbedDoc(null);
          setTargetDoc(null);
        }, 800);
      } else {
        // Move towards target
        const speed = 0.5;
        setCharacterPos({
          x: characterPos.x + (dx / distance) * speed,
          y: characterPos.y + (dy / distance) * speed
        });
      }
    };

    animationRef.current = window.requestAnimationFrame(moveToDocument);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [characterPos, documents]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '100%',
        backgroundImage: `url(${backgroundDots})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Floating Documents */}
      {documents.map((doc) => (
        <div
          key={doc.id}
          style={{
            position: 'absolute',
            left: `${doc.x}%`,
            top: `${doc.y}%`,
            transform: grabbedDoc === doc.id 
              ? `translate(${(characterPos.x - doc.x) * 0.8}%, ${(characterPos.y - doc.y) * 0.8}%) scale(0.8)`
              : doc.grabbed 
              ? 'translate(-50%, -50%) scale(0)'
              : 'translate(-50%, -50%) scale(1)',
            transition: 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
            opacity: doc.grabbed && grabbedDoc !== doc.id ? 0 : 1,
            zIndex: grabbedDoc === doc.id ? 100 : 1,
          }}
        >
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: '8px',
              padding: '16px',
              boxShadow: '0 4px 16px rgba(124, 133, 237, 0.2)',
              border: '2px solid #7C85ED',
              animation: 'float 3s ease-in-out infinite',
              animationDelay: `${doc.id * 0.5}s`,
            }}
          >
            <FileText
              size={32}
              style={{
                color: '#7C85ED',
                filter: 'drop-shadow(0 2px 4px rgba(124, 133, 237, 0.3))',
              }}
            />
          </div>
        </div>
      ))}

      {/* Character */}
      <div
        style={{
          position: 'absolute',
          left: `${characterPos.x}%`,
          top: `${characterPos.y}%`,
          transform: 'translate(-50%, -50%)',
          transition: 'all 0.3s ease-out',
          zIndex: 50,
        }}
      >
        <DocCharacter
          size={200}
          emotion={grabbedDoc !== null ? 'excited' : 'happy'}
          animate={true}
        />
        
        {/* Document in hand when grabbed */}
        {grabbedDoc !== null && (
          <div
            style={{
              position: 'absolute',
              right: '-20px',
              top: '50%',
              transform: 'translateY(-50%)',
              animation: 'docInHand 0.5s ease-in-out',
            }}
          >
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '6px',
                padding: '12px',
                boxShadow: '0 4px 12px rgba(124, 133, 237, 0.3)',
                border: '2px solid #7C85ED',
              }}
            >
              <FileText
                size={24}
                style={{
                  color: '#7C85ED',
                }}
              />
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translate(-50%, -50%) translateY(0px);
          }
          50% {
            transform: translate(-50%, -50%) translateY(-10px);
          }
        }

        @keyframes docInHand {
          0% {
            transform: translateY(-50%) scale(0) rotate(-45deg);
            opacity: 0;
          }
          50% {
            transform: translateY(-50%) scale(1.2) rotate(5deg);
          }
          100% {
            transform: translateY(-50%) scale(1) rotate(0deg);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
