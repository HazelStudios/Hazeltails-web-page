import type {ReactNode} from 'react';
import {DOWNLOAD_URL} from '@site/src/links';

export default function DownloadButton(): ReactNode {
  return (
    <a className="button button--primary button--lg" href={DOWNLOAD_URL}>
      Download for Windows
    </a>
  );
}
