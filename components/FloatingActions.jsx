"use client";

import { useEffect, useState } from "react";
import { ChevronUp, MessageCircle } from "lucide-react";
import { company } from "@/lib/data";

/** WhatsApp shortcut plus a back-to-top button once the reader is deep enough. */
export default function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Clear of the iPhone home indicator, and 44px square - Apple's minimum
  // comfortable target.
  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex flex-col items-center gap-2.5">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`grid h-11 w-11 place-items-center border border-rule bg-paper text-ink transition-all hover:border-ink ${
          show ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-label="Back to top"
        aria-hidden={!show}
        tabIndex={show ? 0 : -1}
      >
        <ChevronUp className="h-5 w-5" aria-hidden="true" />
      </button>

      <a
        href={`https://wa.me/${company.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="grid h-11 w-11 place-items-center bg-ink text-white transition-colors hover:bg-primary-600"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}
