import Nav from '../components/Nav';
import LogoScene from '../components/LogoScene';
import District from '../components/District';

export default function Home() {
  return (
    <main>
      <Nav />
      <section id="home" className="landing">
        <LogoScene />
        <div className="landing-caption">
          <div className="title">
            {'Indian Digital Gaming Society'.split(' ').map((w, i) => (
              <span key={i}>{w}&nbsp;</span>
            ))}
          </div>
          <div className="sub">People · Policy · Possibilities · Play</div>
        </div>
        <div className="scroll-cue">Scroll</div>
      </section>

      <District id="people" slug="people" number="01" title="People" align="left"
        lede="The studios, athletes, educators and creators who make Indian digital gaming — the first district you meet because every other one starts with them." />
      <District id="policy" slug="policy" number="02" title="Policy" align="right"
        lede="The frameworks, position papers and consultations that shape the sector — our standing contribution to how India governs digital gaming." />
      <District id="possibilities" slug="possibilities" number="03" title="Possibilities" align="left"
        lede="Research, grants, pathways and the long horizon — the work we back today because the gaming India has in a decade depends on it." />
      <District id="play" slug="play" number="04" title="Play" align="centre"
        lede="Arenas, leagues, events and the living culture of play — where everything the other three districts do finally meets the public." />

      <footer className="footer">
        <div className="page">
          <p>Indian Digital Gaming Society · gamingsociety.in</p>
          <p style={{ fontSize: 12, color: 'var(--ink-40)' }}>
            <a href="/contact">Contact</a> &nbsp;·&nbsp;
            <a href="/membership">Become A Member</a>
          </p>
        </div>
      </footer>
    </main>
  );
}
