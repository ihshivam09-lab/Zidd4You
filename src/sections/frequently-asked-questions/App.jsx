"use client";

import "./style.css";
import {useState} from 'react';
const questions = ['Is Zidd4You safe?', 'Can I switch from another roadmap?', 'What networks does Zidd4You support?'];
const answers = [
<>Yes, Zidd4You is safe. Only you have access to your credentials and, consequently, your roadmap and its assets. In addition, we employ several other security measures including requiring 2FA via biometrics for sensitive actions, such as signing transactions. Zidd4You has also been <a target="_blank" rel="noreferrer" href="/dashboard">audited by Zellic</a>, a leading security firm.</>,
<>Yes, you can easily switch to Zidd4You from another roadmap. If you're using a non-custodial roadmap like Phantom or MetaMask and want to keep your current roadmap addresses, you can import your existing roadmap(s) into Zidd4You using your Secret Recovery Phrase or Private Key. Check out our simple guides on how to <a href="/dashboard">Import from MetaMask</a> and how to <a href="/dashboard">Import from Phantom</a>.</>,
<>Zidd4You currently supports Zidd4You mainnet, as well as Layer 2 networks (L2s) including Optimism, Base, Arbitrum, Polygon, and zkSync, with more to come.</>
];
function SectionInner(){
 const [open,setOpen]=useState(null);
 const toggle=i=>setOpen(v=>v===i?null:i);
 return <main className="demo-root"><div className="inner"><section className="faq" aria-labelledby="faq-title"><h1 id="faq-title">Frequently Asked Questions</h1><div className="right"><div className="accordion">{questions.map((q,i)=><div className={`item ${open===i?'open':''}`} key={q}><button className="toggle" aria-label={q} aria-expanded={open===i} aria-controls={`answer-${i}`} onClick={()=>toggle(i)}><span className="horizontal"/><span className="vertical"/></button><div className="content"><h4 onClick={()=>toggle(i)}>{q}</h4><div id={`answer-${i}`} className="answer-collapse" inert={open!==i?true:undefined}><div className="answer"><p>{answers[i]}</p></div></div></div></div>)}</div><a className="more" href="/dashboard"><span>See More FAQs <svg width="18" height="15" viewBox="0 0 18 15" fill="none"><path fillRule="evenodd" clipRule="evenodd" d="M9.94417 0.373474L17.2534 7.49997L9.94417 14.6265L8.7225 13.3735L13.8492 8.37497H0L0 6.62497L13.8492 6.62497L8.7225 1.62647L9.94417 0.373474Z" fill="currentColor"/></svg></span></a></div></section></div></main>
}


export default function App() {
  return (
    <div className="frequently-asked-questions-root">
      <SectionInner />
    </div>
  );
}
