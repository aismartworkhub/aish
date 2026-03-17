import Link from "next/link";
import Image from "next/image";
import { NAV_ITEMS, SITE_NAME, SITE_FULL_NAME, CTA_URL, CTA_TEXT } from "@/lib/constants";
import { ChevronRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a1e2e] text-gray-400">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* 로고 & 정보 */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block mb-5">
              <Image
                src="/images/logo-aish.png"
                alt="AISH"
                width={110}
                height={36}
                className="h-8 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-sm leading-relaxed text-gray-500">
              {SITE_FULL_NAME}
              <br />
              미래를 선도하는 AI 교육 플랫폼
            </p>
            <div className="mt-6 space-y-1.5 text-sm text-gray-500">
              <p>이메일 : contact@aish.co.kr</p>
              <p>전화 : 02-1234-5678</p>
              <p>주소 : 서울특별시 강남구 테헤란로</p>
            </div>
          </div>

          {/* 바로가기 */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-semibold mb-5 tracking-wide">
              바로가기
            </h4>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-500 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* 고객 지원 */}
          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-semibold mb-5 tracking-wide">
              고객지원
            </h4>
            <ul className="space-y-3">
              <li>
                <Link href="/community?tab=faq" className="text-sm text-gray-500 hover:text-white transition-colors">
                  자주 묻는 질문
                </Link>
              </li>
              <li>
                <Link href="/community?tab=inquiry" className="text-sm text-gray-500 hover:text-white transition-colors">
                  문의하기
                </Link>
              </li>
              <li>
                <Link href="/community?tab=notice" className="text-sm text-gray-500 hover:text-white transition-colors">
                  공지사항
                </Link>
              </li>
              <li>
                <Link href="/community?tab=resource" className="text-sm text-gray-500 hover:text-white transition-colors">
                  자료실
                </Link>
              </li>
            </ul>
          </div>

          {/* 수강 신청 패널 */}
          <div className="lg:col-span-4">
            <h4 className="text-white text-sm font-semibold mb-5 tracking-wide">
              수강 신청
            </h4>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              AI 시대를 준비하는 가장 스마트한 방법, AISH와 함께 시작하세요.
            </p>
            <Link
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors"
            >
              {CTA_TEXT}
              <ChevronRight size={16} />
            </Link>
          </div>
        </div>

        {/* 하단 바 */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            Copyright &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              개인정보처리방침
            </Link>
            <Link href="/terms" className="text-xs text-gray-600 hover:text-gray-400 transition-colors">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
