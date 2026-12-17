import type {ReactNode} from 'react';
import {DOWNLOAD_URLS} from '@site/src/links';

export type System = keyof typeof DOWNLOAD_URLS;

export default function DownloadButton({system}: {system: System}): ReactNode {
  return (
    <a className="button button--primary button--lg" href={DOWNLOAD_URLS[system]}>
      Download for {system}
    </a>
  );
}
