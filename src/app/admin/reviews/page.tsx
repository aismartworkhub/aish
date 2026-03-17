"use client";

import { Star, CheckCircle, XCircle, Edit } from "lucide-react";
import { cn } from "@/lib/utils";
import { DEMO_REVIEWS } from "@/lib/demo-data";

export default function AdminReviewsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">후기 관리</h1>
        <p className="text-gray-500 mt-1">수강생 후기를 승인하고 관리합니다.</p>
      </div>

      <div className="space-y-4">
        {DEMO_REVIEWS.map((review, index) => (
          <div
            key={index}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <span className="text-primary-700 font-bold text-sm">
                    {review.authorName.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{review.authorName}</p>
                  <p className="text-xs text-gray-500">{review.authorCohort} · {review.programTitle}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200"}
                    />
                  ))}
                </div>
                <span className={cn(
                  "px-2 py-0.5 rounded-full text-xs font-medium",
                  "bg-green-100 text-green-700"
                )}>
                  승인됨
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm text-gray-600 leading-relaxed">{review.content}</p>

            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 text-green-700 text-xs font-medium hover:bg-green-100 transition-colors">
                <CheckCircle size={14} />
                승인
              </button>
              <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-medium hover:bg-red-100 transition-colors">
                <XCircle size={14} />
                거부
              </button>
              <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-yellow-50 text-yellow-700 text-xs font-medium hover:bg-yellow-100 transition-colors">
                <Star size={14} />
                홈 추천
              </button>
              <button className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
                <Edit size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
