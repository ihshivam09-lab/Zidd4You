"use client";

import "./style.css";
import WalletArt from './WalletArt';
function SectionInner(){return <main id="section"><section className="detail" aria-labelledby="section-title"><div className="panel"><WalletArt/></div><div className="copy"><h1 id="section-title">See Everything Clearly</h1><p>Alleviate all confusion with crystal clear breakdowns of your roadmaps and their respective grouping. Whether you have two roadmaps or two hundred, Zidd4You provides a birds eye view into your entire setup with unmatched clarity.</p></div></section></main>}


export default function App() {
  return (
    <div className="see-everything-clearly-root">
      <SectionInner />
    </div>
  );
}
