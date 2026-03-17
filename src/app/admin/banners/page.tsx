"use client";

import { useState } from "react";
import {
  Plus, Edit, Trash2, GripVertical, Eye, EyeOff,
  ArrowRight, ExternalLink, X, Save, Calendar,
  Info, Sparkles, AlertTriangle, CalendarCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_QUICK_BANNERS } from "@/lib/demo-data";
import {
  TARGET_PAGE_OPTIONS,
  BANNER_STYLE_LABELS,
  BANNER_POSITION_LABELS,
} from "@/lib/constants";

const STYLE_ICONS: Record<string, React.ElementType> = {
  INFO: Info,
  PROMOTION: Sparkles,
  WARNING: AlertTriangle,
  EVENT: CalendarCheck,
};

const STYLE_COLORS: Record<string, string> = {
  INFO: "bg-blue-100 text-blue-700 border-blue-200",
  PROMOTION: "bg-primary-100 text-primary-700 border-primary-200",
  WARNING: "bg-amber-100 text-amber-700 border-amber-200",
  EVENT: "bg-purple-100 text-purple-700 border-purple-200",
};

const STYLE_PREVIEW_BG: Record<string, string> = {
  INFO: "bg-blue-600",
  PROMOTION: "bg-gradient-to-r from-primary-600 to-primary-500",
  WARNING: "bg-amber-500",
  EVENT: "bg-gradient-to-r from-purple-600 to-indigo-600",
};

interface BannerData {
  id: string;
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  ctaOpenNewTab: boolean;
  style: "INFO" | "PROMOTION" | "WARNING" | "EVENT";
  position: "TOP" | "BOTTOM" | "MODAL";
  backgroundColor: string | null;
  textColor: string | null;
  targetPages: string[];
  isDismissible: boolean;
  isActive: boolean;
  startDate: string;
  endDate: string;
  displayOrder: number;
}

