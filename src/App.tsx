import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { cards } from "./content";
import type { CardContent, ProfileCard } from "./content";

function PetalField() {
  const petals = useMemo(
    () =>
      Array.from({ length: 50 }, (_, index) => {
        const fall = 18 + (index % 7) * 2;
        const sway = 5 + (index % 5);

        return {
          left: `${2 + ((index * 37) % 96)}%`,
          animationDuration: `${fall}s, ${sway}s`,
          animationDelay: `${-(index * 1.7)}s, ${-(index * 0.9)}s`,
        };
      }),
    [],
  );

  return (
    <div className="petal-field" aria-hidden="true">
      {petals.map((style, index) => (
        <span className="petal" style={style} key={index} />
      ))}
    </div>
  );
}

function CardDetails({ content }: { content: CardContent }) {
  if (content.type === "list") {
    return (
      <ul className="fragment-list">
        {content.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (content.type === "gallery") {
    return (
      <>
        <div className="image-grid">
          {content.items.map((item) => (
            <figure key={item.src}>
              <img
                className={[
                  item.placeholder ? "picture-placeholder" : "",
                  item.poster ? "poster-placeholder" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                src={item.src}
                alt={item.alt}
              />
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
        {content.note && <p className="modal-note">{content.note}</p>}
      </>
    );
  }

  return (
    <div className="swatch-grid">
      {content.items.map((swatch) => (
        <div
          className={`swatch${swatch.dark ? " dark" : ""}`}
          style={{ background: swatch.color } as CSSProperties}
          key={swatch.name}
        >
          {swatch.name}
        </div>
      ))}
    </div>
  );
}

function Modal({
  card,
  onClose,
}: {
  card: ProfileCard | null;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!card) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.classList.add("modal-open");
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("modal-open");
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [card, onClose]);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      className={`modal${card ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-hidden={!card}
      onClick={handleBackdropClick}
    >
      <div className="modal-panel" role="document">
        <button
          className="close"
          type="button"
          aria-label="Close popup"
          onClick={onClose}
          ref={closeButtonRef}
        >
          &times;
        </button>
        {card && (
          <div className="modal-content">
            <div className="modal-kicker">
              {String(cards.indexOf(card) + 1).padStart(2, "0")} / {card.title}
            </div>
            <h2 id="modal-title">{card.title}</h2>
            <CardDetails content={card.content} />
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [selectedCard, setSelectedCard] = useState<ProfileCard | null>(null);

  return (
    <>
      <PetalField />
      <div className="page-shell">
        <header>
          <div className="wordmark">Hi Emarie! :D</div>
          <div className="header-mark" aria-hidden="true" />
        </header>
        <main>
          <section className="hero">
            <div className="eyebrow">
              Here's a small compilation for you to know more about me {"<3"}
            </div>
            <h1>Welcome to my space.</h1>
            <p className="hero-copy">
              These are the few things I like, places I want to go, and details
              that make up who I am.
            </p>
          </section>
          <section aria-labelledby="feed-title">
            <div className="feed-heading">
              <h2 id="feed-title">all about me!</h2>
              <span>{cards.length} notes</span>
            </div>
            <div className="grid">
              {cards.map((card, index) => (
                <button
                  className="card"
                  type="button"
                  key={card.title}
                  onClick={() => setSelectedCard(card)}
                  aria-haspopup="dialog"
                >
                  <span className="card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="card-title">{card.title}</span>
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              ))}
            </div>
          </section>
        </main>
        <footer>Made just for you :D</footer>
      </div>
      <Modal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </>
  );
}
