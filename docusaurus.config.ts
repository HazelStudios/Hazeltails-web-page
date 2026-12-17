import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {ART_LICENSE_URL, CODE_LICENSE_URL, GAME_REPO_URL} from './src/links';

const config: Config = {
  title: 'Hazeltails',
  tagline: 'A 2D pixel art platformer',
  favicon: 'img/favicon.png',

  future: {
    v4: true,
  },

  url: 'https://hazelstudios.github.io',
  baseUrl: '/Hazeltails-web-page/', // same case as the repository, GitHub Pages is case sensitive
  organizationName: 'HazelStudios',
  projectName: 'Hazeltails-web-page',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'guide',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/screenshots/menu.png',
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: true,
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'Hazeltails',
      logo: {
        alt: '',
        src: 'img/ui/hazelnut.png',
        width: 32,
        height: 32,
      },
      items: [
        {type: 'docSidebar', sidebarId: 'guide', label: 'Guide', position: 'left'},
        {to: '/team', label: 'Team', position: 'left'},
        {to: '/download', label: 'Download', position: 'left'},
        {href: GAME_REPO_URL, label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {label: 'Code license', href: CODE_LICENSE_URL},
        {label: 'Art license', href: ART_LICENSE_URL},
        {label: 'GitHub', href: GAME_REPO_URL},
      ],
      copyright: 'Copyright © 2026 Eduardo Romano and Filipe Viseu',
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
