import React from "react";

import { DiFirebase, DiGit, DiReact, DiZend } from "react-icons/di";
import {
  Section,
  SectionDivider,
  SectionText,
  SectionTitle,
} from "@/app/styles/GlobalComponents";
import {
  List,
  ListContainer,
  ListItem,
  ListParagraph,
  ListTitle,
} from "./TechnologiesStyles";

const Technologies = () => (
  <Section id='tech'>
    <SectionDivider />
    <SectionTitle main>Technologies</SectionTitle>
    <SectionText>
      I build full-stack products, from the interface and the API to the
      database and the deployment pipeline.
    </SectionText>
    <List>
      <ListItem>
        <DiReact size={"3rem"} />
        <ListContainer>
          <ListTitle>Front-End</ListTitle>
          <ListParagraph>
            Experience with <br /> TypeScript, React, Next.js, Redux, MobX,
            LitElement, Tailwind CSS
          </ListParagraph>
        </ListContainer>
      </ListItem>
      <ListItem>
        <DiFirebase size={"3rem"} />
        <ListContainer>
          <ListTitle>Back-End</ListTitle>
          <ListParagraph>
            Experience with <br /> Node.js, Python (FastAPI), REST APIs, PostgreSQL,
            MongoDB, Redis, Drizzle and SQLAlchemy
          </ListParagraph>
        </ListContainer>
      </ListItem>
      <ListItem>
        <DiZend size={"3rem"} />
        <ListContainer>
          <ListTitle>UI/UX</ListTitle>
          <ListParagraph>
            Experience with <br /> tools like Figma and Zeplin
          </ListParagraph>
        </ListContainer>
      </ListItem>
      <ListItem>
        <DiGit size={"3rem"} />
        <ListContainer>
          <ListTitle>Testing / DevOps</ListTitle>
          <ListParagraph>
            Experience with <br /> Vitest, Jest, Playwright, SonarQube, GitHub
            Actions, Docker, Terraform, Ansible.
          </ListParagraph>
        </ListContainer>
      </ListItem>
    </List>
  </Section>
);

export default Technologies;
