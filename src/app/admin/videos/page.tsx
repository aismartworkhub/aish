"use client";

import { useState } from "react";
import { Plus, Search, Play, Edit, Trash2, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { VIDEO_CATEGORY_LABELS } from "@/lib/constants";

const DEMO_ADMIN_VIDEOS = [
  { id: "v1", title: "AI 기초 강의 1주차 - 인공지능이란?", category: "LECTURE", duration: "15:30", instructor: "김상용", date: "2026.03.14", featured: true },
  { id: "v2", title: "프롬프트 엔지니어링 실전 가이드", category: "LECTURE", duration: "22:15", instructor: "김상용", date: "2026.03.12", featured: false },
  { id: "v3", title: "제3회 스마트워크톤 현장 스케치", category: "WORKATHON", duration: "08:45", instructor: "-", date: "2026.02.28", featured: true },
  { id: "v4", title: "바이브 코딩으로 만드는 인터랙티브 아트", category: "LECTURE", duration: "18:20", instructor: "제갈정", date: "2026.02.20", featured: false },
  { id: "v5", title: "김상용 디렉터 인터뷰", category: "INTERVIEW", duration: "12:00", instructor: "김상용", date: "2026.02.15", featured: false },
];

export default function AdminVideosPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">영상 관리</h1>
          <p className="text-gray-500 mt-1">YouTube 영상을 등록하고 관리합니다.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
          <Plus size={18} />
          영상 등록
        </button>
      </div>

      {/* YouTube URL 빠른 등록 */}
      <div className="bg-white rounded-xl border border-gray-100 p-6 mb-6 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-3">빠른 영상 등록</h3>
        <div className="flex gap-3">
          <input
            type="url"
            placeholder="YouTube URL을 붙여넣으세요 (예: https://youtu.be/...)"
            className="flex-1 px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          />
          <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors">
            <Play size={16} />
            정보 추출
          </button>
        </div>
      </div>

      {/* 검색 */}
      <div className="relative mb-6">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="영상 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
        />
      </div>

      {/* 영상 목록 */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {DEMO_ADMIN_VIDEOS.map((video) => (
          <div
            key={video.id}
            className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
              <Play size={32} className="text-white/50" />
              <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-white text-xs font-mono">
                {video.duration}
              </span>
              {video.featured && (
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-yellow-500 text-white text-xs font-medium">
                  추천
                </span>
              )}
            </div>
            <div className="p-4">
              <span className={cn(
                "text-xs font-medium px-2 py-0.5 rounded-full",
                video.category === "LECTURE" ? "bg-blue-100 text-blue-700" :
                video.category === "WORKATHON" ? "bg-purple-100 text-purple-700" :
                video.category === "INTERVIEW" ? "bg-green-100 text-green-700" :
                "bg-gray-100 text-gray-700"
              )}>
                {VIDEO_CATEGORY_LABELS[video.category]}
              </span>
              <h3 className="font-semibold text-gray-900 mt-2 text-sm line-clamp-2">{video.title}</h3>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div className="text-xs text-gray-400">
                  <span>{video.instructor}</span> · <span>{video.date}</span>
                </div>
                <div className="flex gap-1">
                  <button className="p-1.5 rounded-lg hover:bg-primary-50 text-gray-400 hover:text-primary-600 transition-colors">
                    <Edit size={14} />
                  </button>
                  <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
