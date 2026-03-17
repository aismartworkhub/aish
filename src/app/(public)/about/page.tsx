import type { Metadata } from "next";
import { Target, Eye, Award, Handshake } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { DEMO_HISTORY, DEMO_PARTNERS } from "@/lib/demo-data";

export const metadata: Metadata = { title: "소개" };

const PARTNER_ICONS: Record<string, string> = {
  GOVERNMENT: "bg-red-50 text-red-600",
  UNIVERSITY: "bg-blue-50 text-blue-600",
  CORPORATE: "bg-green-50 text-green-600",
  MEDIA: "bg-purple-50 text-purple-600",
};

export default function AboutPage() {
  return (
    <>
      {/* 히어로 */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 py-24 md:py-32">
        <div className="container-custom text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold">About AISH</h1>
          <p className="mt-4 text-primary-100 text-lg max-w-2xl mx-auto">
            AI Smart Hub - 미래를 선도하는 교육 플랫폼
          </p>
        </div>
      </section>

      {/* 미션 & 비전 */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary-50 mb-6">
                <Target size={28} className="text-primary-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">미션</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                AI 기술의 민주화를 통해 누구나 인공지능을 이해하고 활용할 수 있는 세상을 만듭니다.
                체계적인 교육과 실무 프로젝트를 통해 AI 인재를 양성하고,
                기술 격차를 줄이는 데 기여합니다.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-purple-50 mb-6">
                <Eye size={28} className="text-purple-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">비전</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                대한민국 최고의 AI 교육 플랫폼으로 성장하여,
                교육 → 실습 → 프로젝트 → 취업/창업으로 이어지는
                AI 인재 양성의 선순환 생태계를 구축합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 연혁 */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeading title="연혁" subtitle="AISH의 발자취" />
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 -translate-x-1/2" />
            {DEMO_HISTORY.slice()
              .reverse()
              .map((entry, index) => (
                <div
                  key={index}
                  className={`relative flex items-start gap-8 mb-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary-500 border-4 border-white -translate-x-1/2 z-10 shadow" />
                  <div className="ml-12 md:ml-0 md:w-1/2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <span className="text-sm text-primary-600 font-semibold">
                      {entry.year}년 {entry.month ? `${entry.month}월` : ""}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-gray-900">{entry.title}</h3>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* 파트너 */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            title="협력 기관 & 파트너"
            subtitle="함께 미래를 만들어가는 파트너들"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {DEMO_PARTNERS.map((partner, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 ${
                    PARTNER_ICONS[partner.category] || "bg-gray-50 text-gray-600"
                  }`}
                >
                  <Handshake size={28} />
                </div>
                <p className="text-sm font-medium text-gray-700 text-center">{partner.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
