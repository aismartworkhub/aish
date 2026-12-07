// ─── 홍보영상: 여기 값만 고치면 문구·가격·순서·시간·색이 바뀝니다 ───────

export const PROMO_VIDEO = {
  width: 1080,
  height: 1920, // 세로(릴스·쇼츠)
  fps: 30,
};

export const PROMO_COLORS = {
  background: '#3B4A7A', // 연한 남색
  text: '#FFF8E7', // 크림색
  captionBox: 'rgba(15, 18, 32, 0.78)', // 자막 뒤 어두운 박스(블러 없음)
  captionText: '#FFFFFF',
  priceText: '#FFD98A', // 가격 글자(노란빛)
};

export const BRAND = '달빛 베이커리';

// 1) 첫 장면: 브랜드 이름
export const INTRO = {seconds: 3};

// 2) 제품 장면들 — 이 배열 순서대로 나옵니다. 순서를 바꾸려면 줄 순서만 바꾸면 됩니다.
//    image: public/ 폴더 기준 사진 경로
//    caption: 아래쪽 자막 / price: 가격('' 이면 안 나옴, 예: '4,500원')
//    seconds: 장면 길이(초)
//    box: 사진 틀 크기(px) / focus: 사진 중 틀 가운데에 올 지점('가로% 세로%')
//    captionAt: 자막 위치 'bottom'(아래) 또는 'top'(위)
export const PRODUCTS = [
  {
    image: 'promo/milk-bread.jpg',
    caption: '결 따라 찢어지는 우유식빵',
    price: '',
    seconds: 6,
    box: {width: 940, height: 1000},
    focus: '40% 50%',
    captionAt: 'bottom',
  },
  {
    image: 'promo/croissant.jpg',
    caption: '버터 72겹 크루아상',
    price: '',
    seconds: 6,
    box: {width: 980, height: 1260}, // 900x1160에서 약 9% 키움
    focus: '50% 55%',
    captionAt: 'top',
  },
];

// 3) 마지막 장면: 안내 문구 + 브랜드 이름
export const OUTRO = {
  info: '매일 아침 7시 오픈 · 상도동',
  seconds: 5,
};

// 배경음악: public/ 기준 파일 경로. 다른 곡으로 바꾸려면 파일을 넣고 경로만 바꾸면 됩니다('' 이면 음악 없음).
// 지금 곡은 scripts/make_bgm.py 로 직접 만든 곡(80 BPM, 한 마디 3초 = 장면 전환과 맞춤)입니다.
export const BGM = {
  file: 'promo/bgm.wav',
  volume: 0.8, // 0~1
  fadeOutSeconds: 1, // 영상 끝에서 소리가 줄어드는 시간
};

export const PROMO_MOTION = {
  transitionSeconds: 0.4, // 장면이 바뀌는 데 걸리는 시간(앞 절반 사라짐, 뒤 절반 나타남)
  photoZoom: 0.12, // 장면 동안 사진이 확대되는 정도(0.12 = 12%)
  photoRadius: 48, // 사진 모서리 둥글기(px)
  captionDelay: 0.4, // 장면 시작 후 자막이 올라오기까지(초)
  brandSize: 140,
  captionSize: 68,
  priceSize: 56,
  infoSize: 56,
};
