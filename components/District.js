export default function District({ id, slug, number, title, lede, align = 'left' }) {
  return (
    <section id={id} className={`district district--${slug} district--${align}`}>
      <div className="page">
        <div className="district-text">
          <div className="district-eyebrow">
            <span className="dot" />
            <span>{number} The District Of {title}</span>
          </div>
          <h2>{title}</h2>
          <p>{lede}</p>
        </div>
      </div>
      <div className="scene-frame" />
    </section>
  );
}
