import React from 'react';

import { LeftSection } from './HeroStyle';
import Button from '../../styles/GlobalComponents/Button';
import {
  Section,
  SectionText,
  SectionTitle,
} from '../../styles/GlobalComponents/index';

const Hero = () => (
  <Section row nopadding>
    <LeftSection>
      <SectionTitle main center>
        Welcome to <br />
        My personal Portfolio
      </SectionTitle>
      <SectionText>
        I'm a full-stack developer with an eye for elegant, accessible
        applications. I build and ship responsive, progressive web apps end to
        end, from React and Next.js interfaces to the APIs and databases
        behind them.
      </SectionText>
      <Button
        onClick={() => {
          window.open('https:github.com/psalmseen', '_blank');
        }}
      >
        {' '}
        Learn more
      </Button>
    </LeftSection>
  </Section>
);

export default Hero;
