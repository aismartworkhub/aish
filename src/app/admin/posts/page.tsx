"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2, Pin, Eye, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

type BoardType = "NOTICE" | "RESOURCE";

const DEMO_POSTS = [
  { id: 1, title: "[모집] AI 기초 정규과정 11기 수강생 모집 안내", boardType: "NOTICE" as BoardType, isPinned: true, views: 234, date: "2026.03.15", author: "관리자" },
  { id: 2, title: "[안내] 2026년 상반기 교육 일정 안내", boardType: "NOTICE" as BoardType, isPinned: true, views: 189, date: "2026.03.10", author: "관리자" },
  { id: 3, title: "AI 기초 11기 - 1주차 강의자료", boardType: "RESOURCE" as BoardType, isPinned: false, views: 156, date: "2026.03.15", author: "김상용" },
  { id: 4, title: "[소식] 제3회 스마트워크톤 결과 발표", boardType: "NOTICE" as BoardType, isPinned: false, views: 145, date: "2026.02.28", author: "관리자" },
  { id: 5, title: "프롬프트 엔지니어링 실습 가이드", boardType: "RESOURCE" as BoardType, isPinned: false, views: 98, date: "2026.03.14", author: "김상용" },
  { id: 6, title: "데이터 분석 실습 데이터셋", boardType: "RESOURCE" as BoardType, isPinned: false, views: 76, date: "2026.03.10", author: "김학태" },
];

export default function AdminPostsPage() {
  const [boardFilter, setBoardFilter] = useState<"ALL" | BoardType>("ALL");

  const filtered = DEMO_POSTS.filter(
    (p) => boardFilter === "ALL" || p.boardType === boardFilter
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">게시판 관리</h1>
          <p className="text-gray-500 mt-1">공지사항과 자료실 게시물을 관리합니다.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
          <Plus size={18} />
          새 게시물 작성
        </button>
      </div>

      {/* 필터 */}
      <div className="flex gap-2 mb-6">
        {([
          { key: "ALL", label: "전체" },
          { key: "NOTICE", label: "공지사항" },
          { key: "RESOURCE", label: "자료실" },
        ] as const).map((tab) => (
          <button
            key={tab.key}
            onClick={() => setBoardFilter(tab.key)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              boardFilter === tab.key
                ? "bg-primary-600 text-white"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 테이블 */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/50">
              <th className="px-4 py-3 text-left">
                <input type="checkbox" className="rounded border-gray-300" />
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">구분</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">제목</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">작성자</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">작성일</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">조회</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">관리</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((post) => (
              <tr key={post.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-3">
                  <input type="checkbox" className="rounded border-gray-300" />
                </td>
                <td className="px-4 py-3">
                  <span className={cn(
                    "px-2 py-0.5 rounded-full text-xs font-medium",
                    post.boardType === "NOTICE" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                  )}>
                    {post.boardType === "NOTICE" ? "공지" : "자료"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {post.isPinned && <Pin size={12} className="text-primary-500" />}
                    <span className="text-sm font-medium text-gray-900">{post.title}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{post.author}</td>
                <td className="px-4 py-3 text-sm text-gray-500">{post.date}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-sm text-gray-500">
                    <Eye size={14} />
                    {post.views}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button className="p-1.5 rounded-lg hover:bg-primary-50 text-gray-400 hover:text-primary-600 transition-colors">
                      <Edit size={14} />
                    </button>
                    <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
