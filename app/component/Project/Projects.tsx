"use client";
import React, { useState } from "react";

import {
  BlogCard,
  CardInfo,
  ExternalLinks,
  GridContainer,
  HeaderThree,
  Hr,
  Tag,
  TagList,
  TitleContent,
  UtilityList,
  Img,
  Badge,
  ImgWrap,
  CardBody,
  ToggleWrap,
  ToggleButton,
} from "./ProjectStyles";
import {
  Section,
  SectionDivider,
  SectionTitle,
} from "@/app/styles/GlobalComponents";
import { projects } from "@/app/constants/constants";

const VISIBLE_COUNT = 3;

const Projects = () => {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? projects : projects.slice(0, VISIBLE_COUNT);
  const hidden = projects.length - VISIBLE_COUNT;

  const toggle = () => {
    if (expanded) {
      document
        .getElementById("projects")
        ?.scrollIntoView({ behavior: "smooth" });
    }
    setExpanded(!expanded);
  };

  return (
    <Section nopadding id="projects">
      <SectionDivider />
      <SectionTitle main>Projects</SectionTitle>
      <GridContainer>
        {shown.map(
          ({
            id,
            image,
            title,
            description,
            tags,
            source,
            visit,
            isNew,
            featured,
          }) => (
            <BlogCard key={id} $featured={featured}>
              <ImgWrap>
                <Img src={image} alt={`${title} screenshot`} />
              </ImgWrap>
              <CardBody>
                {isNew && <Badge>New</Badge>}
                <TitleContent>
                  <HeaderThree title>{title}</HeaderThree>
                  <Hr></Hr>
                </TitleContent>
                <CardInfo>{description}</CardInfo>
                <TagList>
                  {tags.map((tag, i) => (
                    <Tag key={i}>{tag}</Tag>
                  ))}
                </TagList>
                <UtilityList>
                  {visit && (
                    <ExternalLinks
                      href={visit}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View live
                    </ExternalLinks>
                  )}
                  <ExternalLinks
                    href={source}
                    target="_blank"
                    rel="noreferrer"
                    $secondary
                  >
                    Source
                  </ExternalLinks>
                </UtilityList>
              </CardBody>
            </BlogCard>
          ),
        )}
      </GridContainer>
      {hidden > 0 && (
        <ToggleWrap>
          <ToggleButton type="button" onClick={toggle} aria-expanded={expanded}>
            {expanded ? "Show fewer projects" : `Show ${hidden} more projects`}
          </ToggleButton>
        </ToggleWrap>
      )}
    </Section>
  );
};

export default Projects;
