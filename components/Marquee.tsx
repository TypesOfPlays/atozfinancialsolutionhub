import s from "./Marquee.module.css";

/**
 * A horizontal passage between chapters. The run is duplicated once and the
 * track translates exactly -50%, which is what makes the loop seamless.
 */
export default function Marquee({ words }: { words: readonly string[] }) {
  const run = (
    <span className={s.run} aria-hidden="true">
      {words.map((w, i) => (
        <span className={s.word} key={`${w}-${i}`}>
          {w}
          <span className={s.dot} />
        </span>
      ))}
    </span>
  );

  return (
    <div className={s.band}>
      <div className={s.track}>
        {run}
        {run}
      </div>
      <span className="sr">{words.join(". ")}.</span>
    </div>
  );
}
