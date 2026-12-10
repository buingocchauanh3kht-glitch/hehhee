import React, { useState } from 'react';
import { Sparkles, Music, VolumeX, Send, Feather } from 'lucide-react';
import {
  RANDOM_WISHES,
  STATIONERY_OPTIONS,
  StationeryStyle,
  WAX_SEAL_OPTIONS,
  WaxSealType,
} from '../types/letter';
import {
  FloralCornerSprig,
  SilkRibbonBow,
  VintagePostageStamp,
  WaxSealBadge,
} from './CoquetteArtwork';

interface LetterComposerProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onSubmitLetter: (payload: {
    recipient: string;
    senderAlias: string;
    content: string;
    stationery: StationeryStyle;
    seal: WaxSealType;
  }) => void;
}

const MAX_CHARS = 500;

export const LetterComposer: React.FC<LetterComposerProps> = ({
  isMusicPlaying,
  onToggleMusic,
  onSubmitLetter,
}) => {
  const [recipient, setRecipient] = useState('');
  const [senderAlias, setSenderAlias] = useState('');
  const [content, setContent] = useState('');
  const [stationery, setStationery] = useState<StationeryStyle>('silk-pink');
  const [seal, setSeal] = useState<WaxSealType>('bow');
  const [errorMsg, setErrorMsg] = useState('');
  const [lastWishIndex, setLastWishIndex] = useState<number>(-1);

  const handleRandomWish = () => {
    let nextIdx = Math.floor(Math.random() * RANDOM_WISHES.length);
    if (nextIdx === lastWishIndex && RANDOM_WISHES.length > 1) {
      nextIdx = (nextIdx + 1) % RANDOM_WISHES.length;
    }
    setLastWishIndex(nextIdx);
    setContent(RANDOM_WISHES[nextIdx]);
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedContent = content.trim();
    if (!trimmedContent) {
      setErrorMsg('Hãy viết đôi dòng tâm sự trước khi niêm phong lá thư nhé.');
      return;
    }

    onSubmitLetter({
      recipient: recipient.trim() || 'Một người đặc biệt',
      senderAlias: senderAlias.trim() || 'Người bí mật',
      content: trimmedContent,
      stationery,
      seal,
    });

    setRecipient('');
    setSenderAlias('');
    setContent('');
    setErrorMsg('');
  };

  const previewRecipient = recipient.trim() || 'Một người đặc biệt';
  const previewSender = senderAlias.trim() || 'Người bí mật';
  const previewContent =
    content.trim() ||
    'Những dòng chữ nhẹ nhàng nhất thường được viết khi lòng ta bình yên. Hãy gửi đi một lời nhắn ẩn danh dịu dàng cho người ấy hôm nay...';

  const stationerySurfaceClass =
    stationery === 'silk-pink'
      ? 'stationery-silk-pink'
      : stationery === 'cream-lace'
      ? 'stationery-cream-lace'
      : 'stationery-floral-postcard';

  return (
    <section
      id="compose"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#C2185B] mb-1.5">
            Góc viết thư ẩn danh
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#5D4037] text-balance">
            Gói ghém tâm tư vào dải ruy băng hồng
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleMusic}
          className={`inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full border text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
            isMusicPlaying
              ? 'bg-[#FCE4EC] border-[#F48FB1] text-[#C2185B] shadow-sm'
              : 'bg-white border-[#F8BBD0] text-[#5D4037] hover:border-[#F48FB1]'
          }`}
        >
          {isMusicPlaying ? (
            <Music className="w-4 h-4 text-[#C2185B]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#8D6E63]" />
          )}
          <span>{isMusicPlaying ? 'Đang phát nhạc hộp nhạc' : 'Bật nhạc nền êm dịu'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: Writing form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-white rounded-3xl border border-[#F8BBD0] p-6 sm:p-8 shadow-coquette flex flex-col justify-between gap-6"
        >
          <div className="space-y-5">
            {/* Recipient & Sender */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="recipient-input"
                  className="block text-sm font-semibold text-[#5D4037] mb-1.5"
                >
                  Gửi tới (Biệt danh / Người nhận)
                </label>
                <input
                  id="recipient-input"
                  type="text"
                  maxLength={60}
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Một người đặc biệt"
                  className="w-full rounded-xl border border-[#F8BBD0] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#5D4037] placeholder:text-[#A1887F] focus:outline-none focus:border-[#C2185B] focus:ring-2 focus:ring-[#FCE4EC] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="sender-input"
                  className="block text-sm font-semibold text-[#5D4037] mb-1.5"
                >
                  Bí danh người gửi (tùy chọn)
                </label>
                <input
                  id="sender-input"
                  type="text"
                  maxLength={50}
                  value={senderAlias}
                  onChange={(e) => setSenderAlias(e.target.value)}
                  placeholder="Người bí mật"
                  className="w-full rounded-xl border border-[#F8BBD0] bg-[#FFF9FA] px-4 py-2.5 text-sm text-[#5D4037] placeholder:text-[#A1887F] focus:outline-none focus:border-[#C2185B] focus:ring-2 focus:ring-[#FCE4EC] transition-colors"
                />
              </div>
            </div>

            {/* Stationery selector */}
            <div>
              <span className="block text-sm font-semibold text-[#5D4037] mb-2">
                Chọn mẫu giấy thư
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {STATIONERY_OPTIONS.map((item) => {
                  const active = stationery === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setStationery(item.id)}
                      className={`text-left rounded-2xl p-3.5 border transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-[#C2185B] bg-[#FFF9FA] ring-2 ring-[#FCE4EC]'
                          : 'border-[#F8BBD0] bg-white hover:border-[#F48FB1]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-1">
                        <span
                          className={`w-4 h-4 rounded-full border border-[#F48FB1] shrink-0 ${item.previewBg}`}
                        />
                        <span className="text-sm font-semibold text-[#5D4037] truncate">
                          {item.name}
                        </span>
                      </div>
                      <p className="text-xs text-[#8D6E63] leading-relaxed">
                        {item.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Wax seal selector */}
            <div>
              <span className="block text-sm font-semibold text-[#5D4037] mb-2">
                Chọn tem thư & con dấu sáp
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {WAX_SEAL_OPTIONS.map((opt) => {
                  const active = seal === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSeal(opt.id)}
                      className={`flex items-center gap-2.5 rounded-2xl px-3 py-2.5 border transition-all duration-200 cursor-pointer ${
                        active
                          ? 'border-[#C2185B] bg-[#FCE4EC]/60 text-[#C2185B]'
                          : 'border-[#F8BBD0] bg-white text-[#5D4037] hover:border-[#F48FB1]'
                      }`}
                    >
                      <WaxSealBadge seal={opt.id} size="sm" />
                      <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message textarea */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="letter-content"
                  className="text-sm font-semibold text-[#5D4037]"
                >
                  Lời nhắn gửi gắm
                </label>
                <button
                  type="button"
                  onClick={handleRandomWish}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2185B] hover:text-[#AD1457] py-1 px-2.5 rounded-lg hover:bg-[#FCE4EC]/70 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Gieo lời chúc ngẫu nhiên</span>
                </button>
              </div>

              <textarea
                id="letter-content"
                rows={5}
                maxLength={MAX_CHARS}
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Viết ra những điều cậu chưa từng có dịp ngỏ lời..."
                className="w-full rounded-2xl border border-[#F8BBD0] bg-[#FFF9FA] p-4 text-sm sm:text-base text-[#5D4037] leading-relaxed placeholder:text-[#A1887F] focus:outline-none focus:border-[#C2185B] focus:ring-2 focus:ring-[#FCE4EC] transition-colors resize-none"
              />

              <div className="mt-1.5 flex items-center justify-between text-xs">
                <span className="text-[#C2185B] font-medium min-h-[1rem]">
                  {errorMsg}
                </span>
                <span
                  className={`tabular-nums font-medium ${
                    content.length >= MAX_CHARS ? 'text-[#C2185B]' : 'text-[#8D6E63]'
                  }`}
                >
                  {content.length} / {MAX_CHARS} ký tự
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#FCE4EC]">
            <p className="text-xs text-[#8D6E63] inline-flex items-center gap-1.5">
              <Feather className="w-3.5 h-3.5 text-[#F48FB1]" />
              <span>Thư sẽ được lưu trực tiếp vào trình duyệt của bạn</span>
            </p>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2185B] hover:bg-[#AD1457] active:scale-[0.98] text-white font-semibold text-sm px-6 py-3 shadow-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Niêm phong & Gửi thư</span>
            </button>
          </div>
        </form>

        {/* Right column: Live Coquette stationery preview */}
        <div className="lg:col-span-5 flex flex-col">
          <div
            className={`relative flex-1 rounded-3xl p-6 sm:p-8 shadow-coquette border border-[#F8BBD0] flex flex-col justify-between overflow-hidden ${stationerySurfaceClass}`}
          >
            {/* Top lace scallop for cream-lace theme */}
            {stationery === 'cream-lace' && (
              <div className="absolute top-0 inset-x-0 h-3 lace-border-top opacity-90 pointer-events-none" />
            )}

            {/* Floral corner for floral-postcard theme */}
            {stationery === 'floral-postcard' && (
              <>
                <FloralCornerSprig className="w-24 h-24 absolute -bottom-2 -left-2 pointer-events-none opacity-85" />
                <VintagePostageStamp className="w-20 h-14 absolute top-5 right-5 pointer-events-none" />
              </>
            )}

            {/* Top ribbon bow */}
            <div className="relative z-10 flex items-center justify-between mb-4">
              <SilkRibbonBow className="w-14 h-10 -ml-1" />
              <span className="text-xs font-medium text-[#8D6E63]">
                Xem trước trang thư
              </span>
            </div>

            {/* Inner stitched letter frame */}
            <div className="relative z-10 flex-1 rounded-2xl border-2 border-dashed border-[#F8BBD0] p-5 sm:p-6 flex flex-col justify-between bg-white/45 backdrop-blur-[1px]">
              <div>
                <p className="text-xs font-medium text-[#8D6E63]">Gửi tới,</p>
                <h3 className="font-editorial italic text-2xl sm:text-3xl font-semibold text-[#5D4037] mt-0.5 break-words">
                  {previewRecipient}
                </h3>
                <div className="my-3.5 h-px bg-[#F8BBD0]/70" />
                <p
                  className={`text-sm sm:text-[15px] leading-relaxed whitespace-pre-line break-words ${
                    content.trim() ? 'text-[#5D4037]' : 'text-[#8D6E63] italic'
                  }`}
                >
                  {previewContent}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F8BBD0]/50 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#8D6E63]">Thân thương,</p>
                  <p className="font-editorial italic text-xl font-semibold text-[#C2185B] mt-0.5">
                    {previewSender}
                  </p>
                </div>
                <WaxSealBadge seal={seal} size="md" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
