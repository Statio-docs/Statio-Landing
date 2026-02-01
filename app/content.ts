export const content = {
  ENG: {
    // Hero Section
    heroSubtitle:
      "Statio is an extremely lightweight, lightning-fast state management library for React.",
    heroDescription:
      "Zero unnecessary re-renders. Full TypeScript support. Productive in 5 minutes.",

    // Why Statio Section
    whySubtitle:
      "Built for developers who value performance, simplicity, and type safety.",

    // Feature Cards
    lightweightTitle: "Extremely Lightweight",
    lightweightDesc:
      "gzipped. That's 1/10 the size of Redux. Zero bloat, zero dependencies.",

    fastTitle: "Intelligent State Detection",
    fastDesc:
      "Selective subscriptions eliminate unnecessary re-renders. Components only update when their specific state slice changes.",
    fastUpdated: "✓ Updated",
    fastSkipped: "Skipped",

    intuitiveTitle: "Intuitive API",
    intuitiveDesc:
      "Simple mental model. No boilerplate, no actions, no reducers. Just state and updates. Productive in under 5 minutes.",

    middlewareTitle: "Powerful Middleware",
    middlewareDesc:
      "Highly extensible architecture. Add persistence, devtools, logging, or custom middleware. Scales from prototypes to production.",
    middlewarePersist: "Persist middleware",
    middlewareDevtools: "DevTools integration",
    middlewareCustom: "Custom interceptors",

    typescriptTitle: "TypeScript First",
    typescriptDesc:
      "Built with TypeScript from the ground up. Full type inference, autocomplete, and compile-time safety out of the box.",
    typescriptComment: "// Full type inference ✓",

    architectureTitle: "Smart Architecture",
    architectureDesc:
      "Subscription-based updates with automatic dependency tracking. No manual optimization needed.",
    architectureFlow: "State → Selector → Component",
    architectureTracked: "└─ Auto-tracked deps",

    // Developer Experience Section
    dxTitle: "Developer Experience",
    dxSubtitle: "Clean API. Full type safety. Zero configuration.",
    installation: "Installation",
    globalStore: "Global Store",
    useInComponents: "Use in Components",
    typescriptInference: "TypeScript Inference",
    tsComment1: "// count is automatically inferred as number type",
    tsComment2:
      "// user is automatically inferred as { name: string; age: number } type",
    tsComment3: "// Perfect type safety without explicit type definitions",

    // Performance Section
    performanceTitle: "Performance & Architecture",
    performanceSubtitle:
      "Designed to eliminate unnecessary re-renders through selective subscriptions.",
    performanceHow: "How Statio Avoids Unnecessary Re-renders",

    step1Title: "Selector-Based Subscriptions",
    step1Desc:
      "Components subscribe only to the specific state slices they need via selector functions.",
    step1Comment: "// Only subscribes to count",

    step2Title: "Automatic Dependency Tracking",
    step2Desc:
      "Statio tracks which state properties your selector accesses and only triggers updates when those change.",
    step2StateUpdate: "State Update:",
    step2Rerender: "Components using",
    step2ReRender: "re-render",
    step2Skip: "skip render",

    step3Title: "Shallow Equality Checks",
    step3Desc:
      "Selector results are compared using shallow equality. If the result hasn't changed, no re-render occurs.",

    architectureDiagram: "Architecture Diagram",
    diagramStore: "Store",
    diagramSelector: "Selector",
    diagramComponent: "Component",
    diagramTracks: "→ Tracks deps",
    diagramRenders: "→ Renders only when needed",

    // Footer
    footerBuilt: "Built for developers who value every experience.",
  },

  KOR: {
    // Hero Section
    heroSubtitle: "Statio는 React를 위한 초경량 상태 관리 라이브러리입니다.",
    heroDescription:
      "불필요한 리렌더링 제로. 완벽한 TypeScript 지원. 5분 안에 생산성 향상.",

    // Why Statio Section
    whySubtitle:
      "성능, 단순함, 타입 안정성을 중요하게 생각하는 개발자를 위해 만들어졌습니다.",

    // Feature Cards
    lightweightTitle: "초경량 라이브러리",
    lightweightDesc:
      "gzip 압축 시. Redux의 1/10 크기. 불필요한 코드 제로, 의존성 제로.",

    fastTitle: "지능형 상태 감지",
    fastDesc:
      "선택적 구독으로 불필요한 리렌더링을 제거합니다. 컴포넌트는 특정 상태 조각이 변경될 때만 업데이트됩니다.",
    fastUpdated: "✓ 업데이트됨",
    fastSkipped: "건너뜀",

    intuitiveTitle: "직관적인 API",
    intuitiveDesc:
      "간단한 멘탈 모델. 보일러플레이트, 액션, 리듀서 없음. 상태와 업데이트만. 5분 안에 생산성 향상.",

    middlewareTitle: "강력한 미들웨어",
    middlewareDesc:
      "높은 확장성을 가진 아키텍처. 영속성, 개발 도구, 로깅 또는 커스텀 미들웨어 추가 가능. 프로토타입부터 프로덕션까지 확장 가능.",
    middlewarePersist: "영속성 미들웨어",
    middlewareDevtools: "개발 도구 통합",
    middlewareCustom: "커스텀 인터셉터",

    typescriptTitle: "TypeScript 우선",
    typescriptDesc:
      "처음부터 TypeScript로 구축. 완벽한 타입 추론, 자동완성, 컴파일 타임 안정성을 기본 제공.",
    typescriptComment: "// 완벽한 타입 추론 ✓",

    architectureTitle: "스마트 아키텍처",
    architectureDesc:
      "자동 의존성 추적을 통한 구독 기반 업데이트. 수동 최적화 불필요.",
    architectureFlow: "상태 → 셀렉터 → 컴포넌트",
    architectureTracked: "└─ 자동 추적 의존성",

    // Developer Experience Section
    dxTitle: "개발자 경험",
    dxSubtitle: "깔끔한 API. 완벽한 타입 안정성. 설정 제로.",
    installation: "설치",
    globalStore: "전역 스토어",
    useInComponents: "컴포넌트에서 사용",
    typescriptInference: "TypeScript 타입 추론",
    tsComment1: "// count는 자동으로 number 타입으로 추론됩니다",
    tsComment2:
      "// user는 자동으로 { name: string; age: number } 타입으로 추론됩니다",
    tsComment3: "// 명시적인 타입 정의 없이 완벽한 타입 안정성",

    // Performance Section
    performanceTitle: "성능 & 아키텍처",
    performanceSubtitle:
      "선택적 구독을 통해 불필요한 리렌더링을 제거하도록 설계되었습니다.",
    performanceHow: "Statio가 불필요한 리렌더링을 방지하는 방법",

    step1Title: "셀렉터 기반 구독",
    step1Desc:
      "컴포넌트는 셀렉터 함수를 통해 필요한 특정 상태 조각만 구독합니다.",
    step1Comment: "// count만 구독합니다",

    step2Title: "자동 의존성 추적",
    step2Desc:
      "Statio는 셀렉터가 접근하는 상태 속성을 추적하고 해당 속성이 변경될 때만 업데이트를 트리거합니다.",
    step2StateUpdate: "상태 업데이트:",
    step2Rerender: "를 사용하는 컴포넌트는",
    step2ReRender: "리렌더링",
    step2Skip: "렌더링 건너뜀",

    step3Title: "얕은 동등성 검사",
    step3Desc:
      "셀렉터 결과는 얕은 동등성을 사용하여 비교됩니다. 결과가 변경되지 않으면 리렌더링이 발생하지 않습니다.",

    architectureDiagram: "아키텍처 다이어그램",
    diagramStore: "Store",
    diagramSelector: "Selector",
    diagramComponent: "Component",
    diagramTracks: "→ 의존성 추적",
    diagramRenders: "→ 필요할 때만 렌더링",

    // Footer
    footerBuilt:
      "모두의 경험을 중요하게 생각하는 개발자를 위해 만들어졌습니다.",
  },
};

export type Language = keyof typeof content;
