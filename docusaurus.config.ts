import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'openSenseMap Docs',
  tagline: 'Documentation for the openSenseMap – the open platform for environmental sensor data',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://docs.opensensemap.org',
  baseUrl: '/',

  organizationName: 'openSenseMap',
  projectName: 'docs',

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
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/openSenseMap/docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'openSenseMap',
      logo: {
        alt: 'openSenseMap Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://opensensemap.org',
          label: 'openSenseMap',
          position: 'right',
        },
        {
          href: 'https://github.com/openSenseMap',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introduction',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'openSenseMap',
          items: [
            {
              label: 'Map',
              href: 'https://opensensemap.org',
            },
            {
              label: 'API',
              href: 'https://api.opensensemap.org',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/openSenseMap',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} openSenseMap. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
