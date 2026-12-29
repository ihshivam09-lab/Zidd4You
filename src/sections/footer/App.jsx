"use client";

import "./style.css";
import Link from "next/link";
import { ZiddLogoMark } from "@/components/landing/ZiddLogoMark";

const groups = [
  [
    "Platform",
    [
      ["Command Dashboard", "/dashboard"],
      ["Skill Onboarding", "/onboarding"],
      ["Curriculum Roadmap", "/roadmap"],
      ["Verified Portfolio", "/u/shivam"],
    ],
  ],
  [
    "Business & Plans",
    [
      ["Client CRM Suite", "/business/crm"],
      ["AI Lead Assistant", "/business/assistant"],
      ["Pricing Plans", "/pricing"],
      ["Contact Support", "/contact"],
    ],
  ],
  [
    "Legal",
    [
      ["Privacy Policy", "/privacy-policy"],
      ["Terms of Service", "/terms"],
      ["Refund Policy", "/refund-policy"],
    ],
  ],
];

export default function App() {
  return (
    <div className="footer-root">
      <div className="section-container">
        <footer>
          <div className="footer-inner">
            <Link href="/" className="inline-flex items-center gap-2.5 text-lg font-extrabold text-[#14141F]">
              <ZiddLogoMark size={32} />
              <span>Zidd4You</span>
            </Link>
            <nav aria-label="Footer">
              <ul>
                {groups.map(([title, links]) => (
                  <li key={title}>
                    <h5>{title}</h5>
                    <ul>
                      {links.map(([label, href]) => (
                        <li key={label}>
                          <Link href={href}>
                            <span>{label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="footer-info">
            <p>© 2026 Zidd4You (zidd4you.com). All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
