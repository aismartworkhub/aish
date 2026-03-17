"use client";

import { useState } from "react";
import {
  Bell, FileText, Award, HelpCircle, Mail,
  ImageIcon, ChevronDown, ChevronUp, Pin, Download,
  Send, Search,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_FAQ } from "@/lib/demo-data";

type Tab = "notice" | "resource" | "certificate" | "faq" | "inquiry" | "gallery";

const TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "notice", label: "공지사항", icon: Bell },
  { id: "resource", label: "자료실", icon: FileText },
  { id: "certificate", label: "수료증 발급", icon: Award },
  { id: "faq", label: "FAQ", icon: HelpCircle },
  { id: "inquiry", label: "문의하기", icon: Mail },
  { id: "gallery", label: "갤러리", icon: ImageIcon },
];

const DEMO_NOTICES = [
  { id: 1, title: "[모집] AI 기초 정규과정 11기 수강생 모집 안내", date: "2026.03.15", isPinned: true, views: 234 },
  { id: 2, title: "[안내] 2026년 상반기 교육 일정 안내", date: "2026.03.10", isPinned: true, views: 189 },
  { id: 3, title: "[소식] 제3회 스마트워크톤 결과 발표", date: "2026.02.28", isPinned: false, views: 156 },
  { id: 4, title: "[안내] 설 연휴 휴무 안내", date: "2026.01.25", isPinned: false, views: 98 },
  { id: 5, title: "[모집] 데이터분석 실무 3기 모집 안내", date: "2026.01.15", isPinned: false, views: 201 },
];

const DEMO_RESOURCES = [
  { id: 1, title: "AI 기초 11기 - 1주차 강의자료", type: "PDF", date: "2026.03.15", size: "2.4MB" },
  { id: 2, title: "프롬프트 엔지니어링 실습 가이드", type: "PDF", date: "2026.03.14", size: "5.1MB" },
  { id: 3, title: "데이터 분석 실습 데이터셋", type: "CSV", date: "2026.03.10", size: "12.3MB" },
  { id: 4, title: "AI 기초 10기 커리큘럼 전체 자료", type: "PPT", date: "2026.02.28", size: "45.2MB" },
];

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<Tab>("notice");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <>
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 py-24 md:py-32">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold">커뮤니티</h1>
          <p className="mt-4 text-primary-100 text-lg max-w-2xl mx-auto">
            공지사항, 학습 자료, FAQ 등 유용한 정보를 확인하세요
          </p>
        </div>
      </section>

      {/* 탭 네비게이션 */}
      <section className="sticky top-16 md:top-20 z-20 bg-white border-b border-gray-100 shadow-sm">
        <div className="container-custom">
          <div className="flex gap-1 py-2 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "bg-primary-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                )}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          {/* 공지사항 */}
          {activeTab === "notice" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">공지사항</h2>
                <div className="relative">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="검색..."
                    className="pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
                {DEMO_NOTICES.map((notice, index) => (
                  <div
                    key={notice.id}
                    className={cn(
                      "flex items-center gap-4 px-6 py-4 hover:bg-gray-50 cursor-pointer transition-colors",
                      index !== DEMO_NOTICES.length - 1 && "border-b border-gray-100"
                    )}
                  >
                    {notice.isPinned && <Pin size={14} className="text-primary-500 shrink-0" />}
                    <span className={cn("flex-1 text-sm", notice.isPinned ? "font-semibold text-gray-900" : "text-gray-700")}>
                      {notice.title}
                    </span>
                    <span className="text-xs text-gray-400 shrink-0">{notice.date}</span>
                    <span className="text-xs text-gray-400 shrink-0">{notice.views}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 자료실 */}
          {activeTab === "resource" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">자료실</h2>
              <div className="space-y-3">
                {DEMO_RESOURCES.map((res) => (
                  <div
                    key={res.id}
                    className="flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-shadow"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
                      <FileText size={22} className="text-primary-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate">{res.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {res.type} · {res.size} · {res.date}
                      </p>
                    </div>
                    <button className="shrink-0 p-2 rounded-lg hover:bg-primary-50 text-primary-600 transition-colors">
                      <Download size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 수료증 발급 */}
          {activeTab === "certificate" && (
            <div className="text-center py-12">
              <Award size={64} className="text-primary-300 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-gray-900">수료증 발급</h2>
              <p className="mt-4 text-gray-500 max-w-md mx-auto">
                과정 수료 후 아래 정보를 입력하시면 수료증을 확인하실 수 있습니다.
              </p>
              <div className="mt-8 max-w-sm mx-auto space-y-4">
                <input
                  type="text"
                  placeholder="수료증 발급 번호 (예: AISH-2026-11-001)"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
                <input
                  type="email"
                  placeholder="등록 이메일"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
                <button className="w-full py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors">
                  수료증 조회
                </button>
              </div>
            </div>
          )}

          {/* FAQ */}
          {activeTab === "faq" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">자주 묻는 질문</h2>
              <div className="space-y-3">
                {DEMO_FAQ.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl border border-gray-100 overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full flex items-center justify-between p-5 text-left"
                    >
                      <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                      {expandedFaq === index ? (
                        <ChevronUp size={20} className="text-primary-500 shrink-0" />
                      ) : (
                        <ChevronDown size={20} className="text-gray-400 shrink-0" />
                      )}
                    </button>
                    {expandedFaq === index && (
                      <div className="px-5 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 문의하기 */}
          {activeTab === "inquiry" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">문의하기</h2>
              <div className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">이름 *</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                      placeholder="홍길동"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">이메일 *</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">카테고리</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 bg-white">
                    <option>일반 문의</option>
                    <option>수강 관련</option>
                    <option>협력 제안</option>
                    <option>기타</option>
                  </select>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">제목 *</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                    placeholder="문의 제목"
                  />
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">내용 *</label>
                  <textarea
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 resize-none"
                    placeholder="문의 내용을 입력해 주세요"
                  />
                </div>
                <button className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors">
                  <Send size={18} />
                  문의 보내기
                </button>
              </div>
            </div>
          )}

          {/* 갤러리 */}
          {activeTab === "gallery" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">갤러리</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-2xl bg-gradient-to-br from-primary-100 to-purple-50 flex items-center justify-center cursor-pointer hover:shadow-lg transition-shadow"
                  >
                    <ImageIcon size={32} className="text-primary-300" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
