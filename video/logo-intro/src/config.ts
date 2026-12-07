// ─── 여기 값만 고치면 색·글자·타이밍이 바뀝니다 ───────────────────

export const VIDEO = {
  width: 1080,
  height: 1080,
  fps: 30,
  durationInSeconds: 5,
};

export const COLORS = {
  background: '#FFF8E7', // 크림색 배경
  title: '#3B2A1A', // 로고 글자(진한 브라운)
  subtitle: '#8A6A4A', // 부제 글자(연한 브라운)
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
  titleDuration: 1, // 아래→위로 올라오는 시간
  titleRise: 120, // 몇 px 아래에서 올라올지
  subtitleStart: 2, // 부제 페이드인 시작
  subtitleDuration: 1.5, // 페이드인에 걸리는 시간(클수록 천천히)
};
