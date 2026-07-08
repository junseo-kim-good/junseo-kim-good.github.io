export type Link = {
  label: string
  href: string
}

export type SkillGroup = {
  title: string
  items: string[]
}

export type Project = {
  title: string
  description: string
  impact: string
  stack: string[]
  links: Link[]
}

export type Experience = {
  period: string
  role: string
  company: string
  description: string
}

export type Portfolio = {
  name: string
  role: string
  tagline: string
  summary: string
  email: string
  location: string
  availability: string
  links: Link[]
  skills: SkillGroup[]
  projects: Project[]
  experience: Experience[]
}

export const portfolio: Portfolio = {
  name: '홍길동',
  role: '프론트엔드 개발자',
  tagline: '사용자가 빠르게 이해하고 편하게 쓰는 웹 경험을 만듭니다.',
  summary:
    'React와 TypeScript를 중심으로 제품의 첫 화면부터 배포 자동화까지 책임지는 개발자입니다. 복잡한 요구사항을 명확한 인터페이스와 안정적인 UI로 풀어내는 일을 좋아합니다.',
  email: 'hello@example.com',
  location: 'Seoul, Korea',
  availability: '새로운 기회를 탐색 중',
  links: [
    { label: 'GitHub', href: 'https://github.com/yourname' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yourname' },
    { label: 'Blog', href: 'https://yourname.dev' },
  ],
  skills: [
    {
      title: 'Frontend',
      items: ['React', 'TypeScript', 'Vite', 'CSS Modules', 'Accessibility'],
    },
    {
      title: 'Product',
      items: ['UI 설계', '성능 최적화', '디자인 시스템', '사용자 흐름 개선'],
    },
    {
      title: 'Workflow',
      items: ['GitHub Actions', 'CI/CD', 'Testing', 'Code Review'],
    },
  ],
  projects: [
    {
      title: '팀 협업 대시보드',
      description:
        '업무 상태, 담당자, 마감일을 한 화면에서 관리하는 생산성 대시보드입니다.',
      impact: '반복 확인 시간을 줄이고 팀 단위 진행 상황 파악을 쉽게 만들었습니다.',
      stack: ['React', 'TypeScript', 'Vite', 'REST API'],
      links: [
        { label: 'GitHub', href: 'https://github.com/yourname/team-dashboard' },
        { label: 'Demo', href: 'https://yourname.github.io/team-dashboard' },
      ],
    },
    {
      title: '개발자 학습 로그',
      description:
        '학습한 개념과 코드 예제를 태그 기반으로 정리하는 개인 지식 관리 앱입니다.',
      impact: '검색 가능한 기록 구조를 만들어 회고와 기술 면접 준비에 활용했습니다.',
      stack: ['React', 'Markdown', 'LocalStorage', 'CSS'],
      links: [
        { label: 'GitHub', href: 'https://github.com/yourname/dev-log' },
        { label: 'Demo', href: 'https://yourname.github.io/dev-log' },
      ],
    },
    {
      title: '포트폴리오 사이트',
      description:
        '정적 배포와 빠른 로딩을 목표로 설계한 GitHub Pages 기반 개인 웹사이트입니다.',
      impact: '프로젝트, 기술 스택, 연락 동선을 한 페이지에서 확인할 수 있게 구성했습니다.',
      stack: ['React', 'TypeScript', 'GitHub Pages'],
      links: [
        { label: 'GitHub', href: 'https://github.com/yourname/yourname.github.io' },
      ],
    },
  ],
  experience: [
    {
      period: '2025.03 - 현재',
      role: '프론트엔드 개발자',
      company: '프로덕트 팀',
      description:
        'React 기반 화면을 개발하고 공통 컴포넌트, 접근성, 배포 품질을 개선했습니다.',
    },
    {
      period: '2024.01 - 2025.02',
      role: '웹 개발 인턴',
      company: '스타트업',
      description:
        '관리자 도구의 목록, 필터, 상세 화면을 구현하고 QA 피드백을 빠르게 반영했습니다.',
    },
    {
      period: '2023.06 - 2023.12',
      role: '개인 프로젝트',
      company: '학습 및 포트폴리오',
      description:
        'TypeScript와 테스트 자동화를 학습하며 작은 웹앱을 반복적으로 배포했습니다.',
    },
  ],
}
