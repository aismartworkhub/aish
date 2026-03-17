import type { Metadata } from "next";
import Link from "next/link";
import { BookOpen, Calendar, Clock, Users, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import StatusBadge from "@/components/ui/StatusBadge";
import { DEMO_PROGRAMS } from "@/lib/demo-data";
import { PROGRAM_CATEGORY_LABELS, CTA_URL, CTA_TEXT } from "@/lib/constants";

export const metadata: Metadata = { title: "교육 프로그램" };

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  REGULAR_FREE: "AI에 관심 있는 누구나 무료로 참여할 수 있는 정규 교육 과정입니다.",
  REGULAR_PAID: "심화 학습을 원하는 정회원을 위한 유료 프리미엄 과정입니다.",
  ONLINE_PAID: "시간과 장소의 제약 없이 온라인으로 수강하는 과정입니다.",
  OFFLINE_PAID: "현장에서 직접 실습하며 배우는 오프라인 집중 과정입니다.",
  GOVERNMENT: "정부과제와 연계하여 운영되는 특별 교육 프로그램입니다.",
};

export default function ProgramsPage() {
  const categories = [...new Set(DEMO_PROGRAMS.map((p) => p.category))];

  return (
    <>
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 py-24 md:py-32">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold">교육 프로그램</h1>
          <p className="mt-4 text-primary-100 text-lg max-w-2xl mx-auto">
            정규 무료 과정부터 정부과제 연계까지, 5종의 커리큘럼으로 AI 역량을 키워보세요
          </p>
        </div>
      </section>

      {categories.map((category) => {
        const categoryPrograms = DEMO_PROGRAMS.filter((p) => p.category === category);
        return (
          <section key={category} className="section-padding even:bg-gray-50">
            <div className="container-custom">
              <SectionHeading
                title={PROGRAM_CATEGORY_LABELS[category]}
                subtitle={CATEGORY_DESCRIPTIONS[category]}
              />
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryPrograms.map((program) => (
                  <div
                    key={program.id}
                    id={program.id}
                    className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="aspect-video bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center relative">
                      <BookOpen size={48} className="text-primary-300" />
                      <div className="absolute top-4 right-4">
                        <StatusBadge status={program.status} />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900">{program.title}</h3>
                      <p className="mt-2 text-sm text-gray-500">{program.summary}</p>

                      <div className="mt-4 space-y-2">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar size={16} />
                          <span>
                            {program.startDate} ~ {program.endDate}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Clock size={16} />
                          <span>{program.schedule}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Users size={16} />
                          <span>{program.instructors.join(", ")}</span>
                        </div>
                      </div>

                      {program.status !== "CLOSED" && (
                        <Link
                          href={CTA_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
                        >
                          {CTA_TEXT}
                          <ExternalLink size={16} />
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
