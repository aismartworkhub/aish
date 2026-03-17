"use client";

import { Plus, Edit, Trash2, Linkedin, Youtube, Instagram, Github } from "lucide-react";
import { DEMO_INSTRUCTORS } from "@/lib/demo-data";

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  linkedin: Linkedin,
  youtube: Youtube,
  instagram: Instagram,
  github: Github,
};

export default function AdminInstructorsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">강사 관리</h1>
          <p className="text-gray-500 mt-1">강사 프로필과 담당 과목을 관리합니다.</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">
          <Plus size={18} />
          새 강사 등록
        </button>
      </div>

      <div className="space-y-4">
        {DEMO_INSTRUCTORS.map((instructor) => (
          <div
            key={instructor.id}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary-100 to-purple-50 flex items-center justify-center shrink-0">
                <span className="text-2xl font-bold text-primary-600">
                  {instructor.name.charAt(0)}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{instructor.name}</h3>
                    <p className="text-sm text-primary-600 font-medium">
                      {instructor.title} | {instructor.organization}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-2 rounded-lg hover:bg-primary-50 text-gray-400 hover:text-primary-600 transition-colors">
                      <Edit size={18} />
                    </button>
                    <button className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {instructor.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-gray-500 mt-3 line-clamp-2">{instructor.bio}</p>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500">
                    <span className="font-medium text-gray-700">담당 과목: </span>
                    {instructor.programs.join(", ")}
                  </div>
                  <div className="flex gap-2">
                    {Object.entries(instructor.socialLinks).map(([platform, url]) => {
                      if (!url) return null;
                      const Icon = SOCIAL_ICONS[platform];
                      if (!Icon) return null;
                      return (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-gray-50 text-gray-400 hover:text-gray-700 transition-colors"
                        >
                          <Icon size={16} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
