import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import Sprite, {type SpriteStrip} from '@site/src/components/Sprite';
import {GAME_REPO_URL} from '@site/src/links';
import {HAZEL_IDLE, SHOOTER_IDLE, STALKER_IDLE} from '@site/src/sprites';
import styles from './index.module.css';

const SCREENSHOTS = [
  {name: 'menu', caption: 'Main menu'},
  {name: 'level_1', caption: 'Level 1'},
  {name: 'level_2', caption: 'Level 2'},
  {name: 'level_3', caption: 'Level 3'},
  {name: 'multiplayer', caption: 'Multiplayer'},
];

const FEATURES: {title: string; text: string; link?: {label: string; to: string}}[] = [
  {
    title: 'Enemies that hunt you',
    text: 'They only attack what they can see. The Stalker finds its own path across the platforms and investigates where a shot came from.',
  },
  {
    title: 'Two weapons and a tail',
    text: 'Choose between fast hazelnuts and heavy pinecones. The only way to get ammo back is to hit enemies with the tail whip.',
  },
  {
    title: 'Three levels',
    text: 'From the hills at sunset, through the night, to an abandoned mine. Defeat the guards to open the way to the chestnuts.',
  },
  {
    title: 'Play with a friend',
    text: 'Go through the levels together, each on your own computer. Share the room code to play on the same network. Over the internet, the host also has to open a port.',
    link: {label: 'How to play multiplayer', to: '/guide/multiplayer'},
  },
  {
    title: 'Original pixel art style',
    text: 'Original characters and pixel art style, from the proud squirrel to the angry tree trunk.',
  },
];

const CHARACTERS: {name: string; sprite: SpriteStrip; text: string}[] = [
  {name: 'Hazel', sprite: HAZEL_IDLE, text: 'A smug, proud squirrel with a red bandana and a tail that cracks like a whip.'},
  {name: 'Stalker', sprite: STALKER_IDLE, text: 'A mysterious creature covered in leaves that chases you with a branch shaped like a scythe.'},
  {name: 'Shooter', sprite: SHOOTER_IDLE, text: 'A dry, angry tree trunk with one eye and a cannon for an arm.'},
];

function Hero(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero} style={{backgroundImage: `url(${useBaseUrl('/img/ui/menu_background.png')})`}}>
      <Heading as="h1" className={styles.title}>
        {siteConfig.title}
      </Heading>
      <p className={styles.tagline}>{siteConfig.tagline}</p>
      <div className={styles.buttons}>
        <Link className="button button--primary button--lg" to="/download">
          Download
        </Link>
        <Link className="button button--secondary button--lg" href={GAME_REPO_URL}>
          GitHub
        </Link>
      </div>
      <p className={styles.note}>Free to download and play on Windows, Linux and macOS</p>
    </header>
  );
}

function Screenshots(): ReactNode {
  const folder = useBaseUrl('/img/screenshots/');
  return (
    <section>
      <Heading as="h2">Screenshots</Heading>
      <div className={styles.screenshots}>
        {SCREENSHOTS.map(({name, caption}) => (
          <figure key={name}>
            <img src={`${folder}${name}.png`} alt={caption} width={960} height={540} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Features(): ReactNode {
  return (
    <section>
      <Heading as="h2">Features</Heading>
      <div className={styles.features}>
        {FEATURES.map(({title, text, link}) => (
          <div key={title}>
            <Heading as="h3">{title}</Heading>
            <p>{text}</p>
            {link && <Link to={link.to}>{link.label}</Link>}
          </div>
        ))}
      </div>
    </section>
  );
}

function Characters(): ReactNode {
  return (
    <section>
      <Heading as="h2">Characters</Heading>
      <div className={styles.characters}>
        {CHARACTERS.map(({name, sprite, text}) => (
          <div key={name}>
            <Sprite {...sprite} alt={name} />
            <Heading as="h3">{name}</Heading>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <p>
        <Link to="/guide/characters">Meet the characters</Link>
      </p>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout description={siteConfig.tagline}>
      <Hero />
      <main className={`container ${styles.main}`}>
        <Screenshots />
        <Features />
        <Characters />
      </main>
    </Layout>
  );
}
