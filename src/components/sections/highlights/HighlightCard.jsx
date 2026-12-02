import { memo, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { themeConfig } from "../../../config/themeConfig";
import "./HighlightCard.css";

const HighlightCard = memo(function HighlightCard({ card, image, isActive, floatDelay = 0 }) {
  const { fonts } = themeConfig;
  const surfaceRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch" || !surfaceRef.current) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const surface = surfaceRef.current;

    surface.style.setProperty("--highlight-card-tilt-x", `${((0.5 - y) * 9).toFixed(2)}deg`);
    surface.style.setProperty("--highlight-card-tilt-y", `${((x - 0.5) * 12).toFixed(2)}deg`);
    surface.classList.add("is-tilting");
  };

  const handlePointerLeave = () => {
    if (!surfaceRef.current) return;

    surfaceRef.current.style.setProperty("--highlight-card-tilt-x", "0deg");
    surfaceRef.current.style.setProperty("--highlight-card-tilt-y", "0deg");
    surfaceRef.current.classList.remove("is-tilting");
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.975 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="highlight-card-reveal relative w-[82vw] sm:w-[480px] md:w-[540px] lg:w-[580px] h-[330px] sm:h-[365px] md:h-[390px] shrink-0 select-none"
    >
      <div
        className="highlight-card-float"
        style={{ animationDelay: `-${(floatDelay % 7) * 0.65}s` }}
      >
        <div
          ref={surfaceRef}
          className={`highlight-card__surface relative w-full h-full rounded-3xl overflow-hidden ${
            isActive ? "is-active opacity-100" : "opacity-65"
          }`}
          style={{ "--highlight-card-scale": isActive ? 1 : 0.93 }}
        >
          <img
            src={image}
            alt={card.title}
            draggable={false}
            className="highlight-card__image w-full h-full object-cover object-center"
          />
          <div className="highlight-card__tag absolute top-5 left-5 z-10">
            <span
              className="inline-block px-3.5 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/25 text-white text-[10px] tracking-[0.25em] font-medium uppercase"
              style={{ fontFamily: fonts.subHeading }}
            >
              {card.tag}
            </span>
          </div>
          <div className="highlight-card__shade absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
          <div
            className={`highlight-card__inactive-shade absolute inset-0 bg-white/10 transition-opacity duration-700 pointer-events-none z-20 ${
              isActive ? "opacity-0" : "opacity-100"
            }`}
          />
          <div className="highlight-card__content absolute bottom-0 left-0 right-0 p-6 sm:p-8 z-10 flex flex-col items-start text-left">
            <h3
              className="text-2xl sm:text-3xl md:text-[32px] text-white font-normal uppercase tracking-[0.03em] drop-shadow-md leading-tight"
              style={{ fontFamily: fonts.heading }}
            >
              {card.title}
            </h3>
            <p
              className="mt-2.5 text-xs sm:text-[13px] text-white/90 font-normal leading-relaxed max-w-lg line-clamp-2 drop-shadow"
              style={{ fontFamily: fonts.body }}
            >
              {card.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default HighlightCard;
