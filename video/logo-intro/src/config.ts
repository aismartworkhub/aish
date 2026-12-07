// ─── 여기 값만 고치면 색·글자·타이밍이 바뀝니다 ───────────────────

export const VIDEO = {
  width: 1080,
  height: 1080,
  fps: 30,
  durationInSeconds: 5,
};

export const COLORS = {
  background: '#3B4A7A', // 연한 남색 배경
  title: '#FFF8E7', // 로고 글자(크림색)
  subtitle: '#FFF8E7', // 부제 글자(크림색)
};

export const TEXT = {
  title: '달빛 베이커리',
  subtitle: '매일 아침 7시 오픈',
  titleSize: 120, // px
  subtitleSize: 52, // px
  gap: 36, // 두 줄 사이 간격(px)
};

// 단위: 초
export const TIMING = {
  titleStart: 0, // 로고 글자 등장 시작
  titleDuration: 1, // 왼쪽에서 미끄러져 들어와 자리 잡기까지 걸리는 시간
  titleSlide: 700, // 몇 px 왼쪽에서 출발할지
  titleBounce: 10, // 튀는 정도: 작을수록 더 통통 튐(8은 크게, 12~14는 아주 살짝, 200은 튀지 않음)
  subtitleStart: 2, // 부제 페이드인 시작
  subtitleDuration: 1.5, // 페이드인에 걸리는 시간(클수록 천천히)
};
