import React from 'react';
import {Composition} from 'remotion';
import {LogoIntro} from './LogoIntro';
import {VIDEO} from './config';
import {Promo, promoTotalSeconds} from './promo/Promo';
import {PROMO_VIDEO} from './promo/config';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="LogoIntro"
      component={LogoIntro}
      width={VIDEO.width}
      height={VIDEO.height}
      fps={VIDEO.fps}
      durationInFrames={VIDEO.durationInSeconds * VIDEO.fps}
    />
    <Composition
      id="Promo"
      component={Promo}
      width={PROMO_VIDEO.width}
      height={PROMO_VIDEO.height}
      fps={PROMO_VIDEO.fps}
      durationInFrames={Math.round(promoTotalSeconds * PROMO_VIDEO.fps)}
    />
  </>
);
