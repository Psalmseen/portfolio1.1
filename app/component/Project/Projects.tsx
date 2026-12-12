import React from 'react';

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
} from './ProjectStyles';
import {
  Section,
  SectionDivider,
  SectionTitle,
} from '@/app/styles/GlobalComponents';
import { projects } from '@/app/constants/constants';

const Projects = () => (
  <Section nopadding id="projects">
    <SectionDivider />
    <SectionTitle main>Projects</SectionTitle>
    <GridContainer>
      {projects.map(
        ({ id, image, title, description, tags, source, visit, isNew, featured }) => (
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
                  <ExternalLinks href={visit} target="_blank" rel="noreferrer">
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
        )
      )}
    </GridContainer>
  </Section>
);

export default Projects;
