/** Site-wide content. Social links shown in the hero. */
export const site = {
  brand: "Alro.dev",
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ],
  socials: {
    github: "https://github.com/RooLucky",
    jobstreet: "https://ph.jobstreet.com/profiles/alrojohn-mercado-j6lnYFz0pl",
    linkedin: "https://www.linkedin.com/in/alro-john-mercado-b676172ba/",
    email: "https://mail.google.com/mail/?view=cm&fs=1&to=alromercado08@gmail.com",
  },
  contact: {
    email: "alromercado08@gmail.com",
    location: "Philippines",
  },
} as const;
