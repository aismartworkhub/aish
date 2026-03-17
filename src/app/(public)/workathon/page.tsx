import type { Metadata } from "next";
import Link from "next/link";
import { Trophy, MapPin, Calendar, Users, Clock, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { DEMO_WORKATHON } from "@/lib/demo-data";
import { calculateDDay } from "@/lib/utils";

export const metadata: Metadata = { title: "스마트워크톤" };

export default function WorkathonPage() {
  const dDay = calculateDDay(new Date(DEMO_WORKATHON.eventDate));

  return (
    <>
      {/* 히어로 */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-700 via-primary-700 to-cyan-600 py-24 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-80 h-80 bg-white rounded-full blur-[100px]" />
        </div>
        <div className="container-custom text-center text-white relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
            <Trophy size={16} className="text-yellow-300" />
            D-{dDay}
          </div>
          <h1 className="text-4xl md:text-6xl font-bold">{DEMO_WORKATHON.title}</h1>
          <p className="mt-4 text-white/80 text-lg max-w-2xl mx-auto">
            {DEMO_WORKATHON.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white/70 text-sm">
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              {DEMO_WORKATHON.eventDate}
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              {DEMO_WORKATHON.venue}
            </div>
            <div className="flex items-center gap-2">
              <Users size={18} />
              {DEMO_WORKATHON.currentParticipantCount}/{DEMO_WORKATHON.maxParticipants}명
            </div>
          </div>
        </div>
      </section>

      {/* 일정표 */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading title="행사 일정" subtitle="당일 프로그램 안내" />
          <div className="max-w-2xl mx-auto space-y-4">
            {DEMO_WORKATHON.schedule.map((item, index) => (
              <div
                key={index}
                className="flex gap-6 items-start p-6 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="shrink-0 text-center">
                  <Clock size={20} className="text-primary-500 mx-auto mb-1" />
                  <span className="text-sm font-mono text-gray-500">{item.time}</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{item.title}</h3>
                  {item.speaker && (
                    <p className="text-sm text-gray-500 mt-1">발표자: {item.speaker}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 참가 신청 CTA */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            참가 신청
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-xl mx-auto">
            AI로 실무 문제를 해결하는 경험, 놓치지 마세요!
            <br />
            현재 {DEMO_WORKATHON.maxParticipants - DEMO_WORKATHON.currentParticipantCount}자리 남았습니다.
          </p>

          <div className="mt-8 max-w-md mx-auto bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="w-full h-2 rounded-full bg-gray-100 mb-6">
              <div
                className="h-full rounded-full bg-gradient-to-r from-primary-500 to-cyan-500"
                style={{
                  width: `${(DEMO_WORKATHON.currentParticipantCount / DEMO_WORKATHON.maxParticipants) * 100}%`,
                }}
              />
            </div>
            <p className="text-sm text-gray-500 mb-6">
              <span className="text-2xl font-bold text-primary-600">
                {DEMO_WORKATHON.currentParticipantCount}
              </span>
              <span className="text-gray-400"> / {DEMO_WORKATHON.maxParticipants}명</span>
            </p>
            <Link
              href="/workathon/register"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors"
            >
              참가 신청하기
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
