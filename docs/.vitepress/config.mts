import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Aaron DeBrabant',
  description: 'C++ Software Engineer',
  base: '/portfolio/',

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Projects', link: '/projects' },
      { text: 'Resume', link: '/resume' },
    ],

    sidebar: [
      {
        text: 'Projects',
        items: [
          { text: 'Project Overview', link: '/projects' },
          { text: 'Cocoa Engine', link: '/projects/cocoa-engine' },
          { text: 'Renderer2D Deep Dive', link: '/projects/renderer2d' },
          { text: 'Pixel Pad', link: '/projects/pixel-pad' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/adebrabant' },
      { icon: 'linkedin', link: 'https://www.linkedin.com/in/aaron-debrabant-38940813a' }
    ]
  }
})