import styled from "styled-components";

/* Tall wrapper: the extra height is the scroll distance the timeline plays over. */
export const Pin = styled.section`
  position: relative;
  margin: 0 auto;
  max-width: 1040px;
  box-sizing: content-box;
  padding: 0 48px;
  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 0 16px;
    width: calc(100vw - 32px);
  }
`;

export const Sticky = styled.div<{ $pinned: boolean }>`
  position: ${(p) => (p.$pinned ? "sticky" : "static")};
  top: 0;
  display: flex;
  flex-direction: column;
  padding-top: clamp(24px, 6vh, 56px);
  box-sizing: border-box;
`;

/* Scroll distance the timeline plays over while the block stays pinned. */
export const Spacer = styled.div<{ $steps: number }>`
  height: ${(p) => p.$steps * 30}vh;
`;

/* Sits under the timeline and peeks into view while it plays. */
export const Below = styled.div`
  margin: 0 -48px;
  @media ${(props) => props.theme.breakpoints.sm} {
    margin: 0 -16px;
  }
`;

export const Head = styled.div`
  flex: none;
`;

export const Viewport = styled.div<{ $pinned: boolean }>`
  position: relative;
  width: 100%;
  max-width: 900px;
  margin: 1.5rem auto 0;
  overflow: hidden;
  flex: none;
  height: ${(p) =>
    p.$pinned ? "clamp(300px, calc(100vh - 480px), 520px)" : "auto"};
  ${(p) =>
    p.$pinned &&
    `
    -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 8%, #000 88%, transparent 100%);
    mask-image: linear-gradient(to bottom, transparent 0, #000 8%, #000 88%, transparent 100%);
  `}
`;

export const Track = styled.ol`
  position: relative;
  list-style: none;
  margin: 0;
  padding: 1rem 0 2rem;
  will-change: transform;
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

export const Fill = styled.div<{ $full: boolean }>`
  position: absolute;
  top: 0;
  left: 50%;
  width: 2px;
  transform: translateX(-1px);
  height: ${(p) => (p.$full ? "100%" : "0")};
  background: linear-gradient(to bottom, #d0bb57, hsl(205.1, 100%, 45%));
  z-index: 1;
  @media ${(props) => props.theme.breakpoints.md} {
    left: 0.8rem;
    transform: none;
  }
`;

export const Entry = styled.li<{ $right: boolean; $active: boolean }>`
  position: relative;
  display: flex;
  justify-content: ${(p) => (p.$right ? "flex-end" : "flex-start")};
  margin-bottom: 1.6rem;
  opacity: ${(p) => (p.$active ? 1 : 0.18)};
  transform: ${(p) =>
    p.$active
      ? "translateX(0)"
      : p.$right
        ? "translateX(28px)"
        : "translateX(-28px)"};
  transition:
    opacity 0.6s ease,
    transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
  @media ${(props) => props.theme.breakpoints.md} {
    justify-content: flex-start;
    transform: ${(p) => (p.$active ? "translateX(0)" : "translateX(20px)")};
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

export const Card = styled.div<{ $current: boolean }>`
  width: calc(50% - 2.8rem);
  background: #151d30;
  border: ${(p) =>
    p.$current ? "1px solid hsl(205.1,100%,36.1%)" : "1px solid #2a3550"};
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

export const Dot = styled.span<{ $current: boolean; $active: boolean }>`
  position: absolute;
  z-index: 2;
  top: 1.8rem;
  left: 50%;
  width: 1.2rem;
  height: 1.2rem;
  border-radius: 50%;
  box-sizing: content-box;
  background: ${(p) => (p.$current ? "hsl(205.1,100%,36.1%)" : "#d0bb57")};
  border: 3px solid ${(p) => (p.$current ? "#9cc9e3" : "#0F1624")};
  transform: translateX(-50%) scale(${(p) => (p.$active ? 1 : 0.4)});
  transition: transform 0.5s cubic-bezier(0.3, 1.6, 0.5, 1);
  @media ${(props) => props.theme.breakpoints.md} {
    left: -2.4rem;
    transform: scale(${(p) => (p.$active ? 1 : 0.4)});
  }
`;
