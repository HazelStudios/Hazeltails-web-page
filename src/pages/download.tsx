import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';
import DownloadButton from '@site/src/components/DownloadButton';
import LatestVersion from '@site/src/components/LatestVersion';
import {ART_LICENSE_URL, CODE_LICENSE_URL} from '@site/src/links';

export default function Download(): ReactNode {
  return (
    <Layout title="Download" description="Download Hazeltails for Windows, free.">
      <main className="container page">
        <Heading as="h1">Download</Heading>
        <p>Hazeltails is free. It runs on 64-bit Windows 10 and 11.</p>
        <p>
          <DownloadButton />
        </p>
        <LatestVersion />

        <Heading as="h2">Install</Heading>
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

        <Heading as="h2">The Windows warning</Heading>
        <p>
          Windows may say that it &quot;protected your PC&quot;. This happens because the installer is not signed:
          certificates are paid, and this is a free game. If you downloaded it from this page, choose{' '}
          <strong>More info</strong> and then <strong>Run anyway</strong>.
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
