import {Fragment, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import DownloadButton, {type System} from '@site/src/components/DownloadButton';
import LatestVersion from '@site/src/components/LatestVersion';
import {ART_LICENSE_URL, CODE_LICENSE_URL} from '@site/src/links';
import styles from './download.module.css';

const REQUIREMENTS: {system: System; text: string}[] = [
  {system: 'Windows', text: '64-bit Windows 10 or 11.'},
  {
    system: 'Linux',
    text: '64-bit PC (x86_64) with Ubuntu 22.04, Debian 12, Fedora 36 or newer, or another distribution with glibc 2.35 or newer. There is no ARM version.',
  },
  {system: 'macOS', text: 'Mac with Apple Silicon (M1 or newer). It does not work on Intel Macs.'},
];

export default function Download(): ReactNode {
  return (
    <Layout title="Download" description="Download Hazeltails for Windows, Linux and macOS, free.">
      <main className="container page">
        <Heading as="h1">Download</Heading>
        <p>Hazeltails is free. It runs on Windows, Linux and macOS.</p>
        <div className={styles.downloads}>
          {REQUIREMENTS.map(({system, text}) => (
            <Fragment key={system}>
              <DownloadButton system={system} />
              <p>{text}</p>
            </Fragment>
          ))}
        </div>
        <LatestVersion />

        <Heading as="h2">Install on Windows</Heading>
        <ol>
          <li>
            Download and open <code>HazeltailsSetup.exe</code>.
          </li>
          <li>If Windows shows a warning, see below.</li>
          <li>Accept the license and follow the steps. You do not need to be an administrator.</li>
          <li>Open Hazeltails from the Start menu.</li>
        </ol>
        <p>
          To update, download the installer again and run it. It replaces the version you have. To uninstall, use the
          installed apps in the Windows settings.
        </p>

        <Heading as="h3" className={styles.problem}>
          The Windows warning
        </Heading>
        <p>
          Windows may say that it &quot;protected your PC&quot;. This happens because the installer is not signed:
          certificates are paid, and this is a free game. If you downloaded it from this page, choose{' '}
          <strong>More info</strong> and then <strong>Run anyway</strong>.
        </p>

        <Heading as="h2">Open on Linux</Heading>
        <p>There is nothing to install, the game is a single file.</p>
        <ol>
          <li>
            Download <code>Hazeltails-x86_64.AppImage</code>.
          </li>
          <li>
            Make it executable. In a terminal, in the folder of the file:
            <CodeBlock language="bash">chmod +x Hazeltails-x86_64.AppImage</CodeBlock>
          </li>
          <li>Open the file.</li>
        </ol>
        <p>To update, download the file again and replace the old one. To uninstall, delete the file.</p>

        <Heading as="h3" className={styles.problem}>
          The FUSE error
        </Heading>
        <p>If you get an error about FUSE, open the game with this command:</p>
        <CodeBlock language="bash">./Hazeltails-x86_64.AppImage --appimage-extract-and-run</CodeBlock>

        <Heading as="h2">Install on macOS</Heading>
        <ol>
          <li>
            Download and open <code>Hazeltails.dmg</code>.
          </li>
          <li>Drag Hazeltails to Applications.</li>
          <li>Open Hazeltails from Applications. The first time, macOS blocks it, see below.</li>
        </ol>
        <p>
          To update, repeat the steps and replace the app. To uninstall, move the app to the Trash.
        </p>

        <Heading as="h3" className={styles.problem}>
          The macOS warning
        </Heading>
        <p>
          macOS blocks the app the first time because it is not signed with a paid Apple account. After you try to open
          it, go to <strong>System Settings &gt; Privacy &amp; Security</strong> and choose <strong>Open Anyway</strong>.
        </p>

        <Heading as="h2">License</Heading>
        <p>
          Hazeltails is free to download and play, and its source is available. You may modify it and build on it if you
          credit us, but not sell it or use it commercially, modified or not.
        </p>
        <ul>
          <li>
            Code: <Link href={CODE_LICENSE_URL}>PolyForm Noncommercial 1.0.0</Link>
          </li>
          <li>
            Art and levels: <Link href={ART_LICENSE_URL}>CC BY-NC-SA 4.0</Link>
          </li>
        </ul>
      </main>
    </Layout>
  );
}
