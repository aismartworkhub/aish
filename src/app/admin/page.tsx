import {
  Users, BookOpen, MessageSquare, Trophy,
  TrendingUp, Eye, FileText, AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { calculateDDay } from "@/lib/utils";
import { DEMO_WORKATHON } from "@/lib/demo-data";

const OVERVIEW_CARDS = [
  { label: "누적 수강생", value: "1,500명", change: "+23", icon: Users, color: "bg-blue-500" },
  { label: "진행 기수", value: "11기", change: "", icon: BookOpen, color: "bg-green-500" },
  { label: "신규 문의", value: "3건", change: "미답변", icon: MessageSquare, color: "bg-orange-500" },
  {
    label: "워크톤 D-Day",
    value: `D-${calculateDDay(new Date(DEMO_WORKATHON.eventDate))}`,
    change: "2026.7.7",
    icon: Trophy,
    color: "bg-purple-500",
  },
];

const RECENT_INQUIRIES = [
  { subject: "수강 관련 문의", author: "김○○", time: "3시간 전", status: "NEW" },
  { subject: "협력 제안", author: "이○○", time: "1일 전", status: "IN_PROGRESS" },
  { subject: "일반 문의", author: "박○○", time: "2일 전", status: "RESOLVED" },
];

const RECENT_CONTENT = [
  { type: "공지", title: "11기 모집 안내", date: "2026.03.15" },
  { type: "영상", title: "AI 기초 1주차", date: "2026.03.14" },
  { type: "자료", title: "PPT 자료 업로드", date: "2026.03.13" },
];

const PROGRAM_STATS = [
  { label: "진행중 (PRO)", count: 3, color: "bg-green-500", width: "60%" },
  { label: "무료 (FREE)", count: 1, color: "bg-blue-500", width: "20%" },
  { label: "예정 (SOON)", count: 2, color: "bg-yellow-500", width: "40%" },
  { label: "정부과제 (GOV)", count: 1, color: "bg-purple-500", width: "20%" },
  { label: "종료 (CLOSED)", count: 5, color: "bg-gray-400", width: "100%" },
];

const STATUS_STYLES: Record<string, string> = {
  NEW: "bg-red-100 text-red-700",
  IN_PROGRESS: "bg-yellow-100 text-yellow-700",
  RESOLVED: "bg-green-100 text-green-700",
};

const STATUS_LABELS: Record<string, string> = {
  NEW: "미답변",
  IN_PROGRESS: "처리중",
  RESOLVED: "해결",
};

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">대시보드</h1>
        <p className="text-gray-500 mt-1">AISH 관리자 패널에 오신 것을 환영합니다.</p>
      </div>

      {/* 개요 카드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {OVERVIEW_CARDS.map((card) => (
          <div
            key={card.label}
            className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">{card.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                {card.change && (
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    {card.change.startsWith("+") ? (
                      <TrendingUp size={12} className="text-green-500" />
                    ) : card.change === "미답변" ? (
                      <AlertCircle size={12} className="text-orange-500" />
                    ) : null}
                    {card.change}
                  </p>
                )}
              </div>
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", card.color)}>
                <card.icon size={22} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* 최근 문의 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">최근 문의</h2>
            <a href="/admin/inquiries" className="text-sm text-primary-600 hover:underline">전체 보기</a>
          </div>
          <div className="p-6 space-y-4">
            {RECENT_INQUIRIES.map((inquiry, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-primary-500" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {inquiry.subject} - {inquiry.author}
                  </p>
                  <p className="text-xs text-gray-400">{inquiry.time}</p>
                </div>
                <span
                  className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    STATUS_STYLES[inquiry.status]
                  )}
                >
                  {STATUS_LABELS[inquiry.status]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 최근 등록 콘텐츠 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">최근 등록 콘텐츠</h2>
          </div>
          <div className="p-6 space-y-4">
            {RECENT_CONTENT.map((content, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center">
                  <FileText size={18} className="text-gray-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    <span className="text-primary-600">[{content.type}]</span> {content.title}
                  </p>
                  <p className="text-xs text-gray-400">{content.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 프로그램 현황 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="font-bold text-gray-900">프로그램 현황</h2>
            <a href="/admin/programs" className="text-sm text-primary-600 hover:underline">관리하기</a>
          </div>
          <div className="p-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {PROGRAM_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-600">{stat.label}</span>
                    <span className="text-sm font-bold text-gray-900">{stat.count}개</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-gray-100">
                    <div
                      className={cn("h-full rounded-full", stat.color)}
                      style={{ width: stat.width }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
