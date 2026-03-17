"use client";

import { useState } from "react";
import { Search, Mail, MailOpen, Clock, CheckCircle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { INQUIRY_STATUS_LABELS } from "@/lib/constants";

const DEMO_INQUIRIES = [
  { id: 1, name: "김○○", email: "kim@test.com", subject: "11기 수강 관련 문의", category: "ENROLLMENT", status: "NEW", date: "2026.03.17", content: "11기 과정 수강 신청 방법이 궁금합니다." },
  { id: 2, name: "이○○", email: "lee@test.com", subject: "기업 교육 협력 제안", category: "PARTNERSHIP", status: "IN_PROGRESS", date: "2026.03.16", content: "기업 단체 교육 문의드립니다." },
  { id: 3, name: "박○○", email: "park@test.com", subject: "수료증 재발급 요청", category: "GENERAL", status: "RESOLVED", date: "2026.03.15", content: "10기 수료증 재발급을 요청합니다." },
  { id: 4, name: "최○○", email: "choi@test.com", subject: "워크톤 참가 문의", category: "GENERAL", status: "NEW", date: "2026.03.14", content: "4회 워크톤 관련 문의입니다." },
  { id: 5, name: "정○○", email: "jung@test.com", subject: "오프라인 과정 장소 문의", category: "ENROLLMENT", status: "CLOSED", date: "2026.03.13", content: "오프라인 수업은 어디에서 진행되나요?" },
];

const STATUS_ICONS: Record<string, React.ElementType> = {
  NEW: Mail,
  IN_PROGRESS: Clock,
  RESOLVED: CheckCircle,
  CLOSED: XCircle,
};

const STATUS_COLORS: Record<string, string> = {
  NEW: "bg-red-100 text-red-700",
  IN_PROGRESS: "bg-yellow-100 text-yellow-700",
  RESOLVED: "bg-green-100 text-green-700",
  CLOSED: "bg-gray-100 text-gray-700",
};

export default function AdminInquiriesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedInquiry, setSelectedInquiry] = useState<number | null>(null);

  const filtered = DEMO_INQUIRIES.filter((i) => {
    const matchSearch = i.subject.includes(searchQuery) || i.name.includes(searchQuery);
    const matchStatus = statusFilter === "ALL" || i.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const selected = DEMO_INQUIRIES.find((i) => i.id === selectedInquiry);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">문의 관리</h1>
        <p className="text-gray-500 mt-1">접수된 문의를 확인하고 처리합니다.</p>
      </div>

      {/* 상태 카운트 */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {(["NEW", "IN_PROGRESS", "RESOLVED", "CLOSED"] as const).map((status) => {
          const Icon = STATUS_ICONS[status];
          const count = DEMO_INQUIRIES.filter((i) => i.status === status).length;
          return (
            <button
              key={status}
              onClick={() => setStatusFilter(statusFilter === status ? "ALL" : status)}
              className={cn(
                "flex items-center gap-3 p-4 rounded-xl border transition-all",
                statusFilter === status
                  ? "border-primary-300 bg-primary-50 shadow-sm"
                  : "border-gray-100 bg-white hover:border-gray-200"
              )}
            >
              <Icon size={20} className={STATUS_COLORS[status].split(" ")[1]} />
              <div className="text-left">
                <p className="text-xs text-gray-500">{INQUIRY_STATUS_LABELS[status]}</p>
                <p className="text-lg font-bold text-gray-900">{count}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* 목록 */}
        <div className="lg:col-span-2">
          <div className="relative mb-4">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            {filtered.map((inquiry) => (
              <button
                key={inquiry.id}
                onClick={() => setSelectedInquiry(inquiry.id)}
                className={cn(
                  "w-full text-left p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors",
                  selectedInquiry === inquiry.id && "bg-primary-50 border-l-2 border-l-primary-500"
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-semibold text-gray-900 truncate">{inquiry.subject}</span>
                  <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium shrink-0 ml-2", STATUS_COLORS[inquiry.status])}>
                    {INQUIRY_STATUS_LABELS[inquiry.status]}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>{inquiry.name}</span>
                  <span>&middot;</span>
                  <span>{inquiry.date}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 상세 */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900">{selected.subject}</h2>
                <select
                  defaultValue={selected.status}
                  className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none"
                >
                  <option value="NEW">신규</option>
                  <option value="IN_PROGRESS">처리중</option>
                  <option value="RESOLVED">해결</option>
                  <option value="CLOSED">종료</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-100">
                <div>
                  <span className="text-xs text-gray-400">이름</span>
                  <p className="text-sm font-medium text-gray-900">{selected.name}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400">이메일</span>
                  <p className="text-sm font-medium text-gray-900">{selected.email}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400">카테고리</span>
                  <p className="text-sm font-medium text-gray-900">{selected.category}</p>
                </div>
                <div>
                  <span className="text-xs text-gray-400">접수일</span>
                  <p className="text-sm font-medium text-gray-900">{selected.date}</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-xs text-gray-400">문의 내용</span>
                <p className="mt-2 text-sm text-gray-700 leading-relaxed bg-gray-50 rounded-lg p-4">
                  {selected.content}
                </p>
              </div>

              <div>
                <span className="text-xs text-gray-400">관리자 메모</span>
                <textarea
                  rows={3}
                  placeholder="내부 메모를 입력하세요..."
                  className="mt-2 w-full px-4 py-3 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 resize-none"
                />
              </div>

              <button className="mt-4 px-5 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
                저장
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
              <MailOpen size={48} className="text-gray-200 mx-auto mb-4" />
              <p className="text-gray-400">문의를 선택해주세요</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
