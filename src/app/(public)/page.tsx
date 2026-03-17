import Link from "next/link";
import {
  ArrowRight, Search, SlidersHorizontal, ChevronRight,
  Users, GraduationCap, UserCheck, Building, Star,
  BookOpen, Trophy, Monitor, Smartphone, Factory, Home,
} from "lucide-react";
import { CTA_URL, CTA_TEXT, PROGRAM_CATEGORY_LABELS } from "@/lib/constants";
import { DEMO_STATS, DEMO_PROGRAMS, DEMO_REVIEWS, DEMO_WORKATHON } from "@/lib/demo-data";
import { calculateDDay } from "@/lib/utils";
import StatusBadge from "@/components/ui/StatusBadge";

const STAT_ICONS: Record<string, React.ElementType> = {
  Users, GraduationCap, UserCheck, Building,
};

const EDUCATION_CATEGORIES = [
  {
    title: "AI 기초",
    subtitle: "Foundation",
    description: "인공지능의 기본 개념부터 실무 활용까지",
    icon: Monitor,
    span: "col-span-1 row-span-1",
    bg: "from-blue-900/90 to-blue-800/90",
  },
  {
    title: "데이터 분석",
    subtitle: "Data Analysis",
    description: "Python 기반 데이터 분석과 시각화",
    icon: SlidersHorizontal,
    span: "col-span-1 row-span-2",
    bg: "from-cyan-800/90 to-teal-700/90",
  },
  {
    title: "바이브 코딩",
    subtitle: "Vibe Coding",
    description: "코드로 만드는 크리에이티브 작품",
    icon: Smartphone,
    span: "col-span-1 row-span-1",
    bg: "from-indigo-900/90 to-indigo-800/90",
  },
  {
    title: "정부과제",
    subtitle: "Government",
    description: "정부과제 연계 전문 교육 프로그램",
    icon: Factory,
    span: "col-span-1 row-span-1",
    bg: "from-slate-800/90 to-slate-700/90",
  },
];

const SPECIALTY_CARDS = [
  {
    title: "체계적 교육",
    subtitle: "SYSTEM",
    description: "단계별 커리큘럼으로 AI 기초부터 실무까지 체계적으로 학습합니다.",
    gradient: "from-blue-600 to-blue-500",
  },
  {
    title: "실무 중심",
    subtitle: "PRACTICE",
    description: "이론에 그치지 않고 실제 프로젝트로 실무 역량을 키웁니다.",
    gradient: "from-emerald-600 to-emerald-500",
  },
  {
    title: "커뮤니티",
    subtitle: "COMMUNITY",
    description: "같은 목표를 가진 동료들과 네트워킹하며 함께 성장합니다.",
    gradient: "from-violet-600 to-violet-500",
  },
];

const RECENT_NOTICES = [
  { title: "[모집] AI 기초 정규과정 11기 수강생 모집 안내", date: "2026.03.15" },
  { title: "제4회 스마트워크톤 사전 등록으로 참가 신청이 곧 마감됩니다", date: "2026.03.14" },
  { title: "2026년 상반기 교육 일정 안내", date: "2026.03.10" },
  { title: "제3회 스마트워크톤 결과 발표", date: "2026.02.28" },
];

