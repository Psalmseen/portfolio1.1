import React from "react";
import {
  Section,
  SectionDivider,
  SectionText,
  SectionTitle,
} from "@/app/styles/GlobalComponents";

import { TimeLineData } from "../../constants/constants";

import {
  Track,
  Entry,
  Card,
  Year,
  Dot,
  EntryText,
} from "./TimeLineStyles";

const TimeLine = () => (
  <Section id="about">
    <SectionTitle>About Me</SectionTitle>
    <SectionText>
      I am a full-stack developer with over five years of professional
      experience, building web applications with React, Next.js, Node.js,
      Python and PostgreSQL.
    </SectionText>
    <Track>
      {TimeLineData.map((item, index) => {
        const isLast = index === TimeLineData.length - 1;
        return (
          <Entry key={item.year} $right={index % 2 === 1}>
            <Card $current={isLast}>
              <Year $current={isLast}>
                {item.year}
                {isLast ? " · Now" : ""}
              </Year>
              <EntryText>{item.text}</EntryText>
            </Card>
            <Dot $current={isLast} />
          </Entry>
        );
      })}
    </Track>
    <SectionDivider />
  </Section>
);

export default TimeLine;
