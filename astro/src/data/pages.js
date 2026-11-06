// Page metadata and page-level copy, taken from the frontmatter and body
// of the source markdown pages (content/**/*.md).
export const pages = {
  ru: {
    home: {
      title: "Илья Мазунин – Frontend-разработчик",
      description:
        "Привет! Я Илья — фронтенд-разработчик. Делаю штуки и обожаю Vue.js и Nuxt.",
      text: "Привет! Я Илья — фронтенд-разработчик. Делаю штуки и обожаю Vue.js и Nuxt.",
    },
    cases: {
      title: "Проекты",
      description:
        "Ознакомьтесь с моим портфолио и оцените опыт фронтенд-разработчика.",
    },
    experience: {
      title: "История трудоустройства",
      description:
        "Мой опыт работы веб-разработчиком в разных компаниях и проектах",
    },
    me: {
      title: "Обо мне",
      description: "",
      sections: [
        { heading: "Обо мне", body: "Раздел в разработке" },
      ],
      // Blocks that were rendered with the `hidden` class in the source.
      hiddenSections: [
        {
          heading: "Vision",
          body: "My work is a blurring of nostalgia through contemporary design. Nostalgia reveals history and ideas from the past, while being contemporary enables me to experiment with digital technologies. Creating narratives that explore the space between these two areas, the physical past and the digital present, provides me with open territory in which to experiment.",
        },
        {
          heading: "Skills & Expertise",
          items: [
            {
              heading: "Brand Identity",
              body: "Creating cohesive visual identities and design systems",
            },
            {
              heading: "Design Systems",
              body: "Building scalable and consistent design frameworks",
            },
            {
              heading: "3D Design",
              body: "Crafting immersive three-dimensional experiences",
            },
            {
              heading: "Prototyping",
              body: "Developing functional prototypes to test ideas",
            },
          ],
        },
        {
          heading: "Contact",
          body: "I'm open to collaboration and new opportunities. Feel free to reach out.",
          link: { label: "Get in touch", href: "mailto:hello@shimesu.design" },
        },
      ],
    },
    posts: {
      title: "Посты",
      description: "Новости, заметки, интересные материалы по разработке",
    },
    notFound: {
      title: "404",
    },
  },
  en: {
    home: {
      title: "Ilya Mazunin – Vue.js Developer",
      description:
        "Middle Frontend Developer showcasing my passion for programming and web development through interesting projects. Explore my portfolio today!",
      text: "Hello! I am a frontend developer with a strong focus on Vue.js and Nuxt.",
    },
    cases: {
      title: "Projects",
      description:
        "Explore my portfolio showcasing a dynamic tech stack. Experience the expertise of a frontend developer dedicated to innovative web solutions.",
    },
    experience: {
      title: "Experience",
      description:
        "Experience the expertise of a frontend developer dedicated to innovative web solutions.",
    },
    me: {
      title: "About Me",
      description: "",
      sections: [{ heading: "About Me", body: "Work in progress" }],
      hiddenSections: [
        {
          heading: "Vision",
          body: "My work is a blurring of nostalgia through contemporary design. Nostalgia reveals history and ideas from the past, while being contemporary enables me to experiment with digital technologies. Creating narratives that explore the space between these two areas, the physical past and the digital present, provides me with open territory in which to experiment.",
        },
        {
          heading: "Skills & Expertise",
          items: [
            {
              heading: "Brand Identity",
              body: "Creating cohesive visual identities and design systems",
            },
            {
              heading: "Design Systems",
              body: "Building scalable and consistent design frameworks",
            },
            {
              heading: "3D Design",
              body: "Crafting immersive three-dimensional experiences",
            },
            {
              heading: "Prototyping",
              body: "Developing functional prototypes to test ideas",
            },
          ],
        },
        {
          heading: "Contact",
          body: "I'm open to collaboration and new opportunities. Feel free to reach out.",
          link: { label: "Get in touch", href: "mailto:hello@shimesu.design" },
        },
      ],
    },
    posts: {
      title: "Posts",
      description: "News, notes and writing",
    },
    notFound: {
      title: "404",
    },
  },
};