export default function HomePage() {
  const dDay = calculateDDay(new Date(DEMO_WORKATHON.eventDate));

  return (
    <>
      {/* ── S1: 히어로 슬라이더 ── */}
      <section className="relative h-[540px] md:h-[620px] bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-[url('/images/placeholder-program.jpg')] bg-cover bg-center opacity-40" />

        <div className="container-custom relative z-20 h-full flex items-center">
          <div className="max-w-xl">
            <p className="text-primary-400 text-sm font-semibold tracking-widest uppercase mb-3">
              AI Smart Work Hub
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white leading-[1.15]">
              미래를 선도하는
              <br />
              AI 교육 플랫폼
            </h1>
            <p className="mt-5 text-gray-300 text-base md:text-lg leading-relaxed max-w-md">
              체계적인 교육과 실무 중심 연구로
              당신의 AI 역량을 한 단계 끌어올립니다.
            </p>
            <div className="mt-8 flex gap-3">
              <Link
                href={CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white text-sm font-semibold rounded hover:bg-primary-700 transition-colors"
              >
                {CTA_TEXT}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 text-white text-sm font-semibold rounded hover:bg-white/10 transition-colors"
              >
                교육 과정 보기
              </Link>
            </div>
          </div>
        </div>

        {/* 슬라이더 인디케이터 */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          <span className="w-8 h-1 rounded-full bg-white" />
          <span className="w-8 h-1 rounded-full bg-white/30" />
          <span className="w-8 h-1 rounded-full bg-white/30" />
        </div>
      </section>

      {/* ── S2: 빠른 검색 바 ── */}
      <section className="relative -mt-12 z-30">
        <div className="container-custom">
          <div className="bg-white rounded-lg shadow-xl shadow-gray-200/60 grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            <div className="p-6 md:p-8">
              <h3 className="text-base font-bold text-gray-900 mb-1">
                빠른 과정 검색
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                과정명 또는 키워드를 입력하세요.
              </p>
              <div className="relative">
                <input
                  type="text"
                  placeholder="예) AI 기초, 데이터 분석, 바이브 코딩"
                  className="w-full pl-4 pr-12 py-3 rounded border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-600 transition-colors">
                  <Search size={20} />
                </button>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <h3 className="text-base font-bold text-gray-900 mb-1">
                카테고리 검색
              </h3>
              <p className="text-sm text-gray-400 mb-4">
                관심 분야의 교육 카테고리를 선택해주세요.
              </p>
              <div className="relative">
                <select className="w-full appearance-none pl-4 pr-12 py-3 rounded border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-gray-600">
                  <option>전체 카테고리</option>
                  {Object.values(PROGRAM_CATEGORY_LABELS).map((label) => (
                    <option key={label}>{label}</option>
                  ))}
                </select>
                <SlidersHorizontal size={20} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── S3: Education (모자이크 그리드) ── */}
      <section className="py-20 md:py-28">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Education
            </h2>
            <p className="mt-3 text-gray-400">
              목표에 맞는 최적의 AI 교육 과정을 제공합니다.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 max-w-4xl mx-auto auto-rows-[200px] md:auto-rows-[220px]">
            {EDUCATION_CATEGORIES.map((cat, index) => (
              <Link
                key={cat.title}
                href="/programs"
                className={`group relative rounded-lg overflow-hidden ${cat.span}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.bg}`} />
                <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-gray-900/10 transition-colors" />
                <div className="relative z-10 p-5 md:p-6 h-full flex flex-col justify-end">
                  <cat.icon size={28} className="text-white/60 mb-3" />
                  <h3 className="text-lg md:text-xl font-bold text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-white/50 font-medium tracking-wide mt-0.5">
                    {cat.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── S4: Specialty (그라데이션 카드) ── */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Specialty
            </h2>
            <p className="mt-3 text-gray-400">
              AISH만의 차별화된 교육 가치를 경험하세요.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {SPECIALTY_CARDS.map((card) => (
              <div
                key={card.subtitle}
                className={`relative rounded-lg overflow-hidden bg-gradient-to-br ${card.gradient} p-7 md:p-8 text-white min-h-[200px] flex flex-col justify-between`}
              >
                <div>
                  <p className="text-xs font-semibold tracking-widest text-white/60 uppercase">
                    {card.subtitle}
                  </p>
                  <h3 className="text-xl md:text-2xl font-bold mt-2">
                    {card.title}
                  </h3>
                </div>
                <p className="text-sm text-white/80 leading-relaxed mt-4">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── S5: 숫자 실적 ── */}
      <section className="py-20 md:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200 rounded-lg overflow-hidden">
            {DEMO_STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.icon] || Users;
              return (
                <div
                  key={stat.label}
                  className="bg-white p-8 text-center"
                >
                  <Icon size={28} className="text-primary-600 mx-auto mb-3" />
                  <div className="text-3xl md:text-4xl font-bold text-gray-900">
                    {stat.value.toLocaleString()}
                    <span className="text-base text-gray-400 font-medium ml-0.5">
                      {stat.unit}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── S6: 워크톤 쇼케이스 (다크 패널 + 이미지) ── */}
      <section className="py-0">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 rounded-lg overflow-hidden">
            {/* 다크 패널 */}
            <div className="bg-[#1a1e2e] p-8 md:p-12 flex flex-col justify-center">
              <p className="text-primary-400 text-xs font-semibold tracking-widest uppercase mb-3">
                Smart Workathon
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                {DEMO_WORKATHON.title}
              </h2>
              <p className="mt-4 text-gray-400 text-sm leading-relaxed">
                {DEMO_WORKATHON.description}
              </p>
              <div className="mt-5 flex items-center gap-4 text-sm text-gray-500">
                <span className="text-white font-bold text-lg">D-{dDay}</span>
                <span className="w-px h-4 bg-gray-700" />
                <span>{DEMO_WORKATHON.eventDate}</span>
                <span className="w-px h-4 bg-gray-700" />
                <span>{DEMO_WORKATHON.venue}</span>
              </div>
              <div className="mt-8">
                <Link
                  href="/workathon"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white text-sm font-semibold rounded hover:bg-primary-700 transition-colors"
                >
                  참가 신청하기
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>

            {/* 이미지 패널 */}
            <div className="bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center min-h-[320px]">
              <div className="text-center">
                <Trophy size={64} className="text-primary-300 mx-auto mb-4" />
                <p className="text-primary-400 text-sm font-medium">
                  {DEMO_WORKATHON.currentParticipantCount}/{DEMO_WORKATHON.maxParticipants}명 참여중
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── S7: 교육 프로그램 카드 ── */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                Program
              </h2>
              <p className="mt-2 text-gray-400">진행중인 교육 과정</p>
            </div>
            <Link
              href="/programs"
              className="hidden md:inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 transition-colors font-medium"
            >
              전체 보기
              <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEMO_PROGRAMS.filter((p) => p.status !== "CLOSED")
              .map((program) => (
                <Link
                  key={program.id}
                  href={`/programs#${program.id}`}
                  className="group bg-white rounded-lg overflow-hidden border border-gray-200/80 hover:shadow-lg hover:shadow-gray-200/60 transition-all"
                >
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center relative">
                    <BookOpen size={36} className="text-gray-300" />
                    <div className="absolute top-3 left-3">
                      <StatusBadge status={program.status} />
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-gray-400 mb-1">
                      {PROGRAM_CATEGORY_LABELS[program.category]}
                    </p>
                    <h3 className="text-sm font-bold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">
                      {program.title}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1.5 line-clamp-2">
                      {program.summary}
                    </p>
                  </div>
                </Link>
              ))}
          </div>

          <div className="text-center mt-10 md:hidden">
            <Link
              href="/programs"
              className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 transition-colors font-medium"
            >
              전체 보기
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── S8: 수강생 후기 ── */}
      <section className="py-20 md:py-28">
        <div className="container-custom">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
              Review
            </h2>
            <p className="mt-3 text-gray-400">수강생들의 생생한 후기</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEMO_REVIEWS.map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 border border-gray-200/80"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < review.rating
                          ? "text-amber-400 fill-amber-400"
                          : "text-gray-200"
                      }
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-4">
                  {review.content}
                </p>
                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                    <span className="text-gray-500 font-semibold text-xs">
                      {review.authorName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">
                      {review.authorName}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      {review.authorCohort}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── S9: NewsRoom ── */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-10">
            {/* 공지사항 */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">NewsRoom</h3>
                <Link
                  href="/community?tab=notice"
                  className="text-xs text-gray-400 hover:text-primary-600 transition-colors flex items-center gap-0.5"
                >
                  더보기
                  <ChevronRight size={14} />
                </Link>
              </div>
              <div className="bg-white rounded-lg border border-gray-200/80 divide-y divide-gray-100">
                {RECENT_NOTICES.map((notice, index) => (
                  <Link
                    key={index}
                    href="/community?tab=notice"
                    className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm text-gray-700 truncate pr-4">
                      {notice.title}
                    </span>
                    <span className="text-xs text-gray-400 shrink-0">
                      {notice.date}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA 패널 */}
            <div className="flex flex-col justify-center">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                AI 시대, 지금 시작하세요
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">
                AISH와 함께라면 누구나 AI 전문가로 성장할 수 있습니다.
                무료 정규 과정부터 실무 프로젝트까지, 단계별로 설계된 커리큘럼이 준비되어 있습니다.
              </p>
              <div>
                <Link
                  href={CTA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-600 text-white text-sm font-semibold rounded hover:bg-primary-700 transition-colors"
                >
                  {CTA_TEXT}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
