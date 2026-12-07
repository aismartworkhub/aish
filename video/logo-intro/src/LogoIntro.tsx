import React from 'react';
import {
  AbsoluteFill,
  Easing,
  continueRender,
  delayRender,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
// Noto Sans KR 글꼴 파일을 프로젝트에 묶어 둡니다(인터넷 없이도 렌더링됨)
import '@fontsource/noto-sans-kr/400.css';
import '@fontsource/noto-sans-kr/700.css';
import {COLORS, TEXT, TIMING} from './config';

const fontFamily = '"Noto Sans KR", sans-serif';

// 첫 프레임을 찍기 전에 화면에 쓰일 글자의 글꼴이 다 받아졌는지 기다립니다
const fontHandle = delayRender('Noto Sans KR 글꼴 불러오는 중');
Promise.all([
  document.fonts.load(`700 ${TEXT.titleSize}px "Noto Sans KR"`, TEXT.title),
  document.fonts.load(`400 ${TEXT.subtitleSize}px "Noto Sans KR"`, TEXT.subtitle),
]).then(() => continueRender(fontHandle));

export const LogoIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 로고 글자: 왼쪽에서 미끄러져 들어와 살짝 통통 튀며 자리 잡음
  const tStart = TIMING.titleStart * fps;
  const titleSpring = spring({
    frame: frame - tStart,
    fps,
    durationInFrames: TIMING.titleDuration * fps,
    config: {damping: TIMING.titleBounce, stiffness: 120, mass: 0.8},
  });
  const titleOpacity = interpolate(frame, [tStart, tStart + 0.3 * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 부제: 천천히 페이드인
  const sStart = TIMING.subtitleStart * fps;
  const sEnd = (TIMING.subtitleStart + TIMING.subtitleDuration) * fps;
  const subtitleOpacity = interpolate(frame, [sStart, sEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        gap: TEXT.gap,
        fontFamily,
      }}
    >
      <div
        style={{
          fontSize: TEXT.titleSize,
          fontWeight: 700,
          color: COLORS.title,
          letterSpacing: '-0.02em',
          opacity: titleOpacity,
          transform: `translateX(${(titleSpring - 1) * TIMING.titleSlide}px)`,
        }}
      >
        {TEXT.title}
      </div>
      <div
        style={{
          fontSize: TEXT.subtitleSize,
          fontWeight: 400,
          color: COLORS.subtitle,
          opacity: subtitleOpacity,
        }}
      >
        {TEXT.subtitle}
      </div>
    </AbsoluteFill>
  );
};
