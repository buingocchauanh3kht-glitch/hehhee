import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Download, Link2, Check } from 'lucide-react';
import {
  Letter,
  STATIONERY_OPTIONS,
  WAX_SEAL_OPTIONS,
  formatVietnameseDate,
} from '../types/letter';
import {
  FloralCornerSprig,
  SilkRibbonBow,
  VintagePostageStamp,
  WaxSealBadge,
} from './CoquetteArtwork';
import { exportLetterAsImage } from '../utils/exportLetterImage';

interface LetterReaderModalProps {
  letter: Letter | null;
  onClose: () => void;
  onToggleHeart: (id: string) => void;
  onNotify: (message: string) => void;
}

export const LetterReaderModal: React.FC<LetterReaderModalProps> = ({
  letter,
  onClose,
  onToggleHeart,
  onNotify,
}) => {
  const [isExporting, setIsExporting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [floatingBow, setFloatingBow] = useState(false);

  useEffect(() => {
    if (!letter) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [letter, onClose]);

  useEffect(() => {
    setCopied(false);
    setFloatingBow(false);
  }, [letter?.id]);

  if (!letter) return null;

  const stationeryLabel =
    STATIONERY_OPTIONS.find((s) => s.id === letter.stationery)?.name || '';
  const sealLabel =
    WAX_SEAL_OPTIONS.find((s) => s.id === letter.seal)?.label || '';

  const surfaceClass =
    letter.stationery === 'silk-pink'
      ? 'stationery-silk-pink'
      : letter.stationery === 'cream-lace'
      ? 'stationery-cream-lace'
      : 'stationery-floral-postcard';

  const handleHeartClick = () => {
    onToggleHeart(letter.id);
    if (!letter.isLikedByMe) {
      setFloatingBow(true);
      window.setTimeout(() => setFloatingBow(false), 900);
    }
  };

  const handleDownloadImage = async () => {
    try {
      setIsExporting(true);
      await exportLetterAsImage(letter);
      onNotify('Đã lưu ảnh thẻ thư về thiết bị của bạn.');
    } catch {
      onNotify('Không thể tạo ảnh thẻ thư lúc này, vui lòng thử lại.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#letter=${encodeURIComponent(
      letter.id
    )}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      onNotify('Đã sao chép liên kết bức thư.');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify('Trình duyệt không hỗ trợ sao chép tự động.');
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#5D4037]/45 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label={`Đọc lá thư gửi tới ${letter.recipient}`}
      >
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl my-auto"
        >
          {/* Decorative opened envelope flap peeking behind the top */}
          <div className="mx-auto w-[90%] h-8 rounded-t-3xl bg-[#FADCE6] border-x border-t border-[#F48FB1] flex items-center justify-center">
            <span className="text-[11px] font-medium text-[#AD1457]">
              Phong bì đã mở niêm phong · {sealLabel}
            </span>
          </div>

          {/* Main unfolded letter card */}
          <div
            className={`relative rounded-3xl border border-[#F48FB1] p-5 sm:p-8 shadow-coquette overflow-hidden ${surfaceClass}`}
          >
            {letter.stationery === 'cream-lace' && (
              <div className="absolute top-0 inset-x-0 h-3 lace-border-top opacity-95 pointer-events-none" />
            )}

            {letter.stationery === 'floral-postcard' && (
              <>
                <FloralCornerSprig className="w-28 h-28 absolute -bottom-3 -left-3 pointer-events-none opacity-85" />
                <VintagePostageStamp className="w-24 h-16 absolute top-14 right-8 pointer-events-none opacity-85 hidden sm:block" />
              </>
            )}

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ đọc thư"
              className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/90 border border-[#F8BBD0] text-[#5D4037] hover:bg-[#FCE4EC] hover:text-[#C2185B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10 rounded-2xl border-2 border-dashed border-[#F48FB1]/80 bg-white/60 backdrop-blur-[1px] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-5">
                <SilkRibbonBow className="w-16 h-11 -ml-1" />
                <span className="text-xs text-[#8D6E63] pr-8 sm:pr-10">
                  {formatVietnameseDate(letter.createdAt)} · {stationeryLabel}
                </span>
              </div>

              <p className="text-xs font-medium text-[#8D6E63]">Gửi tới,</p>
              <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#5D4037] mt-1 break-words">
                {letter.recipient}
              </h2>

              <div className="my-5 h-px bg-[#F8BBD0]" />

              <p className="text-base sm:text-lg text-[#5D4037] leading-relaxed whitespace-pre-line break-words">
                {letter.content}
              </p>

              <div className="mt-8 pt-5 border-t border-[#F8BBD0]/70 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#8D6E63]">Với tất cả dịu dàng,</p>
                  <p className="font-editorial italic text-2xl font-semibold text-[#C2185B] mt-0.5">
                    — {letter.senderAlias || 'Người bí mật'}
                  </p>
                </div>
                <WaxSealBadge seal={letter.seal} size="lg" />
              </div>
            </div>

            {/* Action toolbar */}
            <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="relative">
                <button
                  type="button"
                  onClick={handleHeartClick}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold border transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    letter.isLikedByMe
                      ? 'bg-[#C2185B] border-[#C2185B] text-white shadow-sm'
                      : 'bg-white border-[#F48FB1] text-[#C2185B] hover:bg-[#FCE4EC]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      letter.isLikedByMe ? 'fill-white text-white' : 'text-[#C2185B]'
                    }`}
                  />
                  <span>Thả tim · Gửi một chiếc nơ</span>
                  <span className="tabular-nums">({letter.hearts})</span>
                </button>

                <AnimatePresence>
                  {floatingBow && (
                    <motion.div
                      initial={{ opacity: 1, y: 0, scale: 0.7 }}
                      animate={{ opacity: 0, y: -42, scale: 1.15 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85 }}
                      className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2"
                    >
                      <SilkRibbonBow className="w-10 h-7" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadImage}
                  disabled={isExporting}
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#FCE4EC]/70 border border-[#F8BBD0] px-4 py-2.5 text-sm font-semibold text-[#5D4037] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-60"
                >
                  <Download className="w-4 h-4 text-[#C2185B]" />
                  <span>{isExporting ? 'Đang tạo ảnh...' : 'Lưu ảnh thẻ thư'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#FCE4EC]/70 border border-[#F8BBD0] px-4 py-2.5 text-sm font-semibold text-[#5D4037] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#C2185B]" />
                  ) : (
                    <Link2 className="w-4 h-4 text-[#C2185B]" />
                  )}
                  <span>{copied ? 'Đã sao chép' : 'Sao chép liên kết'}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