const EMPTY_BANNER: BannerData = {
  id: "",
  title: "",
  description: "",
  ctaText: "",
  ctaLink: "",
  ctaOpenNewTab: false,
  style: "INFO",
  position: "TOP",
  backgroundColor: null,
  textColor: null,
  targetPages: ["/"],
  isDismissible: true,
  isActive: true,
  startDate: "",
  endDate: "",
  displayOrder: 0,
};

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<BannerData[]>(DEMO_QUICK_BANNERS as BannerData[]);
  const [editingBanner, setEditingBanner] = useState<BannerData | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const toggleActive = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
  };

  const deleteBanner = (id: string) => {
    setBanners((prev) => prev.filter((b) => b.id !== id));
    if (editingBanner?.id === id) {
      setEditingBanner(null);
      setIsCreating(false);
    }
  };

  const startCreate = () => {
    const newId = `qb-${Date.now()}`;
    setEditingBanner({
      ...EMPTY_BANNER,
      id: newId,
      displayOrder: banners.length + 1,
    });
    setIsCreating(true);
  };

  const startEdit = (banner: BannerData) => {
    setEditingBanner({ ...banner });
    setIsCreating(false);
  };

  const cancelEdit = () => {
    setEditingBanner(null);
    setIsCreating(false);
  };

  const saveBanner = () => {
    if (!editingBanner) return;
    if (isCreating) {
      setBanners((prev) => [...prev, editingBanner]);
    } else {
      setBanners((prev) =>
        prev.map((b) => (b.id === editingBanner.id ? editingBanner : b))
      );
    }
    setEditingBanner(null);
    setIsCreating(false);
  };

  const toggleTargetPage = (page: string) => {
    if (!editingBanner) return;
    const current = editingBanner.targetPages;
    const updated = current.includes(page)
      ? current.filter((p) => p !== page)
      : [...current, page];
    setEditingBanner({ ...editingBanner, targetPages: updated });
  };

  const selectAllPages = () => {
    if (!editingBanner) return;
    setEditingBanner({
      ...editingBanner,
      targetPages: TARGET_PAGE_OPTIONS.map((p) => p.value),
    });
  };

  const deselectAllPages = () => {
    if (!editingBanner) return;
    setEditingBanner({ ...editingBanner, targetPages: [] });
  };

  const activeBannerCount = banners.filter((b) => b.isActive).length;
  const inactiveBannerCount = banners.filter((b) => !b.isActive).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">퀵배너 관리</h1>
          <p className="text-gray-500 mt-1">
            페이지별로 노출되는 배너를 등록하고 관리합니다.
          </p>
        </div>
        <button
          onClick={startCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
        >
          <Plus size={18} />
          새 배너 등록
        </button>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
          <p className="text-xs text-gray-500">전체 배너</p>
          <p className="text-2xl font-bold text-gray-900">{banners.length}개</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
          <p className="text-xs text-gray-500">활성</p>
          <p className="text-2xl font-bold text-green-600">{activeBannerCount}개</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm">
          <p className="text-xs text-gray-500">비활성</p>
          <p className="text-2xl font-bold text-gray-400">{inactiveBannerCount}개</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* 배너 목록 */}
        <div className="lg:col-span-2 space-y-3">
          {banners.length === 0 && (
            <div className="bg-white rounded-xl border border-gray-100 p-12 text-center shadow-sm">
              <p className="text-gray-400">등록된 배너가 없습니다.</p>
            </div>
          )}

          {banners.map((banner) => {
            const StyleIcon = STYLE_ICONS[banner.style] || Info;
            const isSelected = editingBanner?.id === banner.id;

            return (
              <div
                key={banner.id}
                className={cn(
                  "bg-white rounded-xl border shadow-sm transition-all cursor-pointer",
                  isSelected
                    ? "border-primary-300 ring-2 ring-primary-100"
                    : "border-gray-100 hover:border-gray-200"
                )}
                onClick={() => startEdit(banner)}
              >
                {/* 미니 프리뷰 */}
                <div
                  className={cn(
                    "h-2 rounded-t-xl",
                    banner.isActive
                      ? STYLE_PREVIEW_BG[banner.style] || "bg-gray-400"
                      : "bg-gray-200"
                  )}
                  style={
                    banner.backgroundColor && banner.isActive
                      ? { background: banner.backgroundColor }
                      : undefined
                  }
                />

                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <GripVertical
                      size={16}
                      className="text-gray-300 mt-0.5 shrink-0 cursor-grab"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border",
                            STYLE_COLORS[banner.style]
                          )}
                        >
                          <StyleIcon size={10} />
                          {BANNER_STYLE_LABELS[banner.style]}
                        </span>
                        <span className="text-xs text-gray-400">
                          {BANNER_POSITION_LABELS[banner.position]}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "text-sm font-semibold truncate",
                          banner.isActive ? "text-gray-900" : "text-gray-400"
                        )}
                      >
                        {banner.title || "(제목 없음)"}
                      </h3>

                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs text-gray-400">
                          {banner.targetPages.length}개 페이지
                        </span>
                        {banner.startDate && (
                          <span className="text-xs text-gray-400">
                            {banner.startDate} ~ {banner.endDate || "무기한"}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleActive(banner.id);
                        }}
                        className={cn(
                          "p-1.5 rounded-lg transition-colors",
                          banner.isActive
                            ? "text-green-600 hover:bg-green-50"
                            : "text-gray-300 hover:bg-gray-50"
                        )}
                        title={banner.isActive ? "비활성화" : "활성화"}
                      >
                        {banner.isActive ? <Eye size={16} /> : <EyeOff size={16} />}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteBanner(banner.id);
                        }}
                        className="p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 편집 패널 */}
        <div className="lg:col-span-3">
          {editingBanner ? (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between p-6 border-b border-gray-100">
                <h2 className="text-lg font-bold text-gray-900">
                  {isCreating ? "새 배너 등록" : "배너 수정"}
                </h2>
                <button
                  onClick={cancelEdit}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* 기본 정보 */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">
                    기본 정보
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        배너 제목 *
                      </label>
                      <input
                        type="text"
                        value={editingBanner.title}
                        onChange={(e) =>
                          setEditingBanner({
                            ...editingBanner,
                            title: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                        placeholder="배너에 표시될 제목"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        설명
                      </label>
                      <input
                        type="text"
                        value={editingBanner.description}
                        onChange={(e) =>
                          setEditingBanner({
                            ...editingBanner,
                            description: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                        placeholder="배너에 표시될 부가 설명"
                      />
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">
                    CTA (행동 유도 버튼)
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        버튼 텍스트
                      </label>
                      <input
                        type="text"
                        value={editingBanner.ctaText}
                        onChange={(e) =>
                          setEditingBanner({
                            ...editingBanner,
                            ctaText: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                        placeholder="비워두면 CTA 미표시"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        링크 URL
                      </label>
                      <input
                        type="text"
                        value={editingBanner.ctaLink}
                        onChange={(e) =>
                          setEditingBanner({
                            ...editingBanner,
                            ctaLink: e.target.value,
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
                        placeholder="/programs 또는 https://..."
                      />
                    </div>
                  </div>
                  <label className="flex items-center gap-2 mt-2">
                    <input
                      type="checkbox"
                      checked={editingBanner.ctaOpenNewTab}
                      onChange={(e) =>
                        setEditingBanner({
                          ...editingBanner,
                          ctaOpenNewTab: e.target.checked,
                        })
                      }
                      className="rounded border-gray-300"
                    />
                    <span className="text-xs text-gray-600">
                      새 탭에서 열기
                    </span>
                  </label>
                </div>

                {/* 스타일/위치 */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">
                    스타일 및 위치
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        스타일
                      </label>
                      <select
                        value={editingBanner.style}
                        onChange={(e) =>
                          setEditingBanner({
                            ...editingBanner,
                            style: e.target.value as BannerData["style"],
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                      >
                        {Object.entries(BANNER_STYLE_LABELS).map(
                          ([key, label]) => (
                            <option key={key} value={key}>
                              {label}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        위치
                      </label>
                      <select
                        value={editingBanner.position}
                        onChange={(e) =>
                          setEditingBanner({
                            ...editingBanner,
                            position: e.target.value as BannerData["position"],
                          })
                        }
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                      >
                        {Object.entries(BANNER_POSITION_LABELS).map(
                          ([key, label]) => (
                            <option key={key} value={key}>
                              {label}
                            </option>
                          )
                        )}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        배경색 (커스텀, 선택)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={editingBanner.backgroundColor || "#3b82f6"}
                          onChange={(e) =>
                            setEditingBanner({
                              ...editingBanner,
                              backgroundColor: e.target.value,
                            })
                          }
                          className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={editingBanner.backgroundColor || ""}
                          onChange={(e) =>
                            setEditingBanner({
                              ...editingBanner,
                              backgroundColor: e.target.value || null,
                            })
                          }
                          className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                          placeholder="비우면 기본 스타일 적용"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        글자색 (커스텀, 선택)
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="color"
                          value={editingBanner.textColor || "#ffffff"}
                          onChange={(e) =>
                            setEditingBanner({
                              ...editingBanner,
                              textColor: e.target.value,
                            })
                          }
                          className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer"
                        />
                        <input
                          type="text"
                          value={editingBanner.textColor || ""}
                          onChange={(e) =>
                            setEditingBanner({
                              ...editingBanner,
                              textColor: e.target.value || null,
                            })
                          }
                          className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                          placeholder="비우면 기본 스타일 적용"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 대상 페이지 */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-gray-700">
                      노출 대상 페이지
                    </h3>
                    <div className="flex gap-2">
                      <button
                        onClick={selectAllPages}
                        className="text-xs text-primary-600 hover:underline"
                      >
                        전체 선택
                      </button>
                      <span className="text-xs text-gray-300">|</span>
                      <button
                        onClick={deselectAllPages}
                        className="text-xs text-gray-400 hover:underline"
                      >
                        전체 해제
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {TARGET_PAGE_OPTIONS.map((page) => (
                      <label
                        key={page.value}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2.5 rounded-lg border transition-colors cursor-pointer",
                          editingBanner.targetPages.includes(page.value)
                            ? "border-primary-300 bg-primary-50"
                            : "border-gray-200 hover:border-gray-300"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={editingBanner.targetPages.includes(
                            page.value
                          )}
                          onChange={() => toggleTargetPage(page.value)}
                          className="rounded border-gray-300 text-primary-600"
                        />
                        <span className="text-sm text-gray-700">
                          {page.label}
                        </span>
                        <span className="text-xs text-gray-400 ml-auto">
                          {page.value}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* 노출 기간 */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">
                    노출 기간
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        시작일
                      </label>
                      <div className="relative">
                        <Calendar
                          size={14}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="date"
                          value={editingBanner.startDate || ""}
                          onChange={(e) =>
                            setEditingBanner({
                              ...editingBanner,
                              startDate: e.target.value || "",
                            })
                          }
                          className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-gray-500 mb-1 block">
                        종료일
                      </label>
                      <div className="relative">
                        <Calendar
                          size={14}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                          type="date"
                          value={editingBanner.endDate || ""}
                          onChange={(e) =>
                            setEditingBanner({
                              ...editingBanner,
                              endDate: e.target.value || "",
                            })
                          }
                          className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">
                    비워두면 기간 제한 없이 노출됩니다.
                  </p>
                </div>

                {/* 옵션 */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">
                    옵션
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingBanner.isDismissible}
                        onChange={(e) =>
                          setEditingBanner({
                            ...editingBanner,
                            isDismissible: e.target.checked,
                          })
                        }
                        className="rounded border-gray-300 text-primary-600"
                      />
                      <span className="text-sm text-gray-700">
                        사용자가 닫기 가능 (닫은 후 24시간 뒤 다시 노출)
                      </span>
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={editingBanner.isActive}
                        onChange={(e) =>
                          setEditingBanner({
                            ...editingBanner,
                            isActive: e.target.checked,
                          })
                        }
                        className="rounded border-gray-300 text-primary-600"
                      />
                      <span className="text-sm text-gray-700">활성화</span>
                    </label>
                  </div>
                </div>

                {/* 미리보기 */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">
                    미리보기
                  </h3>
                  <div className="rounded-xl overflow-hidden border border-gray-200">
                    <div
                      className={cn(
                        "text-white",
                        !editingBanner.backgroundColor &&
                          (STYLE_PREVIEW_BG[editingBanner.style] ||
                            "bg-gray-500")
                      )}
                      style={
                        editingBanner.backgroundColor
                          ? { backgroundColor: editingBanner.backgroundColor }
                          : undefined
                      }
                    >
                      <div
                        className="flex items-center justify-center gap-3 py-3 px-6 text-sm"
                        style={
                          editingBanner.textColor
                            ? { color: editingBanner.textColor }
                            : undefined
                        }
                      >
                        {(() => {
                          const PreviewIcon =
                            STYLE_ICONS[editingBanner.style] || Info;
                          return (
                            <PreviewIcon
                              size={16}
                              className="shrink-0 opacity-80"
                            />
                          );
                        })()}
                        <span className="font-semibold">
                          {editingBanner.title || "배너 제목"}
                        </span>
                        <span className="opacity-80 hidden sm:inline">
                          {editingBanner.description || "설명 텍스트"}
                        </span>
                        {editingBanner.ctaText && (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold">
                            {editingBanner.ctaText}
                            <ArrowRight size={12} />
                          </span>
                        )}
                        {editingBanner.isDismissible && (
                          <X size={14} className="opacity-50" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 저장/취소 */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={saveBanner}
                    disabled={!editingBanner.title}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save size={16} />
                    {isCreating ? "등록하기" : "저장하기"}
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    취소
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-12 text-center">
              <Sparkles size={48} className="text-gray-200 mx-auto mb-4" />
              <p className="text-gray-400 mb-2">
                배너를 선택하여 편집하거나
              </p>
              <button
                onClick={startCreate}
                className="text-primary-600 font-medium hover:underline text-sm"
              >
                새 배너를 등록하세요
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
