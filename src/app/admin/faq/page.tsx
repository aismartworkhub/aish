"use client";

import { Plus, Edit, Trash2, GripVertical, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { DEMO_FAQ } from "@/lib/demo-data";

const FAQ_CATEGORY_LABELS: Record<string, string> = {
  GENERAL: "일반",
  ENROLLMENT: "수강",
  WORKATHON: "워크톤",
  CERTIFICATE: "수료증",
  TECHNICAL: "기술",
};

export default function AdminFaqPage() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">FAQ 관리</h1>
          <p className="text-gray-500 mt-1">자주 묻는 질문을 관리합니다. 드래그로 순서를 변경할 수 있습니다.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
          <Plus size={18} />
          FAQ 추가
        </button>
      </div>

      <div className="space-y-3">
        {DEMO_FAQ.map((faq, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
          >
            <div className="flex items-center gap-3 p-4">
              <GripVertical size={18} className="text-gray-300 cursor-grab shrink-0" />
              <span className={cn(
                "px-2 py-0.5 rounded-full text-xs font-medium shrink-0",
                "bg-gray-100 text-gray-600"
              )}>
                {FAQ_CATEGORY_LABELS[faq.category] || faq.category}
              </span>
              <button
                onClick={() => setExpandedId(expandedId === index ? null : index)}
                className="flex-1 text-left text-sm font-medium text-gray-900 hover:text-primary-600 transition-colors"
              >
                {faq.question}
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <button className="p-1.5 rounded-lg hover:bg-primary-50 text-gray-400 hover:text-primary-600 transition-colors">
                  <Edit size={14} />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                  <Trash2 size={14} />
                </button>
                <button
                  onClick={() => setExpandedId(expandedId === index ? null : index)}
                  className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                >
                  {expandedId === index ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              </div>
            </div>
            {expandedId === index && (
              <div className="px-12 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
