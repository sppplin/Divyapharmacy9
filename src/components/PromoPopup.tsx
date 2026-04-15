import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';

function ScratchCard({ onComplete }: { onComplete: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fill with scratchable layer
    ctx.fillStyle = '#D4AF37'; // Gold color
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add some texture/pattern to the scratch layer
    ctx.fillStyle = '#B8860B';
    for (let i = 0; i < 100; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.font = 'bold 14px sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE', canvas.width / 2, canvas.height / 2 + 5);
  }, []);

  const getPos = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const scratch = (e: React.MouseEvent | React.TouchEvent | MouseEvent | TouchEvent) => {
    if (!isDrawing || isFinished) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getPos(e);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();

    checkCompletion();
  };

  const checkCompletion = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    let transparentPixels = 0;

    for (let i = 0; i < pixels.length; i += 4) {
      if (pixels[i + 3] < 128) transparentPixels++;
    }

    const percentage = (transparentPixels / (pixels.length / 4)) * 100;
    if (percentage > 40 && !isFinished) {
      setIsFinished(true);
      onComplete();
    }
  };

  return (
    <div className="relative w-64 h-32 mx-auto cursor-crosshair touch-none">
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-white border-2 border-dashed border-brand-gold rounded-lg">
        <span className="text-brand-gold font-bold text-2xl tracking-widest">WELLNESS20</span>
        <span className="text-[10px] text-gray-400 uppercase tracking-tighter">Use code at checkout</span>
      </div>
      <canvas
        ref={canvasRef}
        width={256}
        height={128}
        className={`absolute inset-0 w-full h-full rounded-lg transition-opacity duration-500 ${isFinished ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
        onMouseDown={() => setIsDrawing(true)}
        onMouseMove={scratch}
        onMouseUp={() => setIsDrawing(false)}
        onMouseLeave={() => setIsDrawing(false)}
        onTouchStart={() => setIsDrawing(true)}
        onTouchMove={scratch}
        onTouchEnd={() => setIsDrawing(false)}
      />
    </div>
  );
}

export default function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScratched, setIsScratched] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeen = localStorage.getItem('hasSeenWellnessOffer');
      if (!hasSeen) {
        setIsOpen(true);
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenWellnessOffer', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            className="relative bg-[#FDFCFB] w-full max-w-md overflow-hidden luxury-border shadow-2xl p-8 text-center space-y-6"
          >
            <button 
              onClick={closePopup}
              className="absolute top-4 right-4 z-10 text-brand-dark hover:text-brand-gold transition-colors"
            >
              <X size={20} />
            </button>

            <div className="space-y-2">
              <div className="flex justify-center">
                <div className="p-3 bg-brand-gold/10 rounded-full">
                  <Sparkles className="text-brand-gold" size={32} />
                </div>
              </div>
              <span className="text-[11px] tracking-[0.4em] text-brand-gold font-bold uppercase block">Limited Time Offer</span>
              <h2 className="text-3xl font-serif text-brand-dark leading-tight">
                Wellness Awaits
              </h2>
              <p className="text-[14px] text-gray-600 leading-relaxed max-w-[280px] mx-auto">
                Scratch the card below to reveal your exclusive <span className="font-bold text-brand-dark">20% OFF</span> wellness coupon.
              </p>
            </div>

            <div className="py-4">
              <ScratchCard onComplete={() => setIsScratched(true)} />
            </div>

            <AnimatePresence>
              {isScratched && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <p className="text-[12px] text-green-600 font-bold tracking-widest uppercase">
                    Congratulations! Coupon Revealed
                  </p>
                  <button 
                    onClick={closePopup}
                    className="w-full py-4 bg-brand-dark text-white text-[11px] tracking-[0.3em] font-bold hover:bg-brand-gold transition-all uppercase"
                  >
                    Shop Now with 20% Off
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {!isScratched && (
              <button 
                onClick={closePopup}
                className="text-[10px] tracking-[0.2em] text-gray-400 hover:text-brand-dark transition-colors uppercase"
              >
                Maybe later
              </button>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
