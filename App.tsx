import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, Flower2, Sparkles, RotateCcw } from 'lucide-react';
import {
  Letter,
  SEED_LETTERS,
  StationeryStyle,
  WAX_SEAL_OPTIONS,
  WaxSealType,
} from './types/letter';
import { SilkRibbonBow, WaxSealBadge } from './components/CoquetteArtwork';
import { FallingPetals } from './components/FallingPetals';
import { LetterComposer } from './components/LetterComposer';
import { LetterCard } from './components/LetterCard';
import { EnvelopeSealModal } from './components/EnvelopeSealModal';
import { LetterReaderModal } from './components/LetterReaderModal';
import { ambientMusicBox } from './utils/musicBox';

const STORAGE_KEY = 'whispering_ribbon_letters_v1';

function loadLettersFromStorage(): Letter[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_LETTERS));
      return SEED_LETTERS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return SEED_LETTERS;
  } catch {
    return SEED_LETTERS;
  }
}

export default function App() {
  const [letters, setLetters] = useState<Letter[]>(() => loadLettersFromStorage());
  const [petalsEnabled, setPetalsEnabled] = useState<boolean>(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sealFilter, setSealFilter] = useState<WaxSealType | 'all'>('all');

  const [selectedLetterId, setSelectedLetterId] = useState<string | null>(null);
  const [sealingState, setSealingState] = useState<{
    isOpen: boolean;
    recipient: string;
    seal: WaxSealType;
    newLetterId?: string;
  }>({
    isOpen: false,
    recipient: '',
    seal: 'bow',
  });

  const [toastMessage, setToastMessage] = useState<string>('');

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(''), 3000);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  // Persist letters to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(letters));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [letters]);

  // Support deep link #letter=<id>
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#letter=')) {
        const id = decodeURIComponent(hash.replace('#letter=', ''));
        const exists = letters.some((item) => item.id === id);
        if (exists) {
          setSelectedLetterId(id);
        }
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, [letters]);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      ambientMusicBox.stop();
    };
  }, []);

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      ambientMusicBox.stop();
      setIsMusicPlaying(false);
    } else {
      ambientMusicBox.start();
      setIsMusicPlaying(true);
    }
  };

  const handleCreateLetter = (payload: {
    recipient: string;
    senderAlias: string;
    content: string;
    stationery: StationeryStyle;
    seal: WaxSealType;
  }) => {
    const newLetter: Letter = {
      id: `wr-${Date.now()}`,
      recipient: payload.recipient,
      senderAlias: payload.senderAlias,
      content: payload.content,
      stationery: payload.stationery,
      seal: payload.seal,
      hearts: 1,
      createdAt: new Date().toISOString(),
      isLikedByMe: false,
    };

    setLetters((prev) => [newLetter, ...prev]);
    setSealingState({
      isOpen: true,
      recipient: payload.recipient,
      seal: payload.seal,
      newLetterId: newLetter.id,
    });
  };

  const handleSealComplete = useCallback(() => {
    setSealingState((prev) => ({ ...prev, isOpen: false }));
    showToast('Lá thư của bạn đã được ghim lên Bức tường thư.');
    const wallEl = document.getElementById('wall');
    if (wallEl) {
      wallEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [showToast]);

  const handleToggleHeart = (id: string) => {
    setLetters((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextLiked = !item.isLikedByMe;
        return {
          ...item,
          isLikedByMe: nextLiked,
          hearts: Math.max(0, item.hearts + (nextLiked ? 1 : -1)),
        };
      })
    );
  };

  const handleOpenLetter = (letter: Letter) => {
    setSelectedLetterId(letter.id);
    window.history.replaceState(null, '', `#letter=${encodeURIComponent(letter.id)}`);
  };

  const handleCloseLetter = () => {
    setSelectedLetterId(null);
    if (window.location.hash.startsWith('#letter=')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  const filteredLetters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return letters.filter((item) => {
      const matchesSeal = sealFilter === 'all' || item.seal === sealFilter;
      const matchesRecipient =
        !q || item.recipient.toLowerCase().includes(q);
      return matchesSeal && matchesRecipient;
    });
  }, [letters, searchQuery, sealFilter]);

  const selectedLetter = useMemo(
    () => letters.find((l) => l.id === selectedLetterId) || null,
    [letters, selectedLetterId]
  );

  const totalHearts = useMemo(
    () => letters.reduce((acc, item) => acc + item.hearts, 0),
    [letters]
  );

  const scrollToCompose = () => {
    const el = document.getElementById('compose');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen coquette-canvas text-[#5D4037] relative">
      <FallingPetals enabled={petalsEnabled} />

      {/* 3-zone Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#FFF9FA]/90 backdrop-blur-md border-b border-[#F8BBD0]/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            className="font-editorial italic text-2xl font-bold tracking-tight text-[#C2185B] whitespace-nowrap shrink-0"
          >
            Whispering Ribbon
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#5D4037]"
          >
            <a
              href="#compose"
              className="hover:text-[#C2185B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Viết thư
            </a>
            <a
              href="#wall"
              className="hover:text-[#C2185B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Bức tường thư
            </a>
            <a
              href="#stationery-guide"
              className="hover:text-[#C2185B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Giấy & Dấu sáp
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#C2185B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Cách gửi
            </a>
          </nav>

          {/* Zone 3: Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={scrollToCompose}
              className="rounded-full bg-[#C2185B] hover:bg-[#AD1457] text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Viết thư ngay
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-20">
        {/* Hero Editorial Section */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10">
          <div className="rounded-3xl bg-white/85 border border-[#F8BBD0] p-7 sm:p-11 shadow-coquette relative overflow-hidden">
            {/* Subtle corner bows */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <SilkRibbonBow className="w-12 h-8 -ml-1" />
                  <span className="text-xs font-semibold tracking-wider text-[#C2185B]">
                    Hòm thư ẩn danh phong cách Coquette
                  </span>
                </div>

                <h1 className="font-editorial italic text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#5D4037] leading-[1.12] text-balance">
                  Những lá thư nhỏ mang hương hoa và nơ lụa
                </h1>

                <p className="mt-4 text-base sm:text-lg text-[#6D4C41] leading-relaxed max-w-xl">
                  Nơi lưu giữ những lời nhắn chưa kịp nói, những tâm sự dịu dàng
                  được gấp gọn trong trang giấy pastel và niêm phong bằng dấu sáp
                  hồng cổ điển.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToCompose}
                    className="rounded-full bg-[#C2185B] hover:bg-[#AD1457] text-white text-sm font-semibold px-6 py-3 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Bắt đầu viết thư
                  </button>
                  <a
                    href="#wall"
                    className="rounded-full bg-[#FCE4EC]/80 hover:bg-[#FCE4EC] border border-[#F8BBD0] text-[#5D4037] text-sm font-semibold px-5 py-3 transition-colors whitespace-nowrap"
                  >
                    Đọc thư trên tường
                  </a>
                  <button
                    type="button"
                    onClick={() => setPetalsEnabled((v) => !v)}
                    className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#FFF9FA] border border-[#F8BBD0] text-[#5D4037] text-sm font-medium px-4 py-3 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Flower2 className="w-4 h-4 text-[#F48FB1]" />
                    <span>{petalsEnabled ? 'Tắt cánh hoa rơi' : 'Bật cánh hoa rơi'}</span>
                  </button>
                </div>
              </div>

              {/* Right visual showcase envelope card */}
              <div className="lg:w-[340px] shrink-0">
                <div className="rounded-2xl stationery-silk-pink border-2 border-dashed border-[#F48FB1] p-6 relative">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-editorial italic text-lg font-semibold text-[#C2185B]">
                      Bưu thiếp hôm nay
                    </span>
                    <WaxSealBadge seal="heart" size="sm" />
                  </div>
                  <p className="font-editorial italic text-xl text-[#5D4037] leading-relaxed">
                    “Có những dịu dàng không cần gọi thành tên, chỉ cần được gửi
                    đi đúng lúc lòng ai đó đang cần một cái ôm nhẹ.”
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#F48FB1]/40 flex items-center justify-between text-xs text-[#8D6E63]">
                    <span>Lưu trữ cục bộ riêng tư</span>
                    <span className="tabular-nums font-semibold text-[#C2185B]">
                      {letters.length} lá thư · {totalHearts} chiếc nơ
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Letter Composer Section */}
        <LetterComposer
          isMusicPlaying={isMusicPlaying}
          onToggleMusic={handleToggleMusic}
          onSubmitLetter={handleCreateLetter}
        />

        {/* Wall of Letters Section */}
        <section
          id="wall"
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#C2185B] mb-1.5">
                Bức tường thư ẩn danh
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#5D4037]">
                Những phong thư đang chờ người ghé đọc
              </h2>
            </div>

            <p className="text-sm text-[#8D6E63] tabular-nums">
              Hiển thị {filteredLetters.length} trên tổng {letters.length} lá thư
            </p>
          </div>

          {/* Search & Wax Seal Filter Controls */}
          <div className="mb-8 rounded-2xl bg-white border border-[#F8BBD0] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#A1887F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm theo tên người nhận..."
                aria-label="Tìm kiếm theo tên người nhận"
                className="w-full rounded-xl border border-[#F8BBD0] bg-[#FFF9FA] pl-10 pr-4 py-2.5 text-sm text-[#5D4037] placeholder:text-[#A1887F] focus:outline-none focus:border-[#C2185B] focus:ring-2 focus:ring-[#FCE4EC]"
              />
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Lọc theo con dấu sáp"
            >
              <button
                type="button"
                onClick={() => setSealFilter('all')}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sealFilter === 'all'
                    ? 'bg-[#C2185B] border-[#C2185B] text-white'
                    : 'bg-[#FFF9FA] border-[#F8BBD0] text-[#5D4037] hover:bg-[#FCE4EC]'
                }`}
              >
                Tất cả dấu sáp
              </button>
              {WAX_SEAL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSealFilter(opt.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    sealFilter === opt.id
                      ? 'bg-[#C2185B] border-[#C2185B] text-white'
                      : 'bg-[#FFF9FA] border-[#F8BBD0] text-[#5D4037] hover:bg-[#FCE4EC]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Letter Grid */}
          {filteredLetters.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {filteredLetters.map((letter) => (
                <LetterCard
                  key={letter.id}
                  letter={letter}
                  onOpen={handleOpenLetter}
                  onToggleHeart={handleToggleHeart}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white border border-dashed border-[#F48FB1] p-12 text-center">
              <div className="flex justify-center mb-3">
                <SilkRibbonBow className="w-14 h-10" />
              </div>
              <h3 className="font-editorial italic text-2xl font-semibold text-[#5D4037]">
                Chưa tìm thấy lá thư nào phù hợp
              </h3>
              <p className="mt-1.5 text-sm text-[#8D6E63]">
                Hãy thử đổi từ khóa người nhận hoặc xem lại tất cả các con dấu sáp nhé.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSealFilter('all');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FCE4EC] hover:bg-[#F8BBD0] text-[#C2185B] font-semibold text-sm px-5 py-2.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Xem toàn bộ thư</span>
              </button>
            </div>
          )}
        </section>

        {/* Stationery & How it works editorial strip */}
        <section
          id="stationery-guide"
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
        >
          <div
            id="how-it-works"
            className="rounded-3xl bg-white border border-[#F8BBD0] p-7 sm:p-10 shadow-coquette"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#FCE4EC]">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#C2185B] mb-1">
                  Nghi thức gửi thư chậm
                </p>
                <h2 className="font-editorial text-3xl font-semibold text-[#5D4037]">
                  Ba bước để gói lại một miền ký ức
                </h2>
              </div>
              <Sparkles className="w-5 h-5 text-[#F48FB1] hidden sm:block" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <p className="font-editorial italic text-2xl font-semibold text-[#C2185B] mb-2">
                  01. Chọn trang giấy
                </p>
                <p className="text-sm text-[#6D4C41] leading-relaxed">
                  Tùy chọn giữa giấy hồng nơ lụa dịu mắt, giấy kem viền ren cổ
                  điển hay bưu thiếp hoa nhí mang hơi thở vintage.
                </p>
              </div>
              <div>
                <p className="font-editorial italic text-2xl font-semibold text-[#C2185B] mb-2">
                  02. Đóng con dấu sáp
                </p>
                <p className="text-sm text-[#6D4C41] leading-relaxed">
                  Gửi gắm lời nhắn cùng bí danh riêng tư, bấm niêm phong để
                  chiếc phong bì gập lại và đóng dấu sáp đỏ rượu vang.
                </p>
              </div>
              <div>
                <p className="font-editorial italic text-2xl font-semibold text-[#C2185B] mb-2">
                  03. Lưu giữ & chia sẻ
                </p>
                <p className="text-sm text-[#6D4C41] leading-relaxed">
                  Mở từng bức thư trên bức tường chung, thả tim gửi một chiếc nơ
                  hoặc lưu ngay thẻ thư thành hình ảnh kỷ niệm sắc nét.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#F8BBD0]/80 bg-white/60 py-8 mt-6 relative z-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8D6E63]">
          <div className="flex items-center gap-2.5">
            <SilkRibbonBow className="w-8 h-6" />
            <span className="font-editorial italic text-base font-semibold text-[#5D4037]">
              Whispering Ribbon
            </span>
            <span>· Góc thư ẩn danh Coquette</span>
          </div>
          <p>Dữ liệu thư mới được lưu giữ an toàn ngay trên trình duyệt của bạn.</p>
        </div>
      </footer>

      {/* Envelope Seal Animation Modal */}
      <EnvelopeSealModal
        isOpen={sealingState.isOpen}
        recipient={sealingState.recipient}
        seal={sealingState.seal}
        onComplete={handleSealComplete}
      />

      {/* Fullscreen Unfolded Letter Reader Modal */}
      <LetterReaderModal
        letter={selectedLetter}
        onClose={handleCloseLetter}
        onToggleHeart={handleToggleHeart}
        onNotify={showToast}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-2xl bg-[#5D4037] text-[#FFF9FA] px-5 py-3 text-sm font-medium shadow-lg border border-[#F48FB1]/40"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
