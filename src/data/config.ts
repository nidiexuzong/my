const config = {
  title: "徐 梓恒 | Full-Stack Developer",
  description: {
    long: "徐 梓恒, a full stack web developer. Projects include StoreKit, unottr, Coding Ducks, Gumbalup, PeakPosts and Kanbi.",
    short:
      "Discover the portfolio of 徐 梓恒, a full-stack developer creating interactive web experiences and innovative projects.",
  },
  keywords: [
    "徐 梓恒",
    "portfolio",
    "full-stack developer",
    "creative technologist",
    "web development",
    "3D animations",
    "interactive websites",
    "StoreKit",
    "unottr",
    "Coding Ducks",
    "Gumbalup",
    "PeakPosts",
    "Kanbi",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Framer Motion",
  ],
  author: "徐 梓恒",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "A Full Stack Web Developer",
  email: "naresh.khatri2345@gmail.com",
  site: "https://nareshkhatri.dev",

  // for github stars button
  githubUsername: "naresh-khatri",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  portfoliosHere: "https://portfolios.here/naresh-khatri",
  social: {
    twitter: "https://x.com/nothotchaddi",
    linkedin: "https://www.linkedin.com/in/naresh-khatri/",
    instagram: "https://www.instagram.com/hotchaddi",
    facebook: "https://www.facebook.com/HotChaddi/",
    github: "https://github.com/Naresh-Khatri",
  },
};
export { config };
