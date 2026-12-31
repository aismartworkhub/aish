"""실행: python3 lessons/src/build_16h.py → lessons/sejong-16h/index.html"""
from pathlib import Path
from lessonkit import Page, build
from sheet import CSS, script
from build_16h_a import home, c1, c2
from build_16h_b import c3, c4, ev, ap

T = "AI 서비스 시장 검증 16시간"
out = Path(__file__).resolve().parent.parent / "sejong-16h"
out.mkdir(exist_ok=True)
pages = [Page("home", "", "홈", home, nav_title="홈 · 과정 한눈에"), Page("c1", "1회", "문제 찾기", c1, accent="p", nav_title="1회 · 누구의 어떤 문제인가"),
         Page("c2", "2회", "계산과 첫 화면", c2, accent="o", nav_title="2회 · 시장 계산하고 첫 화면"), Page("c3", "3회", "만들고 점검", c3, accent="g", nav_title="3회 · 만들고 점검하기"),
         Page("c4", "4회", "고치고 설명", c4, accent="p", nav_title="4회 · 고치고 설명하기"), Page("ev", "행사", "스마트워크톤", ev, accent="o", nav_title="행사 · 투자자 스마트워크톤"),
         Page("ap", "", "부록", ap, accent="t", nav_title="부록 · 막혔을 때")]
build(out / "index.html", pages, title=T, description="고객의 문제를 찾아 AI 서비스로 만들고, 실제 사용 기록으로 시장성을 확인하는 16시간 수업 교안",
      brand=("AI", "AI 서비스 시장 검증", "16시간 수업 + 스마트워크톤"), extra_css=CSS,
      footer=T + ' · 학생용 교안<span class="src">예시로 나온 식당, 고객, 숫자는 모두 가상입니다.</span>' + script("16h"))
