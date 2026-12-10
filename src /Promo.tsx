import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const COLORS = {
  bg: '#07060f',
  cyan: '#00e5ff',
  pink: '#ff2bd6',
  purple: '#7a3cff',
  white: '#ffffff',
};

const FONT = 'Impact, "Arial Black", "Helvetica Neue", sans-serif';

const CLAMP = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const offset = (frame * 2) % 80;
  const pulse = interpolate(Math.sin(frame / 20), [-1, 1], [0.75, 1]);

  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 20% 30%, ${COLORS.purple}66, transparent 45%), radial-gradient(circle at 80% 70%, ${COLORS.pink}55, transparent 45%)`,
          opacity: pulse,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${COLORS.cyan}22 2px, transparent 2px), linear-gradient(90deg, ${COLORS.cyan}22 2px, transparent 2px)`,
          backgroundSize: '80px 80px',
          backgroundPosition: `${offset}px ${offset}px`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle, transparent 50%, rgba(0,0,0,0.75) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};

const Word: React.FC<{text: string; color: string}> = ({text, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 10, stiffness: 200}});
  const scale = interpolate(s, [0, 1], [2.5, 1]);
  const opacity = interpolate(frame, [0, 4, 26, 30], [0, 1, 1, 0], CLAMP);

  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          fontFamily: FONT,
          fontSize: 280,
          color,
          letterSpacing: 8,
          transform: `scale(${scale})`,
          opacity,
          textShadow: `0 0 40px ${color}, 0 0 90px ${color}`,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{
  index: number;
  title: string;
  subtitle: string;
  color: string;
}> = ({index, title, subtitle, color}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - index * 15),
    fps,
    config: {damping: 14, stiffness: 120},
  });
  const y = interpolate(s, [0, 1], [200, 0]);
  const opacity = interpolate(s, [0, 1], [0, 1]);

  return (
    <div
      style={{
        width: 480,
        height: 520,
        border: `4px solid ${color}`,
        borderRadius: 24,
        padding: 40,
        boxSizing: 'border-box',
        background: 'rgba(10,8,30,0.75)',
        boxShadow: `0 0 50px ${color}88`,
        transform: `translateY(${y}px)`,
        opacity,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        fontFamily: FONT,
      }}
    >
      <div style={{fontSize: 120, color, textShadow: `0 0 30px ${color}`}}>
        0{index + 1}
      </div>
      <div>
        <div style={{fontSize: 84, color: COLORS.white, lineHeight: 1}}>
          {title}
        </div>
        <div
          style={{
            fontSize: 38,
            color: '#c9c6e8',
            marginTop: 16,
            fontFamily: 'Arial, sans-serif',
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};

const Features: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [160, 180], [1, 0], CLAMP);
  const headingOpacity = interpolate(frame, [0, 15], [0, 1], CLAMP);

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          fontFamily: FONT,
          fontSize: 90,
          color: COLORS.white,
          letterSpacing: 6,
          marginBottom: 50,
          opacity: headingOpacity,
          textShadow: `0 0 30px ${COLORS.cyan}`,
        }}
      >
        EVERYTHING GAMERS NEED
      </div>
      <div style={{display: 'flex', gap: 50}}>
        <Card
          index={0}
          title="NEW GAMES"
          subtitle="Fresh titles, always updated"
          color={COLORS.cyan}
        />
        <Card
          index={1}
          title="BEST DEALS"
          subtitle="Play more, pay less"
          color={COLORS.pink}
        />
        <Card
          index={2}
          title="FAST RELOAD"
          subtitle="Get back in the game"
          color={COLORS.purple}
        />
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoSpring = spring({frame, fps, config: {damping: 12, stiffness: 140}});
  const logoScale = interpolate(logoSpring, [0, 1], [0.4, 1]);
  const logoOpacity = interpolate(frame, [0, 10], [0, 1], CLAMP);
  const tagOpacity = interpolate(frame, [40, 60], [0, 1], CLAMP);
  const tagY = interpolate(frame, [40, 60], [30, 0], CLAMP);
  const ctaOpacity = interpolate(frame, [80, 95], [0, 1], CLAMP);
  const ctaPulse = 1 + Math.sin(frame / 6) * 0.04;

  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 30,
          fontFamily: FONT,
          transform: `scale(${logoScale})`,
          opacity: logoOpacity,
        }}
      >
        <div
          style={{
            fontSize: 210,
            color: COLORS.white,
            letterSpacing: 6,
            textShadow: `0 0 40px ${COLORS.cyan}`,
          }}
        >
          GAMERELOAD
        </div>
        <div
          style={{
            fontSize: 210,
            color: COLORS.bg,
            background: COLORS.pink,
            padding: '0 30px',
            borderRadius: 16,
            boxShadow: `0 0 60px ${COLORS.pink}`,
          }}
        >
          HUB
        </div>
      </div>

      <div
        style={{
          fontFamily: 'Arial, sans-serif',
          fontWeight: 700,
          fontSize: 64,
          color: '#d9d6ff',
          letterSpacing: 10,
          marginTop: 30,
          opacity: tagOpacity,
          transform: `translateY(${tagY}px)`,
        }}
      >
        YOUR GAME. RELOADED.
      </div>

      <div
        style={{
          marginTop: 70,
          fontFamily: FONT,
          fontSize: 60,
          color: COLORS.bg,
          background: COLORS.cyan,
          padding: '18px 60px',
          borderRadius: 60,
          letterSpacing: 4,
          boxShadow: `0 0 50px ${COLORS.cyan}`,
          opacity: ctaOpacity,
          transform: `scale(${ctaPulse})`,
        }}
      >
        JOIN THE HUB
      </div>
    </AbsoluteFill>
  );
};

export const Promo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Background />
      <Sequence from={0} durationInFrames={30}>
        <Word text="PLAY." color={COLORS.cyan} />
      </Sequence>
      <Sequence from={30} durationInFrames={30}>
        <Word text="WIN." color={COLORS.pink} />
      </Sequence>
      <Sequence from={60} durationInFrames={30}>
        <Word text="RELOAD." color={COLORS.purple} />
      </Sequence>
      <Sequence from={90} durationInFrames={180}>
        <Features />
      </Sequence>
      <Sequence from={270} durationInFrames={180}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
