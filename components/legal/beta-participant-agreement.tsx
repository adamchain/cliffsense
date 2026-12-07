"use client";

import { useEffect, useRef, useState } from "react";
import {
  BETA_AGREEMENT_SECTIONS,
  BETA_AGREEMENT_UNDERSTANDINGS,
  BETA_AGREEMENT_VERSION,
} from "@/lib/legal/beta-participant-agreement";
import "./beta-participant-agreement.css";

export function BetaParticipantAgreement({ onReachedEnd }: { onReachedEnd: (reached: boolean) => void }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const onReachedEndRef = useRef(onReachedEnd);
  const [reached, setReached] = useState(false);
  onReachedEndRef.current = onReachedEnd;

  useEffect(() => {
    const root = scrollerRef.current;
    const end = endRef.current;
    if (!root || !end) return;
    const mark = () => {
      setReached(true);
      onReachedEndRef.current(true);
    };
    const atEnd = () => root.scrollTop + root.clientHeight >= root.scrollHeight - 24;
    if (atEnd()) {
      mark();
      return;
    }
    const onScroll = () => {
      if (atEnd()) mark();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) mark();
      },
      { root, threshold: 0.6 },
    );
    observer.observe(end);
    root.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="beta-contract-wrap">
      <div
        ref={scrollerRef}
        className="beta-contract"
        tabIndex={0}
        aria-label="Beta Participant Agreement and Privacy Notice"
      >
        <p className="beta-contract-kicker">Revised December 5, 2026</p>
        <h2>Beta Participant Agreement and Privacy Notice</h2>
        <p className="beta-contract-short">
          Short version: This is a test (“beta”) of a new tool. It can be wrong. It does not replace official notices or professional advice. You stay in charge of your benefits. We use safeguards to protect your information and will never sell it. You can leave any time.
        </p>
        <p>
          This agreement is between P3 Development Partners LLC, doing business as Bene-Watch (“Bene-Watch,” “we,” “us,” or “our”), and the person signing below, either for themselves or for an identified beneficiary within the signer’s legal authority (“you”). It covers voluntary participation in the Bene-Watch beta. Please ask us to explain anything, or have someone you trust read it with you.
        </p>
        {BETA_AGREEMENT_SECTIONS.map((section) => (
          <section key={section.title}>
            <h3>{section.title}</h3>
            {section.blocks.map((block, index) =>
              block.kind === "p" ? (
                <p key={index}>{block.text}</p>
              ) : (
                <ul key={index}>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ),
            )}
          </section>
        ))}
        <section>
          <h3>What I understand by signing</h3>
          <ul>
            {BETA_AGREEMENT_UNDERSTANDINGS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="beta-contract-note">
            Version {BETA_AGREEMENT_VERSION}. By affirmatively accepting this agreement and typing your name as your electronic signature, you agree to its terms. A helper without authority may assist but may not accept for the participant.
          </p>
        </section>
        <div ref={endRef} className="beta-contract-end" />
      </div>
      <p className="beta-contract-gate" role="status">
        {reached ? "You have reached the end. You can sign." : "Scroll to the end of the agreement before you sign."}
      </p>
    </div>
  );
}
