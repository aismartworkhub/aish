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
import {COLORS, SCENES, SUBTITLE, TEXT, TRANSITION} from './config';

const fontFamily = '"Noto Sans KR", sans-serif';

// 첫 프레임을 찍기 전에 화면에 쓰일 글자의 글꼴이 다 받아졌는지 기다립니다
const fontHandle = delayRender('Noto Sans KR 글꼴 불러오는 중');
Promise.all([
  ...SCENES.map((s) => document.fonts.load(`${TEXT.weight} ${TEXT.size}px "Noto Sans KR"`, s.text)),
  document.fonts.load(`400 ${SUBTITLE.size}px "Noto Sans KR"`, SUBTITLE.text || '가'),
]).then(() => continueRender(fontHandle));

const ease = Easing.inOut(Easing.cubic);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

export const LogoIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = TRANSITION.seconds * fps; // 바뀌는 데 걸리는 프레임 수

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.background, fontFamily}}>
      {SCENES.map((scene, i) => {
        const next = SCENES[i + 1];
        // 한 번 바뀔 때(t 프레임): 앞 절반은 이전 문구가 사라지고, 뒤 절반은 새 문구가 나타남
        // → 두 글자가 겹쳐 보이지 않음. 첫 문구는 처음부터 보임
        const fadeIn = scene.from === 0 ? 1 : interpolate(frame, [scene.from + t / 2, scene.from + t], [0, 1], {...clamp, easing: ease});
        const fadeOut = next ? interpolate(frame, [next.from, next.from + t / 2], [1, 0], {...clamp, easing: ease}) : 1;
        const opacity = Math.min(fadeIn, fadeOut);
        if (opacity <= 0) return null;
        const scale = 1 - (1 - fadeIn) * TRANSITION.zoom + (1 - fadeOut) * TRANSITION.zoom;
        const isLast = !next;

        return (
          <AbsoluteFill
            key={i}
            style={{justifyContent: 'center', alignItems: 'center', flexDirection: 'column', gap: SUBTITLE.gap}}
          >
            <div
              style={{
                fontSize: TEXT.size,
                fontWeight: TEXT.weight,
                color: COLORS.text,
                letterSpacing: '-0.02em',
                opacity,
                transform: `scale(${scale})`,
              }}
            >
              {scene.text}
            </div>
            {isLast && SUBTITLE.text ? (
              <div
                style={{
                  fontSize: SUBTITLE.size,
                  fontWeight: 400,
                  color: COLORS.text,
                  opacity: interpolate(frame, [SUBTITLE.from, SUBTITLE.from + SUBTITLE.seconds * fps], [0, 1], {...clamp, easing: ease}),
                }}
              >
                {SUBTITLE.text}
              </div>
            ) : null}
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
