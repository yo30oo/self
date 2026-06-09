import { useState, useEffect } from 'react';
import { 
  DEFAULT_PROFILE, 
  DEFAULT_SKILLS, 
  DEFAULT_EXPERIENCES, 
  DEFAULT_PROJECTS, 
  DEFAULT_FAQS 
} from './data';
import { Profile, Skill, Experience, Project, FAQ } from './types';
import ProfileCard from './components/ProfileCard';
import Tabs from './components/Tabs';
import { RotateCcw, ShieldCheck, Sparkles, User } from 'lucide-react';

export default function App() {
  // Profiles and other dynamic state
  const [profile, setProfile] = useState<Profile>(DEFAULT_PROFILE);
  const [skills, setSkills] = useState<Skill[]>(DEFAULT_SKILLS);
  const [experiences, setExperiences] = useState<Experience[]>(DEFAULT_EXPERIENCES);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [faqs, setFaqs] = useState<FAQ[]>(DEFAULT_FAQS);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load state from localStorage on init
  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('profile_page_config');
      const savedSkills = localStorage.getItem('profile_skills_config');
      const savedExps = localStorage.getItem('profile_exps_config');
      const savedProjs = localStorage.getItem('profile_projs_config');
      const savedFaqs = localStorage.getItem('profile_faqs_config');

      if (savedProfile) setProfile(JSON.parse(savedProfile));
      if (savedSkills) setSkills(JSON.parse(savedSkills));
      if (savedExps) setExperiences(JSON.parse(savedExps));
      if (savedProjs) setProjects(JSON.parse(savedProjs));
      if (savedFaqs) setFaqs(JSON.parse(savedFaqs));
    } catch (e) {
      console.error('Error loading saved configuration', e);
    }
    setIsLoaded(true);
  }, []);

  // Save setters
  const updateProfile = (newProfile: Profile) => {
    setProfile(newProfile);
    localStorage.setItem('profile_page_config', JSON.stringify(newProfile));
  };

  const updateSkills = (newSkills: Skill[]) => {
    setSkills(newSkills);
    localStorage.setItem('profile_skills_config', JSON.stringify(newSkills));
  };

  const updateExperiences = (newExps: Experience[]) => {
    setExperiences(newExps);
    localStorage.setItem('profile_exps_config', JSON.stringify(newExps));
  };

  const updateProjects = (newProjs: Project[]) => {
    setProjects(newProjs);
    localStorage.setItem('profile_projs_config', JSON.stringify(newProjs));
  };

  const updateFaqs = (newFaqs: FAQ[]) => {
    setFaqs(newFaqs);
    localStorage.setItem('profile_faqs_config', JSON.stringify(newFaqs));
  };

  // Reset to original developer profile details
  const handleReset = () => {
    if (confirm('모든 수정을 초기화하고 김정우의 기본 프로필 및 포트폴리오로 복구하시겠습니까?')) {
      setProfile(DEFAULT_PROFILE);
      setSkills(DEFAULT_SKILLS);
      setExperiences(DEFAULT_EXPERIENCES);
      setProjects(DEFAULT_PROJECTS);
      setFaqs(DEFAULT_FAQS);

      localStorage.removeItem('profile_page_config');
      localStorage.removeItem('profile_skills_config');
      localStorage.removeItem('profile_exps_config');
      localStorage.removeItem('profile_projs_config');
      localStorage.removeItem('profile_faqs_config');
    }
  };

  if (!isLoaded) {
    return (
      <div id="loading-spinner-wrapper" className="min-h-screen flex items-center justify-center bg-slate-50 font-sans">
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <span className="text-xs text-slate-400 font-semibold tracking-wider font-mono">LOADING APPLET</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      id="main-app-container" 
      className="min-h-screen w-full bg-[#050505] text-white flex flex-col justify-between py-6 md:py-12 px-4 selection:bg-[#D4FF00] selection:text-black relative overflow-hidden"
    >
      {/* Background Accent Decorative element representing the Artistic Flair scheme */}
      <div className="absolute top-[-120px] left-[-120px] w-[500px] h-[500px] bg-[#D4FF00] opacity-10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-[#D4FF00] opacity-[0.06] rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-4xl mx-auto space-y-6 z-10">
        {/* Dynamic header / Title */}
        <header id="app-top-header" className="flex items-center justify-between text-white/40 px-2 py-0.5">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-[#D4FF00]" />
            <span className="text-[11px] font-bold tracking-[0.3em] font-mono uppercase">PORTFOLIO / LOG 2026</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4FF00] animate-pulse"></span>
            <span className="text-[10px] font-semibold text-white/60 font-mono tracking-wider uppercase">LOGICAL SYSTEM ONLINE</span>
          </div>
        </header>

        {/* Profile Info Summary Card */}
        <ProfileCard 
          profile={profile} 
          onUpdateProfile={updateProfile} 
        />

        {/* Modular Tabs Container (FAQ, Skills & Timeline, Projects, Guestbook) */}
        <div id="tabs-pane-container" className="bg-[#0c0c0c] rounded-3xl border border-white/10 shadow-2xl p-6 md:p-8">
          <Tabs
            profile={profile}
            skills={skills}
            experiences={experiences}
            projects={projects}
            faqs={faqs}
            setSkills={updateSkills}
            setExperiences={updateExperiences}
            setProjects={updateProjects}
            setFaqs={updateFaqs}
          />
        </div>

        {/* Footer Area with Reset Buttons */}
        <footer id="app-footer" className="pt-6 pb-2 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
          <div className="flex items-center gap-1 text-[11px] text-white/40 font-mono">
            <span>© {new Date().getFullYear()} {profile.name}. ALL LOGS RESERVED.</span>
          </div>

          <button
            id="reset-original-config-btn"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2 text-[10px] uppercase tracking-wider font-bold text-white/50 hover:text-white hover:bg-white/5 rounded-lg transition-all border border-dashed border-white/10 hover:border-white/30 cursor-pointer"
            title="기본 김정우 프로필로 되돌리기"
          >
            <RotateCcw className="w-3" />
            <span>기본 데이터 복원</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
