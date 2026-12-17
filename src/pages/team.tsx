import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import Layout from '@theme/Layout';

const TEAM = [
  {name: 'Eduardo Romano', username: 'EduardoRomano44'},
  {name: 'Filipe Viseu', username: 'FilipeNV1'},
];

export default function Team(): ReactNode {
  return (
    <Layout title="Team" description="The people who make Hazeltails.">
      <main className="container page">
        <Heading as="h1">Team</Heading>
        <p>Hazeltails is made by HazelStudios:</p>
        <ul>
          {TEAM.map(({name, username}) => (
            <li key={username}>
              <strong>{name}</strong>, <Link href={`https://github.com/${username}`}>{username} on GitHub</Link>
            </li>
          ))}
        </ul>
        <Heading as="h2">Art credits</Heading>
        <p>
          Characters and art direction by us. Pixel art made from our own sketches and ideas with the help of AI tools
          (Gemini and Claude).
        </p>
      </main>
    </Layout>
  );
}
