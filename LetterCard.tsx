import React from 'react';
import { Heart } from 'lucide-react';
import {
  Letter,
  STATIONERY_OPTIONS,
  formatVietnameseDate,
} from '../types/letter';
import {
  FloralCornerSprig,
  SilkRibbonBow,
  VintagePostageStamp,
  WaxSealBadge,
} from './CoquetteArtwork';

interface LetterCardProps {
  letter: Letter;
  onOpen: (letter: Letter) => void;
  onToggleHeart: (id: string) => void;
}

export const LetterCard: React.FC<LetterCardProps> = ({
  letter,
  onOpen,
  onToggleHeart,
}) => {
  const stationeryInfo = STATIONERY_OPTIONS.find(
    (s) => s.id === letter.stationery
  );

  const surfaceClass =
    letter.stationery === 'silk-pink'
      ? 'stationery-silk-pink'
      : letter.stationery === 'cream-lace'
      ? 'stationery-cream-lace'
      : 'stationery-floral-postcard';

  return (
    <article
      onClick={() => onOpen(letter)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(letter);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Đọc thư gửi tới ${letter.recipient}`}
      className={`group relative break-inside-avoid rounded-3xl border border-[#F8BBD0] p-4 sm:p-5 shadow-coquette hover:shadow-coquette-hover hover:-translate-y-1 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2185B] overflow-hidden ${surfaceClass}`}
    >
      {/* Top lace trim if cream-lace */}
      {letter.stationery === 'cream-lace' && (
        <div className="absolute top-0 inset-x-0 h-2.5 lace-border-top opacity-90 pointer-events-none" />
      )}

      {/* Floral accent if floral-postcard */}
      {letter.stationery === 'floral-postcard' && (
        <>
          <FloralCornerSprig className="w-20 h-20 absolute -bottom-2 -left-2 pointer-events-none opacity-80" />
          <VintagePostageStamp className="w-16 h-12 absolute top-3.5 right-4 pointer-events-none opacity-85" />
        </>
      )}

      {/* Inner stitched frame */}
      <div className="relative z-10 rounded-2xl border border-dashed border-[#F48FB1]/70 bg-white/55 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2 mb-3">
          <SilkRibbonBow className="w-11 h-8 -ml-1 -mt-1 transition-transform duration-200 group-hover:scale-105" />
          <WaxSealBadge seal={letter.seal} size="sm" />
        </div>

        <p className="text-xs text-[#8D6E63]">Gửi tới,</p>
        <h3 className="font-editorial italic text-2xl font-semibold text-[#5D4037] mt-0.5 leading-snug break-words">
          {letter.recipient}
        </h3>

        <p className="mt-3 text-sm text-[#5D4037] leading-relaxed line-clamp-5 whitespace-pre-line break-words">
          {letter.content}
        </p>

        <div className="mt-4 pt-3 border-t border-[#F8BBD0]/60 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="font-editorial italic text-base font-semibold text-[#C2185B] truncate">
              — {letter.senderAlias || 'Người bí mật'}
            </p>
            <p className="text-[11px] text-[#8D6E63] mt-0.5 truncate">
              {formatVietnameseDate(letter.createdAt)} · {stationeryInfo?.name}
            </p>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleHeart(letter.id);
            }}
            aria-label={`Thả tim cho thư gửi tới ${letter.recipient}`}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition-all duration-150 shrink-0 cursor-pointer ${
              letter.isLikedByMe
                ? 'bg-[#C2185B] border-[#C2185B] text-white'
                : 'bg-white/85 border-[#F8BBD0] text-[#C2185B] hover:bg-[#FCE4EC]'
            }`}
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                letter.isLikedByMe ? 'fill-white text-white' : 'text-[#C2185B]'
              }`}
            />
            <span className="tabular-nums">{letter.hearts}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
