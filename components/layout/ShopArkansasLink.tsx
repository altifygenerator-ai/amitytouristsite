"use client";

import { track } from "@vercel/analytics";

export const SHOP_ARKANSAS_URL = "https://natural-state-illustrated.printify.me/";

type Props = {
  placement: "desktop_nav" | "mobile_nav" | "footer";
  className?: string;
  onClick?: () => void;
};

export default function ShopArkansasLink({ placement, className, onClick }: Props) {
  const recordClick = () => {
    try {
      track("shop_arkansas_click", { site: "amity", placement });
    } catch {
      // Analytics is optional; it must never interfere with shopping.
    }
  };

  return (
    <a
      href={SHOP_ARKANSAS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => { recordClick(); onClick?.(); }}
      onAuxClick={(event) => { if (event.button === 1) recordClick(); }}
    >
      Shop Arkansas
    </a>
  );
}
