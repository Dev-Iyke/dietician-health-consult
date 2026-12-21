"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { ExternalLink, LoaderCircle } from "lucide-react";
import { FadeIn } from "@/components/fade-in";
import { siteContent } from "@/content/site";

type EmbedState = "loading" | "ready" | "error";
const MIN_READY_EMBED_HEIGHT = 1000;

export function CalendlyDiscoveryCall() {
  const [embedState, setEmbedState] = useState<EmbedState>("loading");
  const [embedHeight, setEmbedHeight] = useState(280);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setEmbedHeight(240);
      setEmbedState("error");
    }, 30000);

    function handleCalendlyMessage(event: MessageEvent) {
      if (event.origin !== "https://calendly.com") return;
      if (typeof event.data?.event !== "string") return;
      if (!event.data.event.startsWith("calendly.")) return;

      let reportedHeight = MIN_READY_EMBED_HEIGHT;
      if (event.data.event === "calendly.page_height") {
        const height = event.data.payload?.height;
        if (typeof height === "string" && /^\d+(?:\.\d+)?px$/.test(height)) {
          reportedHeight = Number.parseFloat(height);
        }
      }

      setEmbedHeight((current) =>
        Math.max(current, MIN_READY_EMBED_HEIGHT, reportedHeight),
      );
      setEmbedState("ready");
      window.clearTimeout(timeout);
    }

    window.addEventListener("message", handleCalendlyMessage);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("message", handleCalendlyMessage);
    };
  }, []);

  return (
    <section
      id="discovery-call"
      aria-labelledby="discovery-call-title"
      className="scroll-mt-20 border-t border-burgundy/10 bg-cream"
    >
      <div className="mx-auto w-[calc(100%-2rem)] max-w-[1320px] py-16 sm:w-[calc(100%-4rem)] sm:py-20 lg:py-24">
        <FadeIn>
          <div className="mx-auto max-w-[800px] text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy sm:text-sm">
              {siteContent.discoveryCall.eyebrow}
            </p>
            <h2
              id="discovery-call-title"
              className="font-display text-4xl leading-[1.08] tracking-[-0.035em] text-burgundy-dark sm:text-5xl"
            >
              {siteContent.discoveryCall.title}
            </h2>
            <p className="mx-auto mt-5 max-w-[670px] text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
              {siteContent.discoveryCall.calendlyDescription}
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="mx-auto mt-8 max-w-[1080px] sm:mt-10">
            <div
              className="relative bg-cream"
              aria-busy={embedState === "loading"}
            >
              <div
                className="calendly-inline-widget min-w-[320px] w-full"
                data-url={siteContent.calendlyUrl}
                style={{ height: `${embedHeight}px` }}
              />

              {embedState === "loading" ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="absolute inset-0 z-10 flex flex-col items-center justify-start gap-4 bg-cream px-6 pt-10 text-center sm:pt-14"
                >
                  <LoaderCircle
                    aria-hidden="true"
                    className="size-9 animate-spin text-burgundy motion-reduce:animate-none"
                  />
                  <p className="text-sm font-medium text-burgundy-dark">
                    Loading the booking calendar…
                  </p>
                </div>
              ) : null}

              {embedState === "error" ? (
                <div
                  role="alert"
                  className="absolute inset-0 z-10 flex flex-col items-center justify-start bg-[#fcf6f4] px-6 pt-10 text-center sm:pt-14"
                >
                  <p className="font-display text-2xl text-burgundy-dark">
                    The booking calendar didn’t load.
                  </p>
                  <p className="mt-3 max-w-md text-sm leading-6 text-stone-700">
                    You can open Calendly directly to view available times and
                    complete your booking.
                  </p>
                  <a
                    href={siteContent.calendlyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 bg-burgundy px-5 text-sm font-medium text-white transition-colors hover:bg-burgundy-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-burgundy"
                  >
                    Open Calendly <ExternalLink aria-hidden="true" size={16} />
                  </a>
                </div>
              ) : null}
            </div>

            <Script
              src="https://assets.calendly.com/assets/external/widget.js"
              strategy="afterInteractive"
              onError={() => {
                setEmbedHeight(240);
                setEmbedState("error");
              }}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
