"use client";

import { useState } from "react";
import {
  ImageIcon, Hash, MousePointerClick, Megaphone,
  Save, Plus, Trash2, GripVertical,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_STATS } from "@/lib/demo-data";

type SettingsTab = "hero" | "stats" | "cta" | "banner";

const SETTINGS_TABS: { id: SettingsTab; label: string; icon: React.ElementType }[] = [
  { id: "hero", label: "히어로 섹션", icon: ImageIcon },
  { id: "stats", label: "실적 수치", icon: Hash },
  { id: "cta", label: "CTA 설정", icon: MousePointerClick },
  { id: "banner", label: "배너 관리", icon: Megaphone },
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("hero");

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">사이트 설정</h1>
        <p className="text-gray-500 mt-1">메인 페이지 히어로, 실적, CTA, 배너를 관리합니다.</p>
      </div>

      {/* 탭 */}
      <div className="flex gap-2 mb-6">
        {SETTINGS_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
              activeTab === tab.id
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            )}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* 히어로 */}
      {activeTab === "hero" && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">슬라이드 관리</h2>
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-50 text-primary-600 text-sm font-medium hover:bg-primary-100 transition-colors">
              <Plus size={16} />
              슬라이드 추가
            </button>
          </div>

          <div className="space-y-4">
            {["미래를 선도하는 교육 플랫폼", "AI 시대, 당신의 성장 파트너", "제4회 스마트워크톤 참가자 모집"].map(
              (title, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-200 hover:border-primary-200 transition-colors"
                >
                  <GripVertical size={18} className="text-gray-300 cursor-grab" />
                  <div className="w-24 h-14 rounded-lg bg-gradient-to-br from-primary-100 to-primary-50 shrink-0" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 text-sm">슬라이드 {index + 1}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{title}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={index < 2} className="sr-only peer" />
                    <div className="w-9 h-5 bg-gray-200 peer-checked:bg-primary-600 rounded-full transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] peer-checked:after:translate-x-full after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                  </label>
                  <button className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              )
            )}
          </div>

          <button className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
            <Save size={16} />
            저장하기
          </button>
        </div>
      )}

      {/* 실적 수치 */}
      {activeTab === "stats" && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">숫자 실적 대시보드</h2>

          <div className="space-y-4">
            {DEMO_STATS.map((stat, index) => (
              <div key={index} className="grid grid-cols-3 gap-4 p-4 rounded-xl border border-gray-200">
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">항목명</label>
                  <input
                    type="text"
                    defaultValue={stat.label}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">수치</label>
                  <input
                    type="number"
                    defaultValue={stat.value}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 mb-1 block">단위</label>
                  <input
                    type="text"
                    defaultValue={stat.unit}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            <button className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 text-gray-600 text-sm font-medium hover:bg-gray-200 transition-colors">
              <Plus size={16} />
              항목 추가
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
              <Save size={16} />
              저장하기
            </button>
          </div>
        </div>
      )}

      {/* CTA 설정 */}
      {activeTab === "cta" && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">수강 신청 CTA 버튼 설정</h2>

          <div className="space-y-4 max-w-lg">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">버튼 텍스트</label>
              <input
                type="text"
                defaultValue="수강 신청하기"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">연결 URL</label>
              <input
                type="url"
                defaultValue="https://aish.runmoa.com/classes"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-9 h-5 bg-gray-200 peer-checked:bg-primary-600 rounded-full transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] peer-checked:after:translate-x-full after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
              </label>
              <span className="text-sm text-gray-700">모바일 플로팅 버튼 활성화</span>
            </div>
          </div>

          <button className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
            <Save size={16} />
            저장하기
          </button>
        </div>
      )}

      {/* 배너 관리 */}
      {activeTab === "banner" && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-6">워크톤 D-Day 배너 설정</h2>

          <div className="space-y-4 max-w-lg">
            <div className="flex items-center gap-3">
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-9 h-5 bg-gray-200 peer-checked:bg-primary-600 rounded-full transition-colors after:content-[''] after:absolute after:top-0.5 after:left-[2px] peer-checked:after:translate-x-full after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
              </label>
              <span className="text-sm text-gray-700">배너 노출</span>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">배너 제목</label>
              <input
                type="text"
                defaultValue="제4회 스마트워크톤"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">D-Day 기준 날짜</label>
              <input
                type="date"
                defaultValue="2026-07-07"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">연결 URL</label>
              <input
                type="url"
                defaultValue="/workathon"
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
              />
            </div>
          </div>

          <button className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
            <Save size={16} />
            저장하기
          </button>
        </div>
      )}
    </div>
  );
}
