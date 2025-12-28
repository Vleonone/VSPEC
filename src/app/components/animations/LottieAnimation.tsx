/**
 * LottieAnimation - Wrapper component for Lottie animations
 * Provides a consistent interface for using Lottie animations throughout the app
 */

import React from 'react';
import Lottie from 'lottie-react';

interface LottieAnimationProps {
  animationData: object;
  loop?: boolean;
  autoplay?: boolean;
  style?: React.CSSProperties;
  className?: string;
  width?: number | string;
  height?: number | string;
}

export default function LottieAnimation({
  animationData,
  loop = true,
  autoplay = true,
  style,
  className,
  width = 200,
  height = 200,
}: LottieAnimationProps) {
  return (
    <Lottie
      animationData={animationData}
      loop={loop}
      autoplay={autoplay}
      style={{
        width,
        height,
        ...style,
      }}
      className={className}
    />
  );
}
