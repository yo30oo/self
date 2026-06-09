import React, { useState, useEffect } from 'react';
import { Send, Trash2, Calendar, Smile, User2, MessageSquare } from 'lucide-react';
import { GuestbookEntry } from '../types';

interface GuestbookProps {
  accentColor: string;
}

const EMOJI_STAMPS = ['😊', '🚀', '💻', '💡', '🔥', '👍', '☕', '🎉', '🍀', '✨'];

export default function Guestbook({ accentColor }: GuestbookProps) {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('😊');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load guestbook entries from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('intro_guestbook_entries');
    if (saved) {
      try {
        setEntries(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse guestbook entries', e);
      }
    } else {
      // Default initial welcome messages
      const initial: GuestbookEntry[] = [
        {
          id: 'def-1',
          name: '홍길동',
          emoji: '🚀',
          message: '와! 포트폴리오 디자인이 정말 정교하고 트렌디하네요. 한눈에 들어오는 인터페이스가 인상적입니다. 앞으로 하시는 개발 화이팅입니다!',
          createdAt: '2026.06.01 14:30'
        },
        {
          id: 'def-2',
          name: '이수민',
          emoji: '🍀',
          message: '직군에 어울리는 최적의 레이아웃이네요. 특히 방명록을 직접 작성하고 편집할 수 있어 재밌습니다. 종종 구경 오겠습니다!',
          createdAt: '2026.06.05 09:12'
        }
      ];
      setEntries(initial);
      localStorage.setItem('intro_guestbook_entries', JSON.stringify(initial));
    }
  }, []);

  const saveEntries = (newEntries: GuestbookEntry[]) => {
    setEntries(newEntries);
    localStorage.setItem('intro_guestbook_entries', JSON.stringify(newEntries));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);

    const now = new Date();
    const formattedDate = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newEntry: GuestbookEntry = {
      id: `g-${Date.now()}`,
      name: name.trim(),
      emoji: selectedEmoji,
      message: message.trim(),
      createdAt: formattedDate
    };

    const updated = [newEntry, ...entries];
    saveEntries(updated);

    // Reset Form
    setName('');
    setMessage('');
    setSelectedEmoji('😊');
    setIsSubmitting(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('이 방명록 메시지를 삭제하시겠습니까?')) {
      const filtered = entries.filter(e => e.id !== id);
      saveEntries(filtered);
    }
  };

  const getThemeHex = () => {
    switch (accentColor) {
      case 'indigo': return '#D4FF00'; // Acid Neon Yellow
      case 'emerald': return '#00FFD0'; // Cyber Teal
      case 'violet': return '#D900FF'; // Neon Magenta
      case 'amber': return '#FF8C00'; // Electric Orange
      case 'rose': return '#FF0055'; // Crimson Neon
      default: return '#00E5FF'; // Sky Cyber
    }
  };

  const currentAccent = getThemeHex();

  return (
    <div id="guestbook-module" className="space-y-6">
      <div className="bg-[#121212]/30 rounded-2xl p-5 border border-white/5">
        <h4 className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-white mb-4">
          <MessageSquare className="w-4 h-4" style={{ color: currentAccent }} />
          <span>의견이나 격려의 편지 남기기 (SIGN GUESTBOOK)</span>
        </h4>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Stamp selection */}
            <div>
              <label className="block text-xs font-semibold text-white/50 mb-1.5 flex items-center gap-1">
                <Smile className="w-3.5 h-3.5 text-white/40" />
                <span>스탬프 선택</span>
              </label>
              <div className="flex flex-wrap gap-1.5 p-2 bg-black/40 rounded-xl border border-white/5">
                {EMOJI_STAMPS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setSelectedEmoji(emoji)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-md transition-all cursor-pointer"
                    style={{
                      backgroundColor: selectedEmoji === emoji ? `${currentAccent}20` : 'transparent',
                      borderColor: selectedEmoji === emoji ? currentAccent : 'transparent',
                      borderWidth: '1px',
                      transform: selectedEmoji === emoji ? 'scale(1.1) rotate(4deg)' : undefined
                    }}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Submitter Name */}
            <div>
              <label className="block text-xs font-semibold text-white/50 mb-1.5 flex items-center gap-1">
                <User2 className="w-3.5 h-3.5 text-white/40" />
                <span>작성자 이름</span>
              </label>
              <input
                type="text"
                required
                maxLength={20}
                placeholder="홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none focus:border-white/25 transition-all font-sans font-light"
              />
            </div>
          </div>

          {/* Letter Content */}
          <div>
            <label className="block text-xs font-semibold text-white/50 mb-1.5">메시지 내용</label>
            <textarea
              required
              rows={3}
              maxLength={300}
              placeholder="방문해 주셔서 감사합니다! 따뜻한 격려나 피드백을 자유롭게 남겨보세요."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full text-sm p-3.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none focus:border-white/25 transition-all resize-none font-sans font-light"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-black transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-40 hover:scale-[1.02] active:scale-[0.98]"
              style={{
                backgroundColor: currentAccent,
                boxShadow: `0 0 15px ${currentAccent}20`
              }}
            >
              <Send className="w-3.5 h-3.5" />
              <span>방명록 남기기</span>
            </button>
          </div>
        </form>
      </div>

      {/* Guestbook List */}
      <div id="guestbook-entries" className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <p className="text-xs font-semibold text-white/40 font-mono uppercase tracking-wider">
            {entries.length} RECORDS IN DATABASE
          </p>
        </div>

        {entries.length === 0 ? (
          <div className="py-12 text-center text-white/30">
            <p className="text-sm">남겨진 메시지가 없습니다. 첫 번째 발자취를 남겨보세요!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {entries.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-[#121212]/30 border border-white/5 hover:border-white/15 transition-all duration-300 relative group shadow-2xl"
              >
                {/* Stamp */}
                <div 
                  className="absolute top-4 right-4 text-2xl select-none rotate-6 transition-transform group-hover:scale-110 group-hover:-rotate-3 bg-white/[0.02] w-10 h-10 rounded-full flex items-center justify-center border shadow-xl"
                  style={{ borderColor: `${currentAccent}20` }}
                >
                  {item.emoji}
                </div>

                <div className="pr-10">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-white">
                      {item.name}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[9px] text-[#ffffff]/35 font-mono">
                      <Calendar className="w-3 h-3" />
                      <span>{item.createdAt}</span>
                    </span>
                  </div>

                  <p className="mt-3.5 text-white/70 text-xs leading-relaxed whitespace-pre-line break-keep font-sans font-light">
                    {item.message}
                  </p>
                </div>

                {/* Delete button (client only) */}
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="absolute bottom-3 right-3 text-red-500 hover:text-red-400 opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-950/40 rounded-lg transition-all cursor-pointer"
                  title="삭제하기"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
