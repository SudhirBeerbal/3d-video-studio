import { Composition } from 'remotion';
import { Scene } from './Scene';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Short9x16"
        component={Scene}
        durationInFrames={3600}
        fps={60}
        width={1080}
        height={1920}
      />
      <Composition
        id="Long16x9"
        component={Scene}
        durationInFrames={72000}
        fps={60}
        width={1920}
        height={1080}
      />
    </>
  );
};
