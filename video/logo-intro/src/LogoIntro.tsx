import React from 'react';
import {
  AbsoluteFill,
  Easing,
  continueRender,
  delayRender,
  interpolate,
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

  // 로고 글자: 아래에서 위로 올라오며 나타남
  const tStart = TIMING.titleStart * fps;
  const tEnd = (TIMING.titleStart + TIMING.titleDuration) * fps;
  const titleProgress = interpolate(frame, [tStart, tEnd], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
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
          opacity: titleProgress,
          transform: `translateY(${(1 - titleProgress) * TIMING.titleRise}px)`,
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
