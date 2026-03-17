import type { Metadata } from "next";
import { Linkedin, Youtube, Instagram, Github, BookOpen } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { DEMO_INSTRUCTORS } from "@/lib/demo-data";

export const metadata: Metadata = { title: "강사진" };

const SOCIAL_ICONS: Record<string, { icon: React.ElementType; color: string }> = {
  linkedin: { icon: Linkedin, color: "hover:text-blue-600" },
  youtube: { icon: Youtube, color: "hover:text-red-600" },
  instagram: { icon: Instagram, color: "hover:text-pink-600" },
  github: { icon: Github, color: "hover:text-gray-900" },
};

export default function InstructorsPage() {
  return (
    <>
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 py-24 md:py-32">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold">강사진</h1>
          <p className="mt-4 text-primary-100 text-lg max-w-2xl mx-auto">
            각 분야 최고의 전문가들이 여러분의 AI 여정을 함께합니다
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DEMO_INSTRUCTORS.map((instructor) => (
              <div
                key={instructor.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-purple-50 flex items-center justify-center">
                  <div className="w-28 h-28 rounded-full bg-white shadow-lg flex items-center justify-center">
                    <span className="text-4xl font-bold text-primary-600">
                      {instructor.name.charAt(0)}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{instructor.name}</h3>
                  <p className="text-sm text-primary-600 font-medium mt-1">
                    {instructor.title} | {instructor.organization}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {instructor.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-medium"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <p className="mt-4 text-sm text-gray-500 leading-relaxed line-clamp-3">
                    {instructor.bio}
                  </p>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <BookOpen size={14} />
                      <span className="font-medium">담당 과목:</span>
                      <span>{instructor.programs.join(", ")}</span>
                    </div>

                    <div className="flex gap-3">
                      {Object.entries(instructor.socialLinks).map(([platform, url]) => {
                        if (!url) return null;
                        const social = SOCIAL_ICONS[platform];
                        if (!social) return null;
                        const Icon = social.icon;
                        return (
                          <a
                            key={platform}
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`p-2 rounded-lg bg-gray-50 text-gray-400 transition-colors ${social.color}`}
                          >
                            <Icon size={18} />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
