"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  SectionDivider,
  SectionText,
  SectionTitle,
} from "@/app/styles/GlobalComponents";
import Accomplishments from "../Accomplishment/Accomplishment";
import { TimeLineData } from "../../constants/constants";
import {
  Pin,
  Sticky,
  Spacer,
  Below,
  Head,
  Viewport,
  Track,
  Fill,
  Entry,
  Card,
  Year,
  Dot,
  EntryText,
} from "./TimeLineStyles";

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

const TimeLine = () => {
  const pinRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const entryRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [activeCount, setActiveCount] = useState(1);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reduced) {
      setActiveCount(TimeLineData.length);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const pin = pinRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      const fill = fillRef.current;
      if (!pin || !viewport || !track || !fill) return;

      const sticky = stickyRef.current;
      if (!sticky) return;
      const scrollable = pin.offsetHeight - sticky.offsetHeight;
      const progress = clamp(
        -pin.getBoundingClientRect().top / scrollable,
        0,
        1,
      );

      const overflow = Math.max(0, track.offsetHeight - viewport.offsetHeight);
      const shift = progress * overflow;
      track.style.transform = `translateY(${-shift}px)`;

      const cursor = shift + viewport.offsetHeight * 0.85;
      fill.style.height = `${Math.min(cursor, track.offsetHeight)}px`;

      let count = 0;
      entryRefs.current.forEach((el) => {
        if (el && el.offsetTop + 24 <= cursor) count += 1;
      });
      setActiveCount(Math.max(1, count));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <>
      <Pin id="about" ref={pinRef}>
        <Sticky ref={stickyRef} $pinned={!reduced}>
          <Head>
            <SectionTitle>About Me</SectionTitle>
            <SectionText>
              I am a full-stack developer with over five years of professional
              experience, building web applications with React, Next.js,
              Node.js, Python and PostgreSQL.
            </SectionText>
          </Head>
          <Viewport ref={viewportRef} $pinned={!reduced}>
            <Track ref={trackRef}>
              <Fill ref={fillRef} $full={reduced} />
              {TimeLineData.map((item, index) => {
                const isLast = index === TimeLineData.length - 1;
                const active = index < activeCount;
                return (
                  <Entry
                    key={item.year}
                    ref={(el) => {
                      entryRefs.current[index] = el;
                    }}
                    $right={index % 2 === 1}
                    $active={active}
                  >
                    <Card $current={isLast && active}>
                      <Year $current={isLast}>
                        {item.year}
                        {isLast ? " · Now" : ""}
                      </Year>
                      <EntryText>{item.text}</EntryText>
                    </Card>
                    <Dot $current={isLast} $active={active} />
                  </Entry>
                );
              })}
            </Track>
          </Viewport>
          <SectionDivider />
          <Below>
            <Accomplishments />
          </Below>
        </Sticky>
        {!reduced && <Spacer $steps={TimeLineData.length} />}
      </Pin>
    </>
  );
};

export default TimeLine;
