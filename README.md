# AISH (AI Smart Hub) 웹사이트

미래를 선도하는 AI 교육 플랫폼 AISH의 공식 웹사이트입니다.

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Firebase Firestore
- **Storage**: Google Cloud Storage
- **Auth**: Firebase Authentication
- **Icons**: Lucide React

## 프로젝트 구조

```
src/
├── app/
│   ├── (public)/          # 퍼블릭 웹사이트 (7개 메인 페이지)
│   │   ├── page.tsx       # 홈
│   │   ├── about/         # 소개
│   │   ├── programs/      # 교육 프로그램
│   │   ├── instructors/   # 강사진
│   │   ├── workathon/     # 스마트워크톤
│   │   ├── videos/        # 영상·콘텐츠
│   │   └── community/     # 커뮤니티
│   └── admin/             # 관리자 패널 (CMS)
│       ├── page.tsx       # 대시보드
│       ├── settings/      # 사이트 설정
│       ├── programs/      # 프로그램 관리
│       ├── instructors/   # 강사 관리
│       ├── posts/         # 게시판 관리
│       ├── videos/        # 영상 관리
│       ├── reviews/       # 후기 관리
│       ├── workathon/     # 워크톤 관리
│       ├── faq/           # FAQ 관리
│       └── inquiries/     # 문의 관리
├── components/
│   ├── public/            # 퍼블릭 사이트 컴포넌트 (Header, Footer, FloatingCta)
│   ├── admin/             # 어드민 컴포넌트 (Sidebar, Header)
│   └── ui/                # 공용 UI 컴포넌트
├── lib/
│   ├── firebase.ts        # Firebase 초기화
│   ├── constants.ts       # 상수 정의
│   ├── utils.ts           # 유틸리티 함수
│   └── demo-data.ts       # 데모 데이터
└── types/
    └── firestore.ts       # Firestore 스키마 타입 정의
```

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일에 Firebase 프로젝트 정보를 입력하세요:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. 개발 서버 실행

```bash
npm run dev
```

- 퍼블릭 사이트: http://localhost:3000
- 어드민 패널: http://localhost:3000/admin

### 4. 프로덕션 빌드

```bash
npm run build
npm start
```

## 주요 기능

### 퍼블릭 사이트
- 히어로 섹션 + 실적 대시보드
- 5종 교육 프로그램 안내 (정규무료, 정회원유료, 온라인, 오프라인, 정부과제)
- 5인 강사 프로필 + SNS 링크
- 스마트워크톤 D-Day 카운트다운 + 참가 신청
- YouTube 영상 갤러리
- 커뮤니티 (공지, 자료실, 수료증, FAQ, 문의, 갤러리)
- 전역 수강 신청 CTA (Runmoa 연동)

### 어드민 패널
- 통합 대시보드 (현황 한눈에 보기)
- 사이트 설정 (히어로, 실적수치, CTA, 배너)
- 프로그램 CRUD + 외부 링크 관리 (Notion, Google Sites, Drive)
- 강사-프로그램 N:M 매핑
- 게시판 + 영상 + 후기 관리
- 워크톤 참가자 DB + CSV/Sheets 내보내기
- 문의 관리 (상태 추적)

## Firebase 설정

### Firestore 보안 규칙

`firestore.rules` 파일을 Firebase Console에 배포하세요.

### Firestore 인덱스

`firestore.indexes.json` 파일로 필요한 복합 인덱스를 배포합니다:

```bash
firebase deploy --only firestore:indexes
```
