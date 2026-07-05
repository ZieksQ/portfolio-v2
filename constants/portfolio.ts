export const USERNAME: string = "Laren Jay Acob"
export const BIO: string =
  `Incoming 3rd Year Information Technology Student. 
  My goal is to be a Software Engineer and build usefull side projects.`
export const TAGS: string[] = ["Student", "Full-Stack Developer", "Software Engineer"]
export const TITLE: string = "3rd Year Student"
export const SKILLS: string[] = ["C#", "ASP.NET Core", "Node.js", "React", "Tailwind"]
// TODO: Services like creating softwares, troubleshooting, IT Support 

type ProjectsType = {
  name: string,
  description: string,
  tags: string[],
  github: string,
  live?: string
}

export const PROJECTS: ProjectsType[] = [
  { name: "Suppfly", description: "B2B E-Commerce SaaS", tags: ["ASP.NET Core", "Next js", "Tailwind"], github: "https://github.com/ZieksQ/suppfly" }
]

// JSON CONSTANTS
export const PERSONAL_DATA = {
  name: USERNAME,
  title: TITLE,
  bio: BIO,
  skills: SKILLS,
  projects: PROJECTS
}

export type NavLinksType = {
  name: string,
  link: string
}

export const NAV_LINKS: NavLinksType[] = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Services", link: "/services" },
  // {name: "Skills", link: "/skills"},
  { name: "Projects", link: "/projects" },
  { name: "Contact", link: "/contact" }
]
