// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "¹ These authors contributed equally.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "news-successfully-defended-my-ph-d-dissertation-dissertation-slides",
          title: 'Successfully defended my Ph.D. dissertation!  dissertation slides',
          description: "",
          section: "News",},{id: "news-collective-cognition-in-hybrid-groups-a-network-science-synthesis-is-accepted-for-springer-s-handbook-of-hybrid-intelligence-unlocking-the-potential-of-human-machine-collaboration",
          title: 'Collective Cognition in Hybrid Groups: A Network Science Synthesis is accepted for Springer’s...',
          description: "",
          section: "News",},{id: "news-new-preprint-when-transparency-backfires-corruption-in-cooperative-multi-agent-systems-is-now-on-arxiv-preprint",
          title: 'New preprint, When Transparency Backfires: Corruption in Cooperative Multi‑Agent Systems, is now on...',
          description: "",
          section: "News",},{id: "projects-governance",
          title: 'Governance',
          description: "How do oversight and incentives shape cooperation in groups of AI agents and in human–AI teams?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/governance/";
            },},{id: "projects-group-dynamics",
          title: 'Group Dynamics',
          description: "How does deliberating with other agents change what an agent says or what a group decides?",
          section: "Projects",handler: () => {
              window.location.href = "/projects/group-dynamics/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%62%61%6C%74%61%6A%69@%69%6C%6C%69%6E%6F%69%73.%65%64%75", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/razanbaltaji", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=CkOjN_UAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/RazanBaltaji", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
