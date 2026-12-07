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
export const SCENES = [
  {text: '오늘', from: 0},
  {text: '기분', from: 30},
  {text: '달빛 베이커리', from: 60}, // 로고
];

export const TEXT = {
  size: 120, // 글자 크기(px)
  weight: 700, // 글자 굵기(400 보통, 700 굵게)
};

export const TRANSITION = {
  seconds: 0.3, // 문구가 바뀔 때 걸리는 시간(초)
  zoom: 0.06, // 바뀔 때 살짝 커지며 들어오는 정도(0이면 크기 변화 없이 페이드만)
};

// 로고 아래 부제. 빈 글자('')로 두면 나오지 않습니다.
export const SUBTITLE = {
  text: '',
  from: 75, // 나타나기 시작하는 프레임
  seconds: 1, // 페이드인에 걸리는 시간(초)
  size: 52,
  gap: 36, // 로고와의 간격(px)
};
