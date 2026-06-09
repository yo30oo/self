import { useState } from 'react';
import { Mail, Github, Globe, MapPin, Edit3, Check, X, Sparkles } from 'lucide-react';
import { Profile } from '../types';

interface ProfileCardProps {
  profile: Profile;
  onUpdateProfile: (newProfile: Profile) => void;
}

export default function ProfileCard({ profile, onUpdateProfile }: ProfileCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<Profile>({ ...profile });

  const handleSave = () => {
    onUpdateProfile(editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditForm({ ...profile });
    setIsEditing(false);
  };

  const getAccentHex = (colorName: string) => {
    switch (colorName) {
      case 'indigo': return '#D4FF00'; // Acid Neon Yellow
      case 'emerald': return '#00FFD0'; // Aqua Teal
      case 'violet': return '#D900FF'; // Neon Magenta
      case 'amber': return '#FF8C00'; // Amber Torch
      case 'rose': return '#FF0055'; // Rose Vulkan
      default: return '#00E5FF'; // Sky Cyber
    }
  };

  const colorThemes = [
    { name: '산성 네온 (Acid Neon)', prefix: 'indigo', hex: '#D4FF00' },
    { name: '아쿠아 틸 (Aqua Teal)', prefix: 'emerald', hex: '#00FFD0' },
    { name: '사이버 마젠타 (Cyber Magenta)', prefix: 'violet', hex: '#D900FF' },
    { name: '엠버 토치 (Amber Torch)', prefix: 'amber', hex: '#FF8C00' },
    { name: '로즈 화산 (Rose Vulkan)', prefix: 'rose', hex: '#FF0055' },
    { name: '스카이 사이버 (Sky Cyber)', prefix: 'cyan', hex: '#00E5FF' },
  ];

  const currentAccent = getAccentHex(profile.accentColor);

  return (
    <div 
      id="profile-card-container" 
      className="relative bg-[#0c0c0c] rounded-3xl border border-white/10 overflow-hidden p-6 md:p-8 transition-all duration-300 shadow-[0_0_50px_rgba(0,0,0,0.8)]"
    >
      {/* Dynamic ultra-thin neon indicator rule responding to the selected accent color */}
      <div 
        id="profile-decorator"
        className="absolute top-0 left-0 w-full h-[3px] transition-all duration-500"
        style={{ backgroundColor: currentAccent }}
      />

      {!isEditing ? (
        <div id="profile-view-state" className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          {/* Avatar Section */}
          <div id="profile-avatar-container" className="relative group select-none">
            <div 
              className="w-24 h-24 md:w-32 md:h-32 rounded-2xl flex items-center justify-center text-5xl md:text-6xl border border-white/15 bg-white/[0.03] transition-all duration-500 transform group-hover:scale-105 group-hover:skew-x-1"
              style={{ boxShadow: `0 0 25px ${currentAccent}1a` }}
            >
              {profile.avatarEmoji}
            </div>
            <div 
              className="absolute -bottom-1 -right-0.5 rounded-full p-1.5 border border-white/10"
              style={{ backgroundColor: '#050505' }}
            >
              <Sparkles className="w-3.5 h-3.5" style={{ color: currentAccent }} />
            </div>
          </div>

          {/* Profile Text Details */}
          <div id="profile-text-details" className="flex-1 w-full text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
              <div>
                <h1 className="text-3xl md:text-4xl font-black font-display tracking-tight text-white uppercase flex flex-col md:flex-row md:items-baseline gap-2">
                  <span>{profile.name}</span>
                  <span className="text-sm font-medium tracking-widest text-white/50 font-sans uppercase">
                    / {profile.englishName}
                  </span>
                </h1>
                <p 
                  className="text-xs md:text-sm font-bold tracking-[0.25em] mt-1 font-mono uppercase transition-colors duration-500"
                  style={{ color: currentAccent }}
                >
                  {profile.role}
                </p>
              </div>

              <button
                id="edit-profile-btn"
                onClick={() => setIsEditing(true)}
                className="self-center md:self-start flex items-center gap-1.5 text-xs text-white/60 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-3 py-2 transition-all cursor-pointer font-mono font-bold tracking-wider"
              >
                <Edit3 className="w-3" />
                <span>EDIT LOG</span>
              </button>
            </div>

            {/* Status / Motto Badge */}
            <div id="profile-motto-wrapper" className="mt-4 flex flex-wrap justify-center md:justify-start gap-2">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold bg-white/[0.04] text-white/80 border border-white/10">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: currentAccent }} />
                <span>{profile.statusText}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white/[0.04] text-white/70 border border-white/5 font-mono">
                <MapPin className="w-3 h-3 opacity-60" />
                <span>{profile.location}</span>
              </span>
            </div>

            {/* Short Bio */}
            <p className="mt-4 text-white/70 text-sm leading-relaxed whitespace-pre-line break-keep font-sans max-w-2xl font-light">
              {profile.bio}
            </p>

            {/* Action Social Links */}
            <div id="profile-contact-links" className="mt-6 flex flex-wrap gap-2.5 justify-center md:justify-start border-t border-white/5 pt-5">
              <a
                id="profile-email-link"
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white/80 rounded-xl transition-all border border-white/10 hover:border-transparent"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  '--accent': currentAccent
                } as any}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = currentAccent;
                  e.currentTarget.style.color = '#000000';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                  e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                }}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{profile.email}</span>
              </a>
              
              {profile.github && (
                <a
                  id="profile-github-link"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white/80 rounded-xl transition-all border border-white/10 hover:border-transparent font-mono"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = currentAccent;
                    e.currentTarget.style.color = '#000000';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                  }}
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GITHUB</span>
                </a>
              )}

              {profile.blog && (
                <a
                  id="profile-blog-link"
                  href={profile.blog}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-white/80 rounded-xl transition-all border border-white/10 hover:border-transparent font-mono"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = currentAccent;
                    e.currentTarget.style.color = '#000000';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)';
                  }}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>BLOG</span>
                </a>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div id="profile-edit-state" className="space-y-5 animate-fade-in text-white/90">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <h3 className="text-md font-bold tracking-wider uppercase font-display flex items-center gap-2 text-white">
              <Sparkles className="w-4 h-4" style={{ color: currentAccent }} />
              <span>EDIT DEVICE INFORMATION</span>
            </h3>
            <span className="text-[10px] uppercase font-mono tracking-widest text-white/40">CONFIG STORED LOCALLY</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* 1st column: Basic and Emoji */}
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">이름</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full text-sm px-3 py-2 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">영문 이름</label>
                <input
                  type="text"
                  value={editForm.englishName}
                  onChange={(e) => setEditForm({ ...editForm, englishName: e.target.value })}
                  className="w-full text-sm px-3 py-2 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">이모지 아바타</label>
                  <input
                    type="text"
                    value={editForm.avatarEmoji}
                    onChange={(e) => setEditForm({ ...editForm, avatarEmoji: e.target.value })}
                    className="w-full text-center text-lg py-1.5 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                    placeholder="💁‍♂️"
                    maxLength={2}
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">지역</label>
                  <input
                    type="text"
                    value={editForm.location}
                    onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                    className="w-full text-sm px-3 py-1.5 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            {/* 2nd column: Role and links */}
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">역할 (직군)</label>
                <input
                  type="text"
                  value={editForm.role}
                  onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                  className="w-full text-sm px-3 py-2 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">이메일</label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  className="w-full text-sm px-3 py-2 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">GitHub 링크</label>
                  <input
                    type="text"
                    value={editForm.github}
                    onChange={(e) => setEditForm({ ...editForm, github: e.target.value })}
                    className="w-full text-xs px-2.5 py-2 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">블로그 링크</label>
                  <input
                    type="text"
                    value={editForm.blog}
                    onChange={(e) => setEditForm({ ...editForm, blog: e.target.value })}
                    className="w-full text-xs px-2.5 py-2 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                    placeholder="https://..."
                  />
                </div>
              </div>
            </div>

            {/* 3rd column: Bio / Status */}
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">Motto 상태</label>
                <input
                  type="text"
                  value={editForm.statusText}
                  onChange={(e) => setEditForm({ ...editForm, statusText: e.target.value })}
                  className="w-full text-sm px-3 py-2 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">한 줄 설명 (Bio)</label>
                <textarea
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  rows={2}
                  className="w-full text-sm px-3 py-2 bg-white/[0.02] border border-white/10 text-white focus:border-[#D4FF00] focus:ring-1 focus:ring-[#D4FF00] rounded-xl outline-none transition-all resize-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/50 mb-1">테마 컬러스킨 선택</label>
                <div className="flex flex-wrap gap-2 pt-1.5">
                  {colorThemes.map((theme) => (
                    <button
                      key={theme.prefix}
                      type="button"
                      onClick={() => setEditForm({ ...editForm, accentColor: theme.prefix })}
                      className="w-6 h-6 rounded-full border-2 transition-all cursor-pointer relative"
                      style={{
                        backgroundColor: theme.hex,
                        borderColor: editForm.accentColor === theme.prefix ? '#ffffff' : 'transparent',
                        boxShadow: editForm.accentColor === theme.prefix ? `0 0 10px ${theme.hex}` : 'none'
                      }}
                      title={theme.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
            <button
              onClick={handleCancel}
              className="px-4 py-2 text-xs font-bold text-white/60 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>취소</span>
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 text-xs font-bold text-black rounded-xl transition-all flex items-center gap-1 shadow-sm cursor-pointer hover:scale-[1.02]"
              style={{ backgroundColor: getAccentHex(editForm.accentColor) }}
            >
              <Check className="w-3.5 h-3.5" />
              <span>저장하기</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
