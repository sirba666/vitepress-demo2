import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  // base 设置成你的github仓库名
  base: '/vitepress-demo2/',
  title: "Sirba's Zone",
  description: "A VitePress Site",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: '博客', link: '/blog' },
      { text: '项目', link: '/projects' },
      { text: '写作', link: '/writing' },
      { text: '关于', link: '/aboutme' },
      { text: '联系', link: '/contact' }
    ],

    sidebar: [
      {
        text: '主导航',
        items: [
          { text: '首页', link: '/' },
          { text: '博客', link: '/blog' },
          { text: '项目', link: '/projects' },
          { text: '写作', link: '/writing' },
          { text: '关于我', link: '/aboutme' },
          { text: '联系我', link: '/contact' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    ]
  }
})
