import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WaxSealType } from '../types/letter';
import { SilkRibbonBow, WaxSealBadge } from './CoquetteArtwork';

interface EnvelopeSealModalProps {
  isOpen: boolean;
  recipient: string;
  seal: WaxSealType;
  onComplete: () => void;
}

export const EnvelopeSealModal: React.FC<EnvelopeSealModalProps> = ({
  isOpen,
  recipient,
  seal,
  onComplete,
}) => {
  const [phase, setPhase] = useState<'folding' | 'stamping' | 'done'>('folding');

  useEffect(() => {
    if (!isOpen) {
      setPhase('folding');
      return;
    }
    const t1 = window.setTimeout(() => setPhase('stamping'), 750);
    const t2 = window.setTimeout(() => setPhase('done'), 1600);
    const t3 = window.setTimeout(() => onComplete(), 2500);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [isOpen, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#5D4037]/40 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Đang niêm phong lá thư"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-3xl bg-[#FFF9FA] border border-[#F8BBD0] p-8 text-center shadow-coquette"
          >
            <div className="mx-auto mb-6 relative w-64 h-44">
              {/* Envelope back body */}
              <div className="absolute inset-x-0 bottom-0 h-36 rounded-2xl bg-[#FCE4EC] border-2 border-[#F48FB1] overflow-hidden shadow-inner">
                {/* Inner folded letter sliding down */}
                <motion.div
                  initial={{ y: -28 }}
                  animate={{ y: 20 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="mx-auto mt-2 w-52 h-24 rounded-lg bg-white border border-dashed border-[#F8BBD0] p-3 text-left"
                >
                  <div className="h-2 w-20 rounded bg-[#FCE4EC] mb-2" />
                  <div className="h-1.5 w-36 rounded bg-[#F8BBD0]/60 mb-1.5" />
                  <div className="h-1.5 w-28 rounded bg-[#F8BBD0]/60" />
                </motion.div>

                {/* Bottom triangle pocket */}
                <svg
                  viewBox="0 0 256 144"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <path d="M0 144L128 66L256 144H0Z" fill="#FFF9FA" stroke="#F48FB1" strokeWidth="1.5" />
                  <path d="M0 0L128 76L0 144V0Z" fill="#FCE4EC" fillOpacity="0.92" stroke="#F8BBD0" strokeWidth="1" />
                  <path d="M256 0L128 76L256 144V0Z" fill="#FCE4EC" fillOpacity="0.92" stroke="#F8BBD0" strokeWidth="1" />
                </svg>
              </div>

              {/* Folding top flap */}
              <motion.div
                initial={{ rotateX: 165 }}
                animate={{ rotateX: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                className="absolute inset-x-0 top-8 h-20 z-10 pointer-events-none"
              >
                <svg viewBox="0 0 256 80" className="w-full h-full drop-shadow-sm" preserveAspectRatio="none">
                  <path d="M2 2L128 74L254 2H2Z" fill="#FADCE6" stroke="#F48FB1" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </motion.div>

              {/* Wax seal stamp */}
              <motion.div
                initial={{ scale: 1.9, opacity: 0, y: -18 }}
                animate={
                  phase === 'folding'
                    ? { scale: 1.9, opacity: 0, y: -18 }
                    : { scale: 1, opacity: 1, y: 0 }
                }
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-1/2 top-[92px] -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <WaxSealBadge seal={seal} size="lg" />
              </motion.div>
            </div>

            <div className="flex justify-center mb-2">
              <SilkRibbonBow className="w-12 h-8" />
            </div>

            <h3 className="font-editorial italic text-2xl font-semibold text-[#5D4037]">
              {phase === 'folding' && 'Đang gập nếp giấy thư...'}
              {phase === 'stamping' && 'Đang đóng dấu sáp hồng...'}
              {phase === 'done' && 'Lá thư đã được niêm phong'}
            </h3>
            <p className="mt-1.5 text-sm text-[#8D6E63]">
              Gửi lên bức tường thư dành cho{' '}
              <span className="font-semibold text-[#C2185B]">{recipient}</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
