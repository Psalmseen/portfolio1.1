export type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  source: string;
  visit?: string;
  isNew?: boolean;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Cartopia",
    description:
      "A multi-vendor marketplace PWA for the Nigerian market. Buyers chat with sellers, confirm availability on pre-order items, negotiate prices and pay in full or in two instalments. Sellers get their own storefront on a subdomain, push notifications and payouts.",
    image: "/images/cartopia.png",
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "PWA"],
    source: "https://github.com/Psalmseen/cartopia",
    visit: "https://cartopia.com.ng",
    isNew: true,
    featured: true,
    id: 10,
  },
  {
    title: "Ledgerly",
    description:
      "A multi-tenant business dashboard for small trading businesses: invoices, purchase orders, inventory, profit and loss, staff roles and an audit trail. Every query is scoped per organization.",
    image: "/images/ledgerly.png",
    tags: ["Next.js", "Drizzle", "PostgreSQL", "Better Auth"],
    source: "https://github.com/Psalmseen/ledgerly",
    visit: "https://ledgerly-roan-omega.vercel.app",
    isNew: true,
    id: 11,
  },
  {
    title: "Slotly",
    description:
      "Appointment booking for a small service business. Customers book a time, staff run their day and an admin manages services. Postgres guarantees two people never get the same slot.",
    image: "/images/slotly.png",
    tags: ["Next.js", "Drizzle", "PostgreSQL", "Playwright"],
    source: "https://github.com/Psalmseen/slotly",
    visit: "https://slotly-wheat-beta.vercel.app",
    isNew: true,
    id: 12,
  },
  {
    title: "SKEF Schools",
    description:
      "Using LitElement, Node.js, Express & MongoDB to build a Full Stack MERN Application - from start to finish. The App is an apllication for managing the school persona which includes Student/parent, Staff(Teachers) and admin, ",
    image: "/images/skef.png",
    tags: ["Mongo", "Express", "LitElement", "Node", "Typescript"],
    source: "https://github.com/Psalmseen/skefschool-frontend",
    visit: "https://skefschool.netlify.app/",
    id: 0,
  },
  {
    title: "Google Meet clone",
    description:
      "This application makes use of Next.js and the WebRTC technology to create a clone of the google meet application.",
    image: "/images/google-meet.png",
    tags: ["Next", "JavaScript", "WebRTC"],
    source: "https://github.com/Psalmseen/google-meet-clone",
    visit: "https://psalmseen-google-meet-clone.netlify.app/",
    id: 1,
  },
  {
    title: "Travel Advisior",
    description:
      "Travel Advisor is an application built for tourist to be able to explore resturants, hotels and attractions sites within their vicinity, it gives an overview of the rating reviews and prices of this features.",
    image: "/images/travel-advisor.png",
    tags: ["React", "Google map api", "Material UI"],
    source: "https://github.com/Psalmseen/travel-advisor",
    visit: "https://psalmseen-travel-advisor.netlify.app",
    id: 2,
  },
  {
    title: "Seenergy Movies",
    description:
      "This is an application that gives an overview on new trending movies and review for your relaxation and entertainment.",
    image: "/images/seenergy-movies.png",
    tags: ["React", "SCSS", "Firebase", "Redux"],
    source: "https://github.com/Psalmseen/Movie-app",
    visit: "https://seenergy-movies.netlify.app",
    id: 3,
  },
];

export const TimeLineData = [
  {
    year: 2019,
    text: "Started my journey as a frontend developer intern at Bookurtreat.",
  },
  {
    year: 2020,
    text: "Took courses on JavaScript and React, and kept building real projects.",
  },
  {
    year: 2021,
    text: "Joined The FutureGen as a junior frontend developer working with React.",
  },
  {
    year: 2022,
    text: "Joined Medtrakk as a full-stack developer, building with Next, React and Lit on the frontend and delving into backend with Node.js and MongoDB.",
  },
  {
    year: 2023,
    text: "Improved on my skills, writing better quality and clean code with proper documentation and testing.",
  },
  {
    year: 2024,
    text: "Explored infrastructure setup and automation, using GitHub Actions, Terraform, Ansible, Docker, Kubernetes and more.",
  },
  {
    year: 2025,
    text: "Went deeper into backend engineering, building APIs with Node.js and Python (FastAPI) on PostgreSQL, alongside frontend work with Next.js and TypeScript.",
  },
  {
    year: 2026,
    text: "Designed, built and shipped three full-stack products end to end: Cartopia, a multi-vendor marketplace, Ledgerly, a multi-tenant business dashboard, and Slotly, an appointment booking app.",
  },
];

export const AccomplishmentData = [
  { number: 13, text: "Personal Projects" },
  { number: 5, text: "Courses completed" },
  { number: 5, text: "JavaScript/Typescript Libraries and Framework" },
  { number: 5, text: "Years of professional working experience" },
];
