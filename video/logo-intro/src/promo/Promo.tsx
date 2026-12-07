import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  continueRender,
  delayRender,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import '@fontsource/noto-sans-kr/400.css';
import '@fontsource/noto-sans-kr/700.css';
import {BGM, BRAND, INTRO, OUTRO, PRODUCTS, PROMO_COLORS, PROMO_MOTION} from './config';

const fontFamily = '"Noto Sans KR", sans-serif';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.inOut(Easing.cubic);

// 첫 프레임 전에 쓰이는 글자의 글꼴을 모두 받아 둡니다
const fontHandle = delayRender('Noto Sans KR 글꼴 불러오는 중');
const allText = [BRAND, OUTRO.info, ...PRODUCTS.flatMap((p) => [p.caption, p.price])].join('');
Promise.all([
  document.fonts.load(`700 100px "Noto Sans KR"`, allText),
  document.fonts.load(`400 100px "Noto Sans KR"`, allText),
]).then(() => continueRender(fontHandle));

// 장면 목록과 시작·끝 프레임 계산(설정의 순서·길이를 그대로 따름)
type Scene =
  | {kind: 'intro'; seconds: number}
  | {kind: 'product'; seconds: number; product: (typeof PRODUCTS)[number]}
  | {kind: 'outro'; seconds: number};

const SCENES: Scene[] = [
  {kind: 'intro', seconds: INTRO.seconds},
  ...PRODUCTS.map((product) => ({kind: 'product' as const, seconds: product.seconds, product})),
  {kind: 'outro', seconds: OUTRO.seconds},
];

export const promoTotalSeconds = SCENES.reduce((sum, s) => sum + s.seconds, 0);

const BrandName: React.FC<{frame: number; fps: number; size: number}> = ({frame, fps, size}) => {
  // 왼쪽에서 미끄러져 들어와 살짝 통통 튀며 자리 잡음(로고 인트로와 같은 움직임)
  const s = spring({frame, fps, durationInFrames: fps, config: {damping: 10, stiffness: 120, mass: 0.8}});
  const opacity = interpolate(frame, [0, 0.3 * fps], [0, 1], clamp);
  return (
    <div
      style={{
        fontSize: size,
        fontWeight: 700,
        color: PROMO_COLORS.text,
        letterSpacing: '-0.02em',
        opacity,
        transform: `translateX(${(s - 1) * 700}px)`,
      }}
    >
      {BRAND}
    </div>
  );
};

const ProductScene: React.FC<{frame: number; fps: number; duration: number; product: (typeof PRODUCTS)[number]}> = ({
  frame,
  fps,
  duration,
  product,
}) => {
  // 사진: 장면 내내 천천히 확대
  const zoom = interpolate(frame, [0, duration], [1, 1 + PROMO_MOTION.photoZoom], clamp);
  // 자막: 살짝 늦게 아래에서 올라오며 나타남
  const cStart = PROMO_MOTION.captionDelay * fps;
  const captionIn = interpolate(frame, [cStart, cStart + 0.5 * fps], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const top = product.captionAt === 'top';

  return (
    <AbsoluteFill>
      {/* 사진: 둥근 모서리, 가운데(자막 자리만큼 반대쪽으로 살짝 비켜서) */}
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', ...(top ? {paddingTop: 300} : {paddingBottom: 260})}}>
        <div
          style={{
            width: product.box.width,
            height: product.box.height,
            borderRadius: PROMO_MOTION.photoRadius,
            overflow: 'hidden',
            boxShadow: '0 30px 60px rgba(0,0,0,0.35)',
          }}
        >
          <Img
            src={staticFile(product.image)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: product.focus,
              transform: `scale(${zoom})`,
              transformOrigin: product.focus,
            }}
          />
        </div>
      </AbsoluteFill>

      {/* 자막: 큰 글씨, 어두운 박스(블러 없음). captionAt 에 따라 위 또는 아래 */}
      <AbsoluteFill
        style={{justifyContent: top ? 'flex-start' : 'flex-end', alignItems: 'center', ...(top ? {paddingTop: 250} : {paddingBottom: 300})}}
      >
        <div
          style={{
            background: PROMO_COLORS.captionBox,
            borderRadius: 28,
            padding: '30px 52px',
            textAlign: 'center',
            maxWidth: 980,
            opacity: captionIn,
            transform: `translateY(${(1 - captionIn) * (top ? -40 : 40)}px)`, // 위 자막은 위에서 내려옴
          }}
        >
          <div style={{fontSize: PROMO_MOTION.captionSize, fontWeight: 700, color: PROMO_COLORS.captionText, lineHeight: 1.3}}>
            {product.caption}
          </div>
          {product.price ? (
            <div style={{fontSize: PROMO_MOTION.priceSize, fontWeight: 700, color: PROMO_COLORS.priceText, marginTop: 10}}>
              {product.price}
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const OutroScene: React.FC<{frame: number; fps: number}> = ({frame, fps}) => {
  const infoIn = interpolate(frame, [0.2 * fps, 0.9 * fps], [0, 1], {...clamp, easing: ease});
  const brandStart = Math.round(0.9 * fps);
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: 48}}>
      <div
        style={{
          fontSize: PROMO_MOTION.infoSize,
          fontWeight: 400,
          color: PROMO_COLORS.text,
          opacity: infoIn,
          transform: `translateY(${(1 - infoIn) * 30}px)`,
        }}
      >
        {OUTRO.info}
      </div>
      {frame >= brandStart ? <BrandName frame={frame - brandStart} fps={fps} size={PROMO_MOTION.brandSize} /> : (
        <div style={{height: PROMO_MOTION.brandSize * 1.45}} />
      )}
    </AbsoluteFill>
  );
};

export const Promo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const half = (PROMO_MOTION.transitionSeconds * fps) / 2;

  const total = promoTotalSeconds * fps;
  let start = 0;
  return (
    <AbsoluteFill style={{backgroundColor: PROMO_COLORS.background, fontFamily}}>
      {BGM.file ? (
        <Audio
          src={staticFile(BGM.file)}
          volume={(f) => BGM.volume * interpolate(f, [total - BGM.fadeOutSeconds * fps, total], [1, 0], clamp)}
        />
      ) : null}
      {SCENES.map((scene, i) => {
        const from = start;
        const duration = scene.seconds * fps;
        const to = from + duration;
        start = to;
        if (frame < from || frame >= to) return null;

        const local = frame - from;
        // 장면 전환: 끝나기 직전에 사라지고, 다음 장면은 시작 직후 나타남
        const fadeIn = i === 0 ? 1 : interpolate(local, [0, half], [0, 1], {...clamp, easing: ease});
        const fadeOut = i === SCENES.length - 1 ? 1 : interpolate(local, [duration - half, duration], [1, 0], {...clamp, easing: ease});

        return (
          <AbsoluteFill key={i} style={{opacity: Math.min(fadeIn, fadeOut)}}>
            {scene.kind === 'intro' ? (
              <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
                <BrandName frame={local} fps={fps} size={PROMO_MOTION.brandSize} />
              </AbsoluteFill>
            ) : scene.kind === 'product' ? (
              <ProductScene frame={local} fps={fps} duration={duration} product={scene.product} />
            ) : (
              <OutroScene frame={local} fps={fps} />
            )}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
