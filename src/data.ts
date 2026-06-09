import { Profile, Skill, Experience, Project, FAQ } from './types';

export const DEFAULT_PROFILE: Profile = {
  name: '김정우',
  englishName: 'Jungwoo Kim',
  role: 'Full Stack Web Developer',
  bio: '더 나은 사용자 인터랙션과 직관적인 화면 설계, 확장 가능한 백엔드 설계를 고민하는 개발자 김정우입니다.',
  detailedBio: '기술은 문제를 해결하기 위한 수단이라고 생각합니다. 사용자가 느낄 매끄러운 디테일부터 서버 유연성까지 전체적인 사용성을 탐구하며, 최신 트렌드를 지속적으로 학습하여 프로덕션에 적용하고 있습니다. 팀과 함께 지식을 나누고 치열하게 코드 리뷰를 하며 성장하는 것에 가치를 둡니다.',
  email: 'dev.jungwoo@gmail.com',
  github: 'https://github.com/example-jungwoo',
  blog: 'https://velog.io/@example',
  location: '대한민국, 서울',
  statusText: '새로운 도전에 언제나 열려있습니다 🚀',
  avatarEmoji: '👨‍💻',
  accentColor: 'indigo' // Tailwind color spectrum name
};

export const DEFAULT_SKILLS: Skill[] = [
  {
    id: 's1',
    name: 'React',
    level: 90,
    category: 'Frontend',
    description: '효율적인 렌더링, 컴포넌트 재사용성 설계 및 커스텀 훅 개발에 유연합니다.'
  },
  {
    id: 's2',
    name: 'TypeScript',
    level: 85,
    category: 'Frontend',
    description: '정적 타입을 적극 사용해 런타임 오류를 최소화하고 안전한 코드베이스를 구축합니다.'
  },
  {
    id: 's3',
    name: 'Tailwind CSS',
    level: 95,
    category: 'Frontend',
    description: '반응형 레이아웃 및 디테일한 테마 커스터마이징, 모던 디자인을 빠르게 표현합니다.'
  },
  {
    id: 's4',
    name: 'Next.js',
    level: 80,
    category: 'Frontend',
    description: 'SSR, SSG 렌더링 패턴 분석 및 SEO 최적화와 라우팅 설계가 가능합니다.'
  },
  {
    id: 's5',
    name: 'Node.js & Express',
    level: 82,
    category: 'Backend',
    description: '비동기 이벤트를 기반으로 확장 가능한 가볍고 안전한 RESTful API를 설계합니다.'
  },
  {
    id: 's6',
    name: 'PostgreSQL',
    level: 75,
    category: 'Backend',
    description: '기본적인 데이터베이스 정규화 구조 설계 및 쿼리 최적화, 인덱싱을 지원합니다.'
  },
  {
    id: 's7',
    name: 'Git & GitHub',
    level: 88,
    category: 'Collaboration & Tools',
    description: 'Gitflow 브랜치 전략, 세련된 커밋 컨벤션 지향 및 GitHub Action을 다룹니다.'
  },
  {
    id: 's8',
    name: 'Docker / Cloud',
    level: 70,
    category: 'DevOps & Cloud',
    description: '컨테이너 기반 로컬 세팅 환경 통일 및 ECS 기반 이중 배포 작업을 진행했습니다.'
  }
];

