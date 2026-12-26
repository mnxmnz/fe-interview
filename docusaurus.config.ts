import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Front-End Interview',
  tagline: '프론트엔드 개발자 면접 질문을 정리했습니다.',
  favicon: 'img/icon.png',
  future: {
    v4: true,
    faster: false,
  },
  url: 'https://fe-interview-nine.vercel.app',
  baseUrl: '/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },
  i18n: {
    defaultLocale: 'ko',
    locales: ['ko'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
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
    image: 'img/og.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Front-End Interview',
      logo: {
        alt: 'Logo',
        src: 'img/icon.png',
      },
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Links',
          items: [
            {
              label: '신입',
              to: '/entry',
            },
            {
              label: '주니어',
              to: '/junior',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/mnxmnz/fe-interview',
            },
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/dev-mnxmnz',
            },
            {
              label: 'Feedback',
              href: 'https://forms.gle/rXRV9Yw7ZVUEHk6m6',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 김민지 Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
