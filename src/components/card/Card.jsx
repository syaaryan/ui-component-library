import { useId } from "react";
import "./Card.css";
import Button from "../button/Button.jsx";

export default function Card({ title, description, cta }) {
  const uid = useId();
  const cardTitleId = `${uid}-card-title`;

  return (
    <div
      className="card"
      role="region"
      aria-labelledby={title ? cardTitleId : undefined}
    >
      {title && <h3 id={cardTitleId} className="card__title">{title}</h3>}
      {description && <p className="card__description">{description}</p>}
      {cta && (
        <div className="card__footer">
          <Button
            variant={cta.variant ?? "primary"}
            size={cta.size ?? "md"}
            onClick={cta.onClick}
            aria-label={cta.ariaLabel}
          >
            {cta.label}
          </Button>
        </div>
      )}
    </div>
  );
}