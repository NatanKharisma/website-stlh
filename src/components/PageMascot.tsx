/* Hallmark - component: floating Wizard mascot - genre: playful - theme: Smart Tree Learning House custom - states: gaze directions and boop reactions - v2.3.0 */
import { Mascot } from "page-mascot";
import { useEffect, useRef, useState } from "react";

type PageMascotProps = {
  onTrial: () => void;
};

const EXPRESSION_EVERY_MS = 10_000;
const BUBBLE_VISIBLE_MS = 4_800;
const BUBBLE_WORDS = ["Hubungi", "disini!!"];

function PageMascot({ onTrial }: PageMascotProps) {
  const widgetRef = useRef<HTMLDivElement>(null);
  const autoClickRef = useRef(false);
  const [bubbleKey, setBubbleKey] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(false);

  // Every 10 seconds the mascot makes an expression and the bubble text appears.
  useEffect(() => {
    let hideTimer: number | undefined;
    const id = window.setInterval(() => {
      const button = widgetRef.current?.querySelector("button");
      if (button) {
        autoClickRef.current = true;
        button.click();
        autoClickRef.current = false;
      }
      setBubbleKey((key) => key + 1);
      setBubbleVisible(true);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setBubbleVisible(false), BUBBLE_VISIBLE_MS);
    }, EXPRESSION_EVERY_MS);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(hideTimer);
    };
  }, []);

  function handleClick() {
    // Ignore the synthetic click used to trigger the automatic expression.
    if (autoClickRef.current) return;
    onTrial();
  }

  return (
    <div className="page-mascot-widget" ref={widgetRef} onClick={handleClick}>
      {bubbleVisible && (
        <div className="mascot-bubble" key={bubbleKey} role="status">
          <span className="mascot-bubble-text" aria-label={BUBBLE_WORDS.join(" ")}>
            {BUBBLE_WORDS.map((word, index) => (
              <span className="mascot-bubble-word keep-motion" key={word} style={{ animationDelay: `${index * 0.6}s` }} aria-hidden="true">
                {word.replace(/!+$/, "")}
                {/!+$/.test(word) && <span className="mascot-bubble-excl">{word.match(/!+$/)?.[0]}</span>}
              </span>
            ))}
          </span>
        </div>
      )}
      <Mascot
        directions={`${import.meta.env.BASE_URL}mascots/wizard-directions.webp`}
        reactions={`${import.meta.env.BASE_URL}mascots/wizard-reactions.webp`}
        size={72}
        label="Wizard"
        className="page-mascot-character"
      />
    </div>
  );
}

export default PageMascot;
