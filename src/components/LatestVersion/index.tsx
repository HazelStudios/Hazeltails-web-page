import {useEffect, useState, type ReactNode} from 'react';
import {LATEST_RELEASE_API_URL} from '@site/src/links';

type Release = {version: string; date: string};

async function fetchLatestRelease(signal: AbortSignal): Promise<Release | null> {
  const response = await fetch(LATEST_RELEASE_API_URL, {signal});
  if (!response.ok) {
    return null;
  }
  const {tag_name: tag, published_at: publishedAt} = await response.json();
  const date = new Date(publishedAt);
  if (typeof tag !== 'string' || Number.isNaN(date.getTime())) {
    return null;
  }
  return {version: tag.replace(/^v/, ''), date: date.toLocaleDateString('en-GB', {dateStyle: 'long'})};
}

/** Shows nothing when GitHub cannot be reached, the download does not depend on it */
export default function LatestVersion(): ReactNode {
  const [release, setRelease] = useState<Release | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchLatestRelease(controller.signal)
      .then(setRelease)
      .catch(() => {});
    return () => controller.abort();
  }, []);

  if (release === null) {
    return null;
  }
  return (
    <p>
      Latest version: <strong>{release.version}</strong>, {release.date}
    </p>
  );
}
