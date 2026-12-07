import React from 'react';
import {Composition} from 'remotion';
import {LogoIntro} from './LogoIntro';
import {VIDEO} from './config';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="LogoIntro"
    component={LogoIntro}
    width={VIDEO.width}
    height={VIDEO.height}
    fps={VIDEO.fps}
    durationInFrames={VIDEO.durationInSeconds * VIDEO.fps}
  />
);
