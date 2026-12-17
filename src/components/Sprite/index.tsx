import type {CSSProperties, ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export type SpriteStrip = {
  src: string; // horizontal strip with the frames side by side
  frames: number;
  frameTime: number; // seconds
  width: number; // of one frame, in art pixels
  height: number;
};

type Props = SpriteStrip & {
  alt: string;
  scale?: number; // whole numbers keep the pixel art sharp
};

export default function Sprite({src, frames, frameTime, width, height, alt, scale = 2}: Props): ReactNode {
  const stripWidth = width * frames * scale;
  const style = {
    width: width * scale,
    height: height * scale,
    backgroundImage: `url(${useBaseUrl(src)})`,
    backgroundSize: `${stripWidth}px ${height * scale}px`,
    animationDuration: `${frames * frameTime}s`,
    animationTimingFunction: `steps(${frames})`,
    '--strip-end': `${-stripWidth}px`,
  } as CSSProperties;
  return <span className={styles.sprite} style={style} role="img" aria-label={alt} />;
}
