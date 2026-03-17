import type { Metadata } from "next";
import { Play, Film, Mic, Megaphone, MonitorPlay } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { VIDEO_CATEGORY_LABELS } from "@/lib/constants";

export const metadata: Metadata = { title: "영상·콘텐츠" };

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  LECTURE: MonitorPlay,
  WORKATHON: Film,
  INTERVIEW: Mic,
  PROMO: Megaphone,
};

const DEMO_VIDEOS = [
  {
    id: "v1",
    title: "AI 기초 강의 1주차 - 인공지능이란?",
    category: "LECTURE",
    youtubeVideoId: "dQw4w9WgXcQ",
    duration: "15:30",
    instructor: "김상용",
  },
  {
    id: "v2",
    title: "프롬프트 엔지니어링 실전 가이드",
    category: "LECTURE",
    youtubeVideoId: "dQw4w9WgXcQ",
    duration: "22:15",
    instructor: "김상용",
  },
  {
    id: "v3",
    title: "제3회 스마트워크톤 현장 스케치",
    category: "WORKATHON",
    youtubeVideoId: "dQw4w9WgXcQ",
    duration: "08:45",
    instructor: null,
  },
  {
    id: "v4",
    title: "바이브 코딩으로 만드는 인터랙티브 아트",
    category: "LECTURE",
    youtubeVideoId: "dQw4w9WgXcQ",
    duration: "18:20",
    instructor: "제갈정",
  },
  {
    id: "v5",
    title: "김상용 디렉터 인터뷰 - AI 교육의 미래",
    category: "INTERVIEW",
    youtubeVideoId: "dQw4w9WgXcQ",
    duration: "12:00",
    instructor: "김상용",
  },
  {
    id: "v6",
    title: "AISH 소개 영상",
    category: "PROMO",
    youtubeVideoId: "dQw4w9WgXcQ",
    duration: "03:30",
    instructor: null,
  },
];

export default function VideosPage() {
  const categories = Object.keys(VIDEO_CATEGORY_LABELS);

  return (
    <>
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 py-24 md:py-32">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold">영상 · 콘텐츠</h1>
          <p className="mt-4 text-primary-100 text-lg max-w-2xl mx-auto">
            강의 영상, 워크톤 현장, 강사 인터뷰 등 다양한 콘텐츠를 확인하세요
          </p>
        </div>
      </section>

      {/* 카테고리 필터 */}
      <section className="sticky top-16 md:top-20 z-20 bg-white border-b border-gray-100 shadow-sm">
        <div className="container-custom">
          <div className="flex gap-2 py-3 overflow-x-auto">
            <button className="shrink-0 px-4 py-2 rounded-full bg-primary-600 text-white text-sm font-medium">
              전체
            </button>
            {categories.map((cat) => {
              const Icon = CATEGORY_ICONS[cat] || Film;
              return (
                <button
                  key={cat}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  <Icon size={14} />
                  {VIDEO_CATEGORY_LABELS[cat]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 영상 그리드 */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEMO_VIDEOS.map((video) => {
              const CatIcon = CATEGORY_ICONS[video.category] || Film;
              return (
                <div
                  key={video.id}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all">
                      <Play size={28} className="text-white ml-1" fill="white" />
                    </div>
                    <span className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/70 text-white text-xs font-mono">
                      {video.duration}
                    </span>
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded bg-black/50 text-white text-xs">
                      <CatIcon size={12} />
                      {VIDEO_CATEGORY_LABELS[video.category]}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                    {video.instructor && (
                      <p className="mt-2 text-sm text-gray-500">{video.instructor}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
