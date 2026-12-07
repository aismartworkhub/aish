// ─── 여기 값만 고치면 색·글자·타이밍이 바뀝니다 ───────────────────

export const VIDEO = {
  width: 1080,
  height: 1080,
  fps: 30,
  durationInSeconds: 5, // 5초 = 150프레임
};

export const COLORS = {
  background: '#3B4A7A', // 연한 남색 배경
  text: '#FFF8E7', // 글자(크림색)
};

// 차례대로 보여 줄 문구. from = 그 문구로 바뀌기 시작하는 프레임(30프레임 = 1초)
// 다음 문구의 from 까지 화면에 남아 있고, 마지막 문구는 영상 끝까지 남습니다.
// slide: true 로 두면 그 문구는 페이드 대신 왼쪽에서 미끄러져 들어와 통통 튀며 자리 잡습니다(LOGO_SLIDE 값 사용).
export const SCENES: {text: string; from: number; slide?: boolean}[] = [
  {text: '오늘', from: 0},
  {text: '기분', from: 30},
  {text: '달빛 베이커리', from: 60, slide: true}, // 로고
];

export const TEXT = {
  size: 120, // 글자 크기(px)
  weight: 700, // 글자 굵기(400 보통, 700 굵게)
};

export const TRANSITION = {
  seconds: 0.3, // 문구가 바뀔 때 걸리는 시간(초)
  zoom: 0.06, // 바뀔 때 살짝 커지며 들어오는 정도(0이면 크기 변화 없이 페이드만)
};

// 로고 등장 움직임(v3와 같은 값)
export const LOGO_SLIDE = {
  seconds: 1, // 미끄러져 들어와 자리 잡기까지 걸리는 시간(초)
  distance: 700, // 몇 px 왼쪽에서 출발할지
  bounce: 10, // 튀는 정도: 작을수록 더 통통 튐(8은 크게, 12~14는 아주 살짝, 200은 튀지 않음)
  fadeSeconds: 0.3, // 투명→선명해지는 시간(초)
};

// 로고 아래 부제. 빈 글자('')로 두면 나오지 않습니다.
export const SUBTITLE = {
  text: '',
  from: 75, // 나타나기 시작하는 프레임
  seconds: 1, // 페이드인에 걸리는 시간(초)
  size: 52,
  gap: 36, // 로고와의 간격(px)
};
