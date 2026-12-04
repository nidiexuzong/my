import { Link } from "@/types";

const links: Link[] = [
  {
    title: '首页',
    href: '/',
    thumbnail: '/assets/nav-link-previews/landing.png'
  },
  {
    title: '个人简历',
    href: '/blogs',
    thumbnail: '/assets/nav-link-previews/about.png'
  },
  {
    title: '技能',
    href: '/#skills',
    thumbnail: '/assets/nav-link-previews/skills.png'
  },
  {
    title: '项目',
    href: '/#projects',
    thumbnail: '/assets/nav-link-previews/projects.png'
  },
  // {
  //   title: 'Skills',
  //   href: '/skills',
  //   thumbnail: '/assets/nav-link-previews/skills.png'
  // },
  // {
  //   title: 'Testimonials',
  //   href: '/testimonials',
  //   thumbnail: '/assets/nav-link-previews/testimonials.png'
  // },
  {
    title: '联系我',
    href: '/#contact',
    thumbnail: '/assets/nav-link-previews/contact.png'
  }
];

export { links };
