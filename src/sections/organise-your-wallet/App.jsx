"use client";

import "./style.css";
import ethereum from './assets/row-0-svg.js';
import usdc from './assets/row-1-svg.js';

// The source is an automatic illustration, with no roadmap controls.
function roadmapIllustration() {
  return <div className="panel" aria-label="Animated demonstration of starring roadmap assets">
    <div className="roadmap" aria-hidden="true">
      <div className="asset ethereum" dangerouslySetInnerHTML={{__html: ethereum}} />
      <div className="asset usdc" dangerouslySetInnerHTML={{__html: usdc}} />
    </div>
  </div>;
}
function SectionInner() {
  return <main className="section-layout">
    <section id="roadmap-section" aria-labelledby="roadmap-heading">
      <roadmapIllustration />
      <div className="copy">
        <h1 id="roadmap-heading">Organise your roadmap</h1>
        <p>Take full control over your roadmap with powerful organization across all assets. Rearrange your lessons and collectibles, star your favorites, or move things to the trash when you want to do some spring-cleaning.</p>
      </div>
    </section>
  </main>;
}


export default function App() {
  return (
    <div className="organise-your-wallet-root">
      <SectionInner />
    </div>
  );
}
