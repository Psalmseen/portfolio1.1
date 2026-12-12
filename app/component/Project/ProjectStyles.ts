import styled from "styled-components";

export const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  display: block;
`;

export const ImgWrap = styled.div`
  overflow: hidden;
  height: 200px;
  background: #232a4d;
`;

export const GridContainer = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  padding: 3rem;
  column-gap: 2rem;
  row-gap: 3rem;
  align-items: stretch;
  @media ${(props) => props.theme.breakpoints.sm} {
    display: flex;
    flex-direction: column;
    padding: 2rem;
    padding-bottom: 0;
  }
`;

type CardProps = { $featured?: boolean };
export const BlogCard = styled.div<CardProps>`
  border-radius: 12px;
  border: 1px solid #2a3550;
  background: #151d30;
  overflow: hidden;
  text-align: center;
  display: flex;
  flex-direction: column;
  grid-column: ${(p) => (p.$featured ? '1 / -1' : 'auto')};
  ${(p) =>
    p.$featured &&
    `
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    & > div:first-child { height: 100%; min-height: 260px; }
    & img { object-fit: contain; background: #1a1f33; }
  `}
  @media ${(props) => props.theme.breakpoints.md} {
    display: flex;
    flex-direction: column;
  }
`;

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.5rem 0 0.5rem;
`;

export const Badge = styled.span`
  align-self: center;
  background: #d0bb57;
  color: #2b2508;
  font-size: 1.2rem;
  padding: 2px 10px;
  border-radius: 4px;
`;
export const TitleContent = styled.div`
  text-align: center;
  z-index: 20;
  width: 100%;
`;
type HeaderThreeProps = {
  title?: boolean;
};
export const HeaderThree = styled.h3<HeaderThreeProps>`
  font-weight: 500;
  letter-spacing: 2px;
  color: #9cc9e3;
  padding: 0.5rem 0;
  font-size: ${(props) => (props.title ? "2.6rem" : "2rem")};
`;

export const Hr = styled.hr`
  width: 50px;
  height: 3px;
  margin: 20px auto;
  border: 0;
  background: #d0bb57;
`;

export const Intro = styled.div`
  width: 170px;
  margin: 0 auto;
  color: #dce3e7;
  font-family: "Droid Serif", serif;
  font-size: 13px;
  font-style: italic;
  line-height: 18px;
`;

export const CardInfo = styled.p`
  width: 100%;
  padding: 0 2rem;
  flex: 1;
  color: #e4e6e7;
  font-style: 2rem;
  line-height: 24px;
  text-align: center;
  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 0.3rem;
  }
`;

export const UtilityList = styled.ul`
  list-style-type: none;
  padding: 0;
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin: 1.5rem 0;
`;

export const ExternalLinks = styled.a<{ $secondary?: boolean }>`
  color: #e8eef5;
  font-size: 1.5rem;
  padding: 0.8rem 1.6rem;
  background: ${(p) => (p.$secondary ? 'transparent' : 'hsl(205.1,100%,36.1%)')};
  border: 1px solid ${(p) => (p.$secondary ? '#3a4770' : 'hsl(205.1,100%,36.1%)')};
  border-radius: 8px;
  transition: 0.3s;
  &:hover {
    background: ${(p) => (p.$secondary ? '#232a4d' : 'hsl(205.1,100%,30%)')};
  }
`;

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 1.5rem 2rem 0;
  gap: 0.8rem;
  list-style: none;
`;
export const Tag = styled.li`
  color: #c6d2e0;
  font-size: 1.2rem;
  border: 1px solid #3a4770;
  border-radius: 999px;
  padding: 2px 10px;
`;

export const ToggleWrap = styled.div`
  display: flex;
  justify-content: center;
  padding: 0 2rem 3rem;
`;

export const ToggleButton = styled.button`
  color: #e8eef5;
  font-size: 1.5rem;
  font-family: inherit;
  padding: 0.8rem 2rem;
  background: transparent;
  border: 1px solid #3a4770;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;
  &:hover {
    background: #232a4d;
  }
`;
