"use client";

import { useState } from "react";
import {
  Trophy, Calendar, MapPin, Users, Download,
  Search, Edit, CheckCircle, Clock, XCircle,
  FileSpreadsheet,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_WORKATHON } from "@/lib/demo-data";
import { calculateDDay } from "@/lib/utils";

type Tab = "event" | "registrations";

const DEMO_REGISTRATIONS = [
  { id: 1, name: "김○○", email: "kim@test.com", phone: "010-1234-5678", org: "A대학", status: "CONFIRMED", date: "2026.03.15" },
  { id: 2, name: "이○○", email: "lee@test.com", phone: "010-2345-6789", org: "B기업", status: "PENDING", date: "2026.03.16" },
  { id: 3, name: "박○○", email: "park@test.com", phone: "010-3456-7890", org: "C단체", status: "CONFIRMED", date: "2026.03.14" },
  { id: 4, name: "최○○", email: "choi@test.com", phone: "010-4567-8901", org: "D대학", status: "CANCELLED", date: "2026.03.13" },
  { id: 5, name: "정○○", email: "jung@test.com", phone: "010-5678-9012", org: "E기업", status: "PENDING", date: "2026.03.17" },
  { id: 6, name: "강○○", email: "kang@test.com", phone: "010-6789-0123", org: "F스타트업", status: "CONFIRMED", date: "2026.03.12" },
];

const REG_STATUS_LABELS: Record<string, string> = {
  PENDING: "대기", CONFIRMED: "확정", CANCELLED: "취소", ATTENDED: "출석",
};
const REG_STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
  ATTENDED: "bg-blue-100 text-blue-700",
};

export default function AdminWorkathonPage() {
  const [activeTab, setActiveTab] = useState<Tab>("event");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const dDay = calculateDDay(new Date(DEMO_WORKATHON.eventDate));

  const confirmed = DEMO_REGISTRATIONS.filter((r) => r.status === "CONFIRMED").length;
  const pending = DEMO_REGISTRATIONS.filter((r) => r.status === "PENDING").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">스마트워크톤 관리</h1>
          <p className="text-gray-500 mt-1">워크톤 이벤트와 참가 신청을 관리합니다.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("event")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              activeTab === "event" ? "bg-primary-600 text-white" : "bg-white text-gray-600 border border-gray-200"
            )}
          >
            이벤트 정보
          </button>
          <button
            onClick={() => setActiveTab("registrations")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              activeTab === "registrations" ? "bg-primary-600 text-white" : "bg-white text-gray-600 border border-gray-200"
            )}
          >
            참가 신청 ({DEMO_REGISTRATIONS.length})
          </button>
        </div>
      </div>

      {activeTab === "event" && (
        <div className="space-y-6">
          {/* 요약 카드 */}
          <div className="bg-gradient-to-r from-purple-600 to-primary-600 rounded-2xl p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <Trophy size={24} className="text-yellow-300" />
              <h2 className="text-2xl font-bold">{DEMO_WORKATHON.title}</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
              <div>
                <p className="text-white/60 text-sm">D-Day</p>
                <p className="text-2xl font-bold">D-{dDay}</p>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-white/60" />
                <div>
                  <p className="text-white/60 text-sm">일시</p>
                  <p className="font-semibold">{DEMO_WORKATHON.eventDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-white/60" />
                <div>
                  <p className="text-white/60 text-sm">장소</p>
                  <p className="font-semibold">{DEMO_WORKATHON.venue}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users size={18} className="text-white/60" />
                <div>
                  <p className="text-white/60 text-sm">참가자</p>
                  <p className="font-semibold">
                    {DEMO_WORKATHON.currentParticipantCount}/{DEMO_WORKATHON.maxParticipants}명
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 일정표 편집 */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4">행사 일정표</h3>
            <div className="space-y-3">
              {DEMO_WORKATHON.schedule.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-3 rounded-lg border border-gray-200">
                  <input
                    type="text"
                    defaultValue={item.time}
                    className="w-32 px-3 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                  <input
                    type="text"
                    defaultValue={item.title}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                  <input
                    type="text"
                    defaultValue={item.speaker || ""}
                    placeholder="발표자"
                    className="w-32 px-3 py-2 rounded-lg border border-gray-200 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "registrations" && (
        <div>
          {/* 통계 */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <p className="text-xs text-gray-500">총 신청자</p>
              <p className="text-2xl font-bold text-gray-900">{DEMO_REGISTRATIONS.length}명</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <p className="text-xs text-gray-500">확정</p>
              <p className="text-2xl font-bold text-green-600">{confirmed}명</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <p className="text-xs text-gray-500">대기</p>
              <p className="text-2xl font-bold text-yellow-600">{pending}명</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
              <p className="text-xs text-gray-500">정원</p>
              <p className="text-2xl font-bold text-gray-900">{DEMO_WORKATHON.maxParticipants}명</p>
            </div>
          </div>

          {/* 내보내기 */}
          <div className="flex gap-3 mb-4">
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-50 text-green-700 text-sm font-medium hover:bg-green-100 transition-colors">
              <Download size={16} />
              CSV 내보내기
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium hover:bg-blue-100 transition-colors">
              <FileSpreadsheet size={16} />
              Google Sheets
            </button>
          </div>

          {/* 테이블 */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="px-4 py-3 text-left">
                    <input type="checkbox" className="rounded border-gray-300" />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">이름</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">이메일</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">연락처</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">소속</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">상태</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">관리</th>
                </tr>
              </thead>
              <tbody>
                {DEMO_REGISTRATIONS.map((reg) => (
                  <tr key={reg.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3">
                      <input type="checkbox" className="rounded border-gray-300" />
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{reg.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{reg.email}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{reg.phone}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{reg.org}</td>
                    <td className="px-4 py-3">
                      <span className={cn("px-2 py-0.5 rounded-full text-xs font-medium", REG_STATUS_COLORS[reg.status])}>
                        {REG_STATUS_LABELS[reg.status]}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="p-1.5 rounded-lg hover:bg-primary-50 text-gray-400 hover:text-primary-600 transition-colors">
                        <Edit size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
