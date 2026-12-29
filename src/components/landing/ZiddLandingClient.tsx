"use client";

import dynamic from "next/dynamic";

const S01 = dynamic(() => import("@/sections/navigation-and-wallet-hero/App"), { ssr: false });
const S02 = dynamic(() => import("@/sections/explore-ethereum/App"), { ssr: false });
const S03 = dynamic(() => import("@/sections/send-receive-and-swap/App"), { ssr: false });
const S04 = dynamic(() => import("@/sections/wallet-capabilities/App"), { ssr: false });
const S05 = dynamic(() => import("@/sections/nft-experience/App"), { ssr: false });
const S06 = dynamic(() => import("@/sections/watch-wallets/App"), { ssr: false });
const S07 = dynamic(() => import("@/sections/understand-wallet-activity/App"), { ssr: false });
const S08 = dynamic(() => import("@/sections/wallet-security/App"), { ssr: false });
const S09 = dynamic(() => import("@/sections/onboarding-and-wallet/App"), { ssr: false });
const S10 = dynamic(() => import("@/sections/latest-from-family/App"), { ssr: false });
const S11 = dynamic(() => import("@/sections/details-and-real-time/App"), { ssr: false });
const S12 = dynamic(() => import("@/sections/protect-your-assets/App"), { ssr: false });
const S13 = dynamic(() => import("@/sections/organise-your-wallet/App"), { ssr: false });
const S14 = dynamic(() => import("@/sections/see-everything-clearly/App"), { ssr: false });
const S15 = dynamic(() => import("@/sections/friends-of-family/App"), { ssr: false });
const S16 = dynamic(() => import("@/sections/frequently-asked-questions/App"), { ssr: false });
const S17 = dynamic(() => import("@/sections/explore-family-download-call/App"), { ssr: false });
const S18 = dynamic(() => import("@/sections/footer/App"), { ssr: false });

export function ZiddLandingClient() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#14141F]">
      <S01 />
      <div id="roadmaps"><S02 /></div>
      <div id="focus-lock"><S03 /></div>
      <S04 />
      <div id="mastery-gate"><S05 /></div>
      <S06 />
      <S07 />
      <S08 />
      <S09 />
      <S10 />
      <S11 />
      <S12 />
      <S13 />
      <div id="business"><S14 /></div>
      <S15 />
      <S16 />
      <S17 />
      <S18 />
    </div>
  );
}
