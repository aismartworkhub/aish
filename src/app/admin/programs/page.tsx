"use client";

import { useState } from "react";
import { Plus, Search, Edit, Trash2, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import StatusBadge from "@/components/ui/StatusBadge";
import { DEMO_PROGRAMS } from "@/lib/demo-data";
import { PROGRAM_CATEGORY_LABELS } from "@/lib/constants";

export default function AdminProgramsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredPrograms = DEMO_PROGRAMS.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = selectedCategory === "ALL" || p.category === selectedCategory;
    const matchStatus = selectedStatus === "ALL" || p.status === selectedStatus;
    return matchSearch && matchCategory && matchStatus;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedIds.length === filteredPrograms.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredPrograms.map((p) => p.id));
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">교육 프로그램 관리</h1>
          <p className="text-gray-500 mt-1">프로그램을 등록하고 관리합니다.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
          <Plus size={18} />
          새 프로그램 등록
        </button>
      </div>

      {/* 필터 */}
      <div className="bg-white rounded-xl border border-gray-100 p-4 mb-6 shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="프로그램 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              <option value="ALL">전체 카테고리</option>
              {Object.entries(PROGRAM_CATEGORY_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            >
              <option value="ALL">전체 상태</option>
              <option value="PRO">진행중</option>
              <option value="FREE">무료 개방</option>
              <option value="SOON">오픈 예정</option>
              <option value="GOV">정부과제</option>
              <option value="CLOSED">종료</option>
            </select>
          </div>
        </div>
      </div>

      {/* 테이블 */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="px-4 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === filteredPrograms.length && filteredPrograms.length > 0}
                    onChange={toggleAll}
                    className="rounded border-gray-300"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">제목</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">카테고리</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">상태</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">강사</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">기간</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-500 uppercase">관리</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrograms.map((program) => (
                <tr
                  key={program.id}
                  className={cn(
                    "border-b border-gray-50 hover:bg-gray-50/50 transition-colors",
                    selectedIds.includes(program.id) && "bg-primary-50/30"
                  )}
                >
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(program.id)}
                      onChange={() => toggleSelect(program.id)}
                      className="rounded border-gray-300"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <div className="font-medium text-gray-900 text-sm">{program.title}</div>
                    {program.cohort && (
                      <div className="text-xs text-gray-400 mt-0.5">{program.cohort}</div>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-gray-600">{PROGRAM_CATEGORY_LABELS[program.category]}</span>
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge status={program.status} />
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-sm text-gray-600">{program.instructors.join(", ")}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className="text-xs text-gray-500">
                      {program.startDate}
                      <br />~ {program.endDate}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-2 rounded-lg hover:bg-primary-50 text-gray-400 hover:text-primary-600 transition-colors">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedIds.length > 0 && (
          <div className="flex items-center gap-4 px-6 py-3 bg-primary-50 border-t border-primary-100">
            <span className="text-sm text-primary-700 font-medium">
              {selectedIds.length}개 선택됨
            </span>
            <button className="text-sm text-primary-600 hover:underline">상태 변경</button>
            <button className="text-sm text-red-600 hover:underline">삭제</button>
          </div>
        )}
      </div>
    </div>
  );
}