export const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    company: '스튜디오 유니버스 (Studio Universe)',
    role: 'Front-End Lead / Full Stack Developer',
    period: '2024.03 ~ 현재',
    description: '신규 협업 솔루션 프로덕트 ‘TaskFlow’ 웹 버전을 리딩하며 고효율 스펙 설계 및 전반적인 웹 아키텍처 구축을 담당했습니다.',
    achievements: [
      '웹 바이탈즈 분석을 바탕으로 첫 화면 로딩 성능을 42% (3.2초 -> 1.8초) 개선',
      '공통 UI 컴포넌트 라이브러리 직접 주도하여 사내 프론트엔드 작업 공수 주 12시간 단축',
      '협업 알림을 위한 WebSocket 실시간 알림 센터 프로토콜 개발 및 부하 최소화'
    ]
  },
  {
    id: 'exp2',
    company: '클라우더스 코리아 (Clouders Korea)',
    role: 'Junior Full Stack Developer',
    period: '2022.01 ~ 2024.02 (2년 1개월)',
    description: '엔터프라이즈 하이브리드 대시보드 및 사내 어드민 페이지 데이터 집계 모듈을 메인 개발하고 유지보수했습니다.',
    achievements: [
      '기존 Legacy 어드민 전체 React + TypeScript 마이그레이션 및 상태 관리 효율성 증대',
      '사용자별 접속 로그 분석 모듈 백엔드 최적화로 일일 대규모 디스크 IO 부하 25% 경감',
      '다국어 처리(i18n) 통합 설정 도입 및 아시아 3개 지사 커스텀 기능 롤아웃 성공'
    ]
  }
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'TaskFlow (실시간 고성능 협업 대시보드)',
    description: '프로젝트 단위 칸반보드 및 동료들과의 일정 조율을 하나로 묶어 제공하는 효율적인 관리 툴입니다.',
    role: 'Full Stack Developer (개인 기획 및 1인 개발)',
    period: '2024.11 ~ 2025.02',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Motion'],
    details: [
      '드래그 앤 드롭을 활용한 직관적인 칸반 태스크 카드 이동 기능',
      'Recharts를 접목해 주차별 진행 상황, 완료 개수, 우선순위 격차 실시간 서머리 리포트 제공',
      'Local Storage 상호 연결을 지원하여 새로고침 시에도 소중한 업무 데이터 완벽 유지',
      'motion 라이브러리를 사용해 카드를 당겼을 때 자석처럼 달라붙는 부드러운 물리 효과 적용'
    ]
  },
  {
    id: 'p2',
    title: 'MindPal (개인 회고 및 일기 마크다운 허브)',
    description: '개발자들의 매일의 성장 기록을 아름답고 편리하게 작성할 수 있도록 보조하는 마크다운 특화 에디터입니다.',
    role: 'Front-end Developer (팀 프로젝트 / 2인)',
    period: '2024.05 ~ 2024.08',
    tags: ['Next.js', 'React Markdown', 'Zustand', 'Tailwind CSS'],
    details: [
      '클라이언트 단에서 작성하고 즉각 뷰어로 교차 확인이 가능한 화면 스플릿(Grid Split) 구조',
      '코드 스니펫 색상 테마 및 개발 완료 스택 배지 다이렉트 렌더러 지원',
      '회고 작성 루틴을 리마인드하는 인터랙티브 캘린더 위젯 구현'
    ]
  }
];

export const DEFAULT_FAQS: FAQ[] = [
  {
    id: 'faq1',
    question: 'Q. 개발할 때 가장 중요하게 삼는 나침반은 무엇인가요?',
    answer: '유지보수하기 좋은 소프트웨어가 늘 이긴다고 믿습니다. 내일의 동료, 혹은 한 달 뒤의 나 자신도 주저 없이 코드를 한 문장 읽고 수정 흐름을 깨달을 수 있을 정도의 정제된 가독성과 테스트를 확보하려 늘 노력합니다.',
    icon: '🧭'
  },
  {
    id: 'faq2',
    question: 'Q. 기술 습득 시 보통 어떤 행동 패턴을 취하는지?',
    answer: '새로운 아티클이나 공식 도큐먼트를 빠르게 독파한 후, 작은 프로젝트나 토이 앱 구현을 통해 이론 핵심을 손끝으로 가볍게 증명해 봅니다. 이후 병목이나 예외 상황을 만들며 깊이 있는 한계를 시험하곤 합니다.',
    icon: '⚡'
  },
  {
    id: 'faq3',
    question: 'Q. 협업 상황에서 ‘좋은 동료’의 모습은 어떤 모습일까요?',
    answer: '실수가 발생했을 때 범인을 찾기보다는 원인을 함께 격파하려 어깨를 나란히 하는 사람입니다. 누군가가 의문을 표하면, 방어 기제를 취하기보다 배움의 훌륭한 계기로 보며 귀를 여는 성실함을 지향합니다.',
    icon: '🤝'
  }
];
