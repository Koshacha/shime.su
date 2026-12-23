// Page metadata and page-level copy, taken from the frontmatter and body
// of the source markdown pages (content/**/*.md).
export const pages = {
  ru: {
    home: {
      title: "Илья Мазунин — Frontend-разработчик на Vue.js и Nuxt",
      description:
        "Портфолио Ильи Мазунина, frontend-разработчика на Vue.js и Nuxt: интерфейсы, SPA и корпоративные сайты. Проекты, опыт работы, навыки и контакты.",
      text: "Привет! Я Илья — фронтенд-разработчик. Делаю штуки и обожаю Vue.js и Nuxt.",
    },
    cases: {
      title: "Проекты и кейсы Ильи Мазунина — frontend-разработка",
      description:
        "Кейсы Ильи Мазунина: сайты, SPA, Telegram- и Discord-боты на Vue.js, Nuxt, React и NestJS. Описание задач, стека и результатов каждого проекта.",
    },
    experience: {
      title: "Опыт работы Ильи Мазунина — frontend-разработка",
      description:
        "Опыт работы Ильи Мазунина в веб-разработке: компании, проекты и задачи — от вёрстки и CMS до современных SPA на Vue.js, Nuxt и React.",
    },
    me: {
      title: "Обо мне — Илья Мазунин",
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
      title: "Ilya Mazunin — Vue.js & Nuxt Frontend Developer",
      description:
        "Portfolio of Ilya Mazunin, a frontend developer focused on Vue.js and Nuxt. Selected web projects, case studies, work experience and contact details.",
      text: "Hello! I am a frontend developer with a strong focus on Vue.js and Nuxt.",
    },
    cases: {
      title: "Ilya Mazunin — Frontend Projects & Case Studies",
      description:
        "Case studies by Ilya Mazunin: websites, SPAs, Telegram and Discord bots built with Vue.js, Nuxt, React and NestJS. Goals, tech stack and results.",
    },
    experience: {
      title: "Work Experience — Ilya Mazunin",
      description:
        "Work experience of Ilya Mazunin in web development: companies, projects and tasks, from markup and CMS to modern SPAs with Vue.js, Nuxt and React.",
    },
    me: {
      title: "About Me — Ilya Mazunin",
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
