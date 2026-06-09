import React, { useState } from 'react';
import { 
  BookOpen, 
  Briefcase, 
  Code, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  Plus, 
  Trash2, 
  ExternalLink,
  PlusCircle,
  FolderDot,
  GraduationCap
} from 'lucide-react';
import { Profile, Skill, Experience, Project, FAQ } from '../types';
import Guestbook from './Guestbook';

interface TabsProps {
  profile: Profile;
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
  faqs: FAQ[];
  setSkills: (skills: Skill[]) => void;
  setExperiences: (exps: Experience[]) => void;
  setProjects: (projs: Project[]) => void;
  setFaqs: (faqs: FAQ[]) => void;
}

type TabType = 'overview' | 'skills' | 'projects' | 'guestbook';

export default function Tabs({
  profile,
  skills,
  experiences,
  projects,
  faqs,
  setSkills,
  setExperiences,
  setProjects,
  setFaqs
}: TabsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq1');
  const [isManageMode, setIsManageMode] = useState(false);

  // FAQ Addition Temp State
  const [newFaqQ, setNewFaqQ] = useState('');
  const [newFaqA, setNewFaqA] = useState('');

  // Skill Addition Temp State
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(80);
  const [newSkillCat, setNewSkillCat] = useState<Skill['category']>('Frontend');
  const [newSkillDesc, setNewSkillDesc] = useState('');

  // Project Temp State
  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjDesc, setNewProjDesc] = useState('');
  const [newProjRole, setNewProjRole] = useState('');
  const [newProjPeriod, setNewProjPeriod] = useState('');
  const [newProjTags, setNewProjTags] = useState('');
  const [newProjDetails, setNewProjDetails] = useState('');

  // Experience Temp State
  const [newExpCompany, setNewExpCompany] = useState('');
  const [newExpRole, setNewExpRole] = useState('');
  const [newExpPeriod, setNewExpPeriod] = useState('');
  const [newExpDesc, setNewExpDesc] = useState('');
  const [newExpAchievements, setNewExpAchievements] = useState('');

  // Add Handlers
  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaqQ.trim() || !newFaqA.trim()) return;
    const item: FAQ = {
      id: `faq-${Date.now()}`,
      question: newFaqQ.trim(),
      answer: newFaqA.trim(),
      icon: '💡'
    };
    setFaqs([...faqs, item]);
    setNewFaqQ('');
    setNewFaqA('');
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const item: Skill = {
      id: `s-${Date.now()}`,
      name: newSkillName.trim(),
      level: Math.min(Math.max(newSkillLevel, 0), 100),
      category: newSkillCat,
      description: newSkillDesc.trim() || undefined
    };
    setSkills([...skills, item]);
    setNewSkillName('');
    setNewSkillDesc('');
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle.trim() || !newProjDesc.trim()) return;
    const tagsArr = newProjTags.split(',').map(t => t.trim()).filter(Boolean);
    const detailsArr = newProjDetails.split('\n').map(d => d.trim()).filter(Boolean);
    const item: Project = {
      id: `p-${Date.now()}`,
      title: newProjTitle.trim(),
      description: newProjDesc.trim(),
      role: newProjRole.trim() || 'Software Engineer',
      period: newProjPeriod.trim() || '현재',
      tags: tagsArr.length ? tagsArr : ['Web'],
      details: detailsArr.length ? detailsArr : ['신기획 및 구현 완료']
    };
    setProjects([...projects, item]);
    setNewProjTitle('');
    setNewProjDesc('');
    setNewProjRole('');
    setNewProjPeriod('');
    setNewProjTags('');
    setNewProjDetails('');
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpCompany.trim() || !newExpDesc.trim()) return;
    const achievementsArr = newExpAchievements.split('\n').map(a => a.trim()).filter(Boolean);
    const item: Experience = {
      id: `exp-${Date.now()}`,
      company: newExpCompany.trim(),
      role: newExpRole.trim() || 'Developer',
      period: newExpPeriod.trim() || '현재',
      description: newExpDesc.trim(),
      achievements: achievementsArr
    };
    setExperiences([...experiences, item]);
    setNewExpCompany('');
    setNewExpRole('');
    setNewExpPeriod('');
    setNewExpDesc('');
    setNewExpAchievements('');
  };

  // Delete Handlers
  const handleDeleteFaq = (id: string) => {
    setFaqs(faqs.filter(f => f.id !== id));
  };

  const handleDeleteSkill = (id: string) => {
    setSkills(skills.filter(s => s.id !== id));
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter(p => p.id !== id));
  };

  const handleDeleteExperience = (id: string) => {
    setExperiences(experiences.filter(e => e.id !== id));
  };

  // Quick Colors based on theme
  const getThemeHex = () => {
    switch (profile.accentColor) {
      case 'indigo': return '#D4FF00'; // Acid Neon Yellow
      case 'emerald': return '#00FFD0'; // Aqua Teal
      case 'violet': return '#D900FF'; // Neon Magenta
      case 'amber': return '#FF8C00'; // Amber Torch
      case 'rose': return '#FF0055'; // Rose Vulkan
      default: return '#00E5FF'; // Sky Cyber
    }
  };

  const getThemeTextClass = () => {
    switch (profile.accentColor) {
      case 'indigo': return 'text-[#D4FF00]';
      case 'emerald': return 'text-[#00FFD0]';
      case 'violet': return 'text-[#D900FF]';
      case 'amber': return 'text-[#FF8C00]';
      case 'rose': return 'text-[#FF0055]';
      default: return 'text-[#00E5FF]';
    }
  };

  const getThemeBgClass = () => {
    switch (profile.accentColor) {
      case 'indigo': return 'bg-[#D4FF00]';
      case 'emerald': return 'bg-[#00FFD0]';
      case 'violet': return 'bg-[#D900FF]';
      case 'amber': return 'bg-[#FF8C00]';
      case 'rose': return 'bg-[#FF0055]';
      default: return 'bg-[#00E5FF]';
    }
  };

  const currentAccent = getThemeHex();

  // Group skills by category
  const skillCategories: Skill['category'][] = ['Frontend', 'Backend', 'DevOps & Cloud', 'Collaboration & Tools'];

  return (
    <div id="tabs-module-container" className="space-y-6">
      {/* Tabs navigation list */}
      <div id="tabs-header" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-3">
        <div className="flex overflow-x-auto gap-1 p-1 bg-white/[0.03] border border-white/5 rounded-xl no-scrollbar self-start">
          {[
            { id: 'overview', name: '스토리 & FAQ', icon: BookOpen },
            { id: 'skills', name: '기술 및 이력', icon: Briefcase },
            { id: 'projects', name: '프로젝트', icon: Code },
            { id: 'guestbook', name: '방명록', icon: MessageSquare },
          ].map((tab) => {
            const IconComponent = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-all cursor-pointer ${
                  isTabActive
                    ? 'bg-white text-black font-extrabold shadow-lg'
                    : 'text-white/40 hover:text-white/90 hover:bg-white/[0.02]'
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" style={{ color: isTabActive ? '#000000' : currentAccent }} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Global Admin Mode Switch */}
        <button
          id="manage-mode-toggle"
          onClick={() => setIsManageMode(!isManageMode)}
          className={`px-3.5 py-1.5 rounded-lg text-[10px] tracking-wider uppercase font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
            isManageMode 
              ? 'border-transparent text-black font-extrabold shadow-sm' 
              : 'bg-white/[0.03] border-white/10 text-white/60 hover:bg-white/[0.08] hover:text-white'
          }`}
          style={{
            backgroundColor: isManageMode ? currentAccent : undefined
          }}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${isManageMode ? 'bg-black animate-ping' : 'bg-white/40'}`}></span>
          <span>{isManageMode ? 'EDIT MODE: ON' : 'CONTENT EDITOR'}</span>
        </button>
      </div>

      {/* RENDER ACTIVE TAB */}
      <div id="tabs-content-body" className="transition-all duration-300 min-h-[300px]">
        
        {/* TAB 1: OVERVIEW & FAQ */}
        {activeTab === 'overview' && (
          <div id="overview-tab-pane" className="space-y-8 animate-fade-in">
            {/* Story detailed Bio */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#ffffff] font-display flex items-center gap-2.5">
                <span className="w-1 h-4" style={{ backgroundColor: currentAccent }} />
                <span>스토리 & 성장 비전 (VISION & LOGS)</span>
              </h3>
              <div className="mt-4 bg-[#121212]/50 border border-white/5 p-6 md:p-8 rounded-2xl relative">
                <p className="text-white/70 text-sm leading-relaxed whitespace-pre-line break-keep font-sans font-light">
                  {profile.detailedBio}
                </p>
              </div>
            </div>

            {/* Q&A Accordions */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-[#ffffff]">
                  자주 묻고 답하기 (Q&A)
                </h3>
              </div>

              <div id="faq-accordions" className="space-y-3">
                {faqs.map((faq) => {
                  const isExpanded = expandedFaqId === faq.id;
                  return (
                    <div 
                      key={faq.id} 
                      className="border rounded-2xl transition-all duration-300 overflow-hidden"
                      style={{
                        backgroundColor: isExpanded ? 'rgba(255, 255, 255, 0.02)' : 'transparent',
                        borderColor: isExpanded ? `${currentAccent}35` : 'rgba(255, 255, 255, 0.08)'
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                        className="w-full flex items-center justify-between p-4 text-left font-sans text-xs md:text-sm font-semibold transition-colors cursor-pointer text-white/80 hover:text-white"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="text-base select-none">{faq.icon || '💡'}</span>
                          <span>{faq.question}</span>
                        </span>
                        
                        <div className="flex items-center gap-2">
                          {isManageMode && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteFaq(faq.id);
                              }}
                              className="p-1 text-white/40 hover:text-red-500 rounded-md hover:bg-white/5 transition-all cursor-pointer"
                              title="삭제"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-white/40" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-white/40" />
                          )}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-5 pb-5 pt-1.5 text-xs md:text-sm text-white/60 leading-relaxed font-sans border-t border-white/5 whitespace-pre-line break-keep font-light">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Add FAQ form if admin mode */}
              {isManageMode && (
                <form onSubmit={handleAddFaq} className="mt-5 p-5 bg-white/[0.01] rounded-2xl border border-white/10 space-y-3">
                  <h4 className="text-xs font-bold text-[#ffffff] flex items-center gap-1.5">
                    <PlusCircle className="w-3.5 h-3.5" style={{ color: currentAccent }} />
                    <span>새로운 문답 추가하기</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    <input
                      type="text"
                      placeholder="Q. 어떤 코딩 컨벤션을 좋아하시나요?"
                      value={newFaqQ}
                      onChange={(e) => setNewFaqQ(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none focus:border-white/20"
                    />
                    <textarea
                      placeholder="A. 저는 일관성을 핵심 가치로 여깁니다..."
                      value={newFaqA}
                      onChange={(e) => setNewFaqA(e.target.value)}
                      rows={2}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none focus:border-white/20 resize-none"
                    />
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="px-3.5 py-2 text-black rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer hover:scale-[1.02] transition-transform"
                      style={{ backgroundColor: currentAccent }}
                    >
                      <Plus className="w-3 h-3" />
                      <span>추가 완료</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: SKILLS & EXPERIENCE */}
        {activeTab === 'skills' && (
          <div id="skills-tab-pane" className="space-y-8 animate-fade-in">
            {/* Skills Progress Meters block */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#ffffff] mb-4">
                보유 핵심 실무 지식 (Skills)
              </h3>
              
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {skillCategories.map((category) => {
                  const items = skills.filter(s => s.category === category);
                  if (items.length === 0 && !isManageMode) return null;

                  return (
                    <div key={category} className="bg-[#121212]/30 border border-white/5 p-5 rounded-2xl">
                      <h4 className="text-[10px] font-bold text-white/40 tracking-widest uppercase font-mono mb-4 flex items-center justify-between pb-1.5 border-b border-white/5">
                        <span>{category}</span>
                        <span className="text-[9px] text-[#ffffff]/35">Proficiency</span>
                      </h4>

                      <div className="space-y-4">
                        {items.map((skill) => (
                          <div key={skill.id} className="group relative">
                            <div className="flex justify-between items-baseline mb-1">
                              <div>
                                <span className="text-xs font-bold text-white/95 font-sans">{skill.name}</span>
                                {skill.description && (
                                  <span className="hidden md:inline-block opacity-0 group-hover:opacity-100 text-[10px] text-white/40 ml-2 transition-all duration-300">
                                    {skill.description}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-bold text-white/40 font-mono">{skill.level}%</span>
                                {isManageMode && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteSkill(skill.id)}
                                    className="text-white/40 hover:text-red-500 rounded transition-colors cursor-pointer"
                                    title="삭제"
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            </div>
                            
                            {/* Bar slider */}
                            <div className="w-full bg-white/[0.03] h-1.5 rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full transition-all duration-1000"
                                style={{ 
                                  width: `${skill.level}%`,
                                  backgroundColor: currentAccent 
                                }}
                              />
                            </div>
                          </div>
                        ))}

                        {items.length === 0 && (
                          <p className="text-xs text-white/30 py-3 text-center font-light">등록된 스킬이 없습니다.</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add Skill Form */}
              {isManageMode && (
                <form onSubmit={handleAddSkill} className="mt-4 p-5 bg-white/[0.01] rounded-2xl border border-white/10 space-y-3">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <PlusCircle className="w-3.5 h-3.5" style={{ color: currentAccent }} />
                    <span>기술 스택 직접 추가</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                    <input
                      type="text"
                      required
                      placeholder="예: Python, GraphQL"
                      value={newSkillName}
                      onChange={(e) => setNewSkillName(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none focus:border-white/20"
                    />
                    <select
                      value={newSkillCat}
                      onChange={(e) => setNewSkillCat(e.target.value as Skill['category'])}
                      className="text-xs px-2.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none cursor-pointer"
                    >
                      {skillCategories.map(c => <option key={c} value={c} className="bg-[#050505]">{c}</option>)}
                    </select>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-white/50 whitespace-nowrap">숙련도: {newSkillLevel}%</span>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        step="5"
                        value={newSkillLevel}
                        onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                        className="w-full h-1 bg-white/[0.06] rounded-lg appearance-none cursor-pointer accent-white"
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="숙련도 정보 및 설명 기재"
                      value={newSkillDesc}
                      onChange={(e) => setNewSkillDesc(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none focus:border-white/20"
                    />
                  </div>
                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="px-3.5 py-2 text-black rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer hover:scale-[1.02] transition-transform"
                      style={{ backgroundColor: currentAccent }}
                    >
                      <Plus className="w-3 h-3" />
                      <span>스택 추가</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Experience timeline */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#ffffff] mb-6">
                활동 및 경력 이력 (Experience)
              </h3>

              <div id="experience-timeline" className="mt-4 relative border-l border-white/10 pl-6 ml-3 space-y-8">
                {experiences.map((exp) => (
                  <div key={exp.id} className="relative group">
                    {/* Circle badge marker */}
                    <div 
                      className="absolute -left-[31px] top-0.5 bg-black rounded-full w-2.5 h-2.5 transition-colors duration-300 flex items-center justify-center border"
                      style={{ 
                        borderColor: currentAccent,
                        boxShadow: `0 0 10px ${currentAccent}` 
                      }}
                    />

                    <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1.5">
                      <div>
                        <h4 className="text-sm font-bold text-white">
                          {exp.company}
                        </h4>
                        <p className="text-xs text-[#ffffff]/50 font-medium font-mono uppercase tracking-wider">{exp.role}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-white/30 font-mono">{exp.period}</span>
                        {isManageMode && (
                          <button
                            type="button"
                            onClick={() => handleDeleteExperience(exp.id)}
                            className="p-1 text-white/40 hover:text-red-500 rounded transition duration-250 cursor-pointer"
                            title="삭제"
                          >
                            <Trash2 className="w-3" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="mt-2 text-xs md:text-sm text-white/75 leading-relaxed font-sans font-light">{exp.description}</p>

                    {exp.achievements && exp.achievements.length > 0 && (
                      <ul className="mt-3 space-y-1.5 pl-4 list-disc text-xs text-white/50 font-sans font-light">
                        {exp.achievements.map((item, idx) => (
                          <li key={idx} className="break-keep">{item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Add Experience Form */}
              {isManageMode && (
                <form onSubmit={handleAddExperience} className="mt-6 p-5 bg-white/[0.01] rounded-2xl border border-white/10 space-y-3">
                  <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                    <PlusCircle className="w-3.5 h-3.5" style={{ color: currentAccent }} />
                    <span>경력 / 이력 기록지 추가</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    <input
                      type="text"
                      required
                      placeholder="회사 또는 기관명"
                      value={newExpCompany}
                      onChange={(e) => setNewExpCompany(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none"
                    />
                    <input
                      type="text"
                      placeholder="역할 (예: 프론트엔드 개발자)"
                      value={newExpRole}
                      onChange={(e) => setNewExpRole(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none"
                    />
                    <input
                      type="text"
                      placeholder="재직 기간 (예: 2024.01 ~ 현재)"
                      value={newExpPeriod}
                      onChange={(e) => setNewExpPeriod(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="역할 한 줄 메인 요약"
                      value={newExpDesc}
                      onChange={(e) => setNewExpDesc(e.target.value)}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none"
                    />
                  </div>
                  <div>
                    <textarea
                      placeholder="대표적인 성과 / 성취 리스트 (줄바꿈으로 구분)"
                      value={newExpAchievements}
                      onChange={(e) => setNewExpAchievements(e.target.value)}
                      rows={2}
                      className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none resize-none font-sans"
                    />
                  </div>
                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="px-3.5 py-2 text-black rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer hover:scale-[1.02] transition-transform"
                      style={{ backgroundColor: currentAccent }}
                    >
                      <Plus className="w-3 h-3" />
                      <span>경력 추가</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PROJECTS */}
        {activeTab === 'projects' && (
          <div id="projects-tab-pane" className="space-y-6 animate-fade-in">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#ffffff]">
              대표 프로젝트 보관함 (Projects)
            </h3>

            <div id="projects-grid" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((proj) => (
                <div 
                  key={proj.id}
                  className="bg-[#121212]/30 border border-white/5 hover:border-white/15 p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 relative group shadow-2xl"
                >
                  <div>
                    {/* Head row */}
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: currentAccent }}></span>
                        <h4 className="text-sm font-bold text-white transition-colors">
                          {proj.title}
                        </h4>
                      </div>

                      {/* Admin delete */}
                      {isManageMode && (
                        <button
                          type="button"
                          onClick={() => handleDeleteProject(proj.id)}
                          className="p-1 text-white/40 hover:text-red-500 rounded transition cursor-pointer"
                          title="삭제"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <p className="text-white/40 text-[9px] uppercase tracking-widest font-mono font-bold">
                      {proj.period} | {proj.role}
                    </p>

                    <p className="mt-3.5 text-white/70 text-xs md:text-sm leading-relaxed whitespace-pre-line font-sans font-light">
                      {proj.description}
                    </p>

                    {/* Bullet Highlights */}
                    {proj.details && proj.details.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-l pl-3 ml-1" style={{ borderColor: `${currentAccent}35` }}>
                        {proj.details.map((bullet, idx) => (
                          <li key={idx} className="text-xs text-white/50 leading-relaxed font-sans font-light list-none break-keep">
                            • {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Foot tags & triggers */}
                  <div className="mt-6 pt-4 border-t border-white/5 flex flex-wrap justify-between items-center gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-white/[0.04] text-white/65 border border-white/5 font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      {proj.link && (
                        <a 
                          href={proj.link} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="px-2.5 py-1 text-[10px] font-bold text-black rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                          style={{ backgroundColor: currentAccent }}
                        >
                          <span>Live 데모</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Project Form */}
            {isManageMode && (
              <form onSubmit={handleAddProject} className="p-5 bg-white/[0.01] rounded-2xl border border-white/10 space-y-3">
                <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                  <PlusCircle className="w-3.5 h-3.5" style={{ color: currentAccent }} />
                  <span>새 포트폴리오 프로젝트 추가</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="프로젝트명"
                    value={newProjTitle}
                    onChange={(e) => setNewProjTitle(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none"
                  />
                  <input
                    type="text"
                    placeholder="개발 기간 (예: 2025.01 ~ 2025.05)"
                    value={newProjPeriod}
                    onChange={(e) => setNewProjPeriod(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none"
                  />
                  <input
                    type="text"
                    placeholder="내 역할 및 인원 (예: 1인 기획 및 풀스택 개발)"
                    value={newProjRole}
                    onChange={(e) => setNewProjRole(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none"
                  />
                  <input
                    type="text"
                    placeholder="사용 기술태그 (쉽표로 구분: React, Node.js)"
                    value={newProjTags}
                    onChange={(e) => setNewProjTags(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-white outline-none"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="프로젝트 핵심 개요 한 문장 설명"
                    value={newProjDesc}
                    onChange={(e) => setNewProjDesc(e.target.value)}
                    className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-[#ffffff] outline-none"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="상세 성과 및 기능 하이라이트 리스트 (줄바꿈으로 기재)"
                    value={newProjDetails}
                    onChange={(e) => setNewProjDetails(e.target.value)}
                    rows={3}
                    className="w-full text-xs px-3.5 py-2.5 bg-[#121212] border border-white/10 rounded-xl text-[#ffffff] outline-none resize-none font-sans"
                  />
                </div>
                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-black rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer hover:scale-[1.02] transition-transform"
                    style={{ backgroundColor: currentAccent }}
                  >
                    <Plus className="w-3 h-3" />
                    <span>프로젝트 등록</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* TAB 4: GUESTBOOK */}
        {activeTab === 'guestbook' && (
          <div id="guestbook-tab-pane" className="animate-fade-in">
            <Guestbook accentColor={profile.accentColor} />
          </div>
        )}

      </div>
    </div>
  );
}
