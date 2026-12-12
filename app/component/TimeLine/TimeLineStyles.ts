import styled from "styled-components";

export const Track = styled.ol`
  position: relative;
  list-style: none;
  margin: 3rem auto 2rem;
  padding: 0;
  width: 100%;
  max-width: 900px;
  &::before {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 50%;
    width: 2px;
    background: #2a3550;
    transform: translateX(-1px);
  }
  @media ${(props) => props.theme.breakpoints.md} {
    padding-left: 3.2rem;
    &::before {
      left: 0.8rem;
      transform: none;
    }
  }
`;

export const Entry = styled.li<{ $right: boolean }>`
  position: relative;
  display: flex;
  justify-content: ${(p) => (p.$right ? "flex-end" : "flex-start")};
  margin-bottom: 2rem;
  @media ${(props) => props.theme.breakpoints.md} {
    justify-content: flex-start;
  }
`;

export const Card = styled.div<{ $current: boolean }>`
  width: calc(50% - 2.8rem);
  background: #151d30;
  border: ${(p) => (p.$current ? "1px solid hsl(205.1,100%,36.1%)" : "1px solid #2a3550")};
  border-radius: 12px;
  padding: 1.4rem 1.8rem;
  text-align: left;
  @media ${(props) => props.theme.breakpoints.md} {
    width: 100%;
  }
`;

export const Year = styled.h4<{ $current: boolean }>`
  margin: 0 0 0.6rem;
  font-size: 1.4rem;
  font-weight: 500;
  letter-spacing: 1px;
  color: ${(p) => (p.$current ? "#9cc9e3" : "#d0bb57")};
`;

export const EntryText = styled.p`
  margin: 0;
  font-size: 1.6rem;
  line-height: 1.6;
  color: #c6d2e0;
`;

export const Dot = styled.span<{ $current: boolean }>`
  position: absolute;
  top: 1.8rem;
  left: 50%;
  width: 1.2rem;
  height: 1.2rem;
  border-radius: 50%;
  box-sizing: content-box;
  background: ${(p) => (p.$current ? "hsl(205.1,100%,36.1%)" : "#d0bb57")};
  border: 3px solid ${(p) => (p.$current ? "#9cc9e3" : "#0F1624")};
  transform: translateX(-50%);
  @media ${(props) => props.theme.breakpoints.md} {
    left: -2.4rem;
  }
`;
