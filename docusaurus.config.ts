import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const isEnglish = process.env.DOCUSAURUS_CURRENT_LOCALE === "en";
const baseUrl = "/docs/";

const config: Config = {
  title: "openSenseMap Docs",
  tagline: isEnglish
    ? "Documentation for the openSenseMap – the open platform for environmental sensor data"
    : "Dokumentation der openSenseMap – der offenen Plattform für Umweltsensordaten",
  favicon: "img/favicon.svg",

  future: {
    v4: true,
  },

  // GitHub Pages: https://opensensemap.github.io/docs/
  // For a custom domain, set url to it, baseUrl to "/" and add static/CNAME.
  url: "https://opensensemap.github.io",
  baseUrl,
  trailingSlash: false,

  organizationName: "openSenseMap",
  projectName: "docs",

  onBrokenLinks: "throw",

  i18n: {
    defaultLocale: "de",
    locales: ["de", "en"],
    localeConfigs: {
      de: { label: "Deutsch", htmlLang: "de-DE" },
      en: { label: "English", htmlLang: "en-US" },
    },
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/openSenseMap/docs/tree/main/",
          editLocalizedFiles: true,
        },
        blog: {
          showReadingTime: true,
          blogTitle: "Blog",
          blogDescription: isEnglish
            ? "News and updates about the openSenseMap"
            : "Neuigkeiten und Updates rund um die openSenseMap",
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          editUrl: "https://github.com/openSenseMap/docs/tree/main/",
          editLocalizedFiles: true,
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "openSenseMap",
      logo: {
        alt: "openSenseMap Logo",
        src: "img/logo.svg",
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "docsSidebar",
          position: "left",
          label: "Docs",
        },
        { to: "/blog", label: "Blog", position: "left" },
        {
          to: "https://opensensemap.org/docs/",
          label: "API",
          position: "left",
        },
        {
          href: "https://opensensemap.org",
          label: "openSenseMap",
          position: "right",
        },
        {
          href: "https://github.com/openSenseMap",
          label: "GitHub",
          position: "right",
        },
        {
          type: "localeDropdown",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Einführung",
              // Full path incl. locale: "/docs/..." would be mistaken for the baseUrl
              to: `${baseUrl}${isEnglish ? "en/" : ""}docs/intro`,
            },
            {
              label: "Blog",
              to: "/blog",
            },
          ],
        },
        {
          title: "openSenseMap",
          items: [
            {
              label: "Karte",
              href: "https://opensensemap.org",
            },
            {
              label: "API",
              href: "https://api.opensensemap.org",
            },
          ],
        },
        {
          title: "Mehr",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/openSenseMap",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} openSenseMap. ${
        isEnglish ? "Built with Docusaurus." : "Erstellt mit Docusaurus."
      }`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
