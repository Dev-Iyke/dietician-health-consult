import { AlertCircle, ArrowUpRight, Check, Clock3 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/Button";
import { FadeIn } from "@/components/fade-in";
import { siteContent } from "@/content/site";

export function Packages() {
  const comparisonOptions = [
    {
      name: "Standalone meal plan",
      price: siteContent.standaloneMealPlan.price,
    },
    ...siteContent.packages.map((program) => ({
      name: program.name,
      price: program.price,
    })),
  ];

  return (
    <section
      id="packages"
      aria-labelledby="packages-title"
      className="scroll-mt-20 border-t border-burgundy/10 bg-white"
    >
      <div className="mx-auto w-[calc(100%-2rem)] max-w-[1320px] py-16 sm:w-[calc(100%-4rem)] sm:py-20 lg:py-24">
        <FadeIn>
          <div className="mx-auto max-w-[820px] text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-burgundy sm:text-sm">
              {siteContent.packageSection.eyebrow}
            </p>
            <h2
              id="packages-title"
              className="font-display text-4xl leading-[1.08] tracking-[-0.035em] text-burgundy-dark sm:text-5xl"
            >
              {siteContent.packageSection.title}
            </h2>
            <p className="mx-auto mt-5 max-w-[680px] text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">
              {siteContent.packageSection.description}
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid items-stretch gap-5 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {siteContent.packages.map((program) => {
            const featured = "featured" in program && program.featured;

            return (
              <div key={program.name}>
                <FadeIn className="h-full w-full">
                  <article
                    className={`flex h-full flex-col rounded-lg border p-4 shadow-[0_14px_38px_-32px_rgba(75,20,43,0.65)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_24px_45px_-26px_rgba(75,20,43,0.35)] motion-reduce:transform-none motion-reduce:transition-none sm:rounded-xl sm:p-7 ${featured ? "border-burgundy-dark bg-burgundy-dark text-white" : "border-burgundy/15 bg-cream text-burgundy-dark"}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p
                          className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${featured ? "text-white/65" : "text-stone-500"}`}
                        >
                          {featured
                            ? "Best value package"
                            : "Nutrition program"}
                        </p>
                        <h3 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">
                          {program.name}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 border px-2.5 py-1.5 text-xs ${featured ? "border-white/25 bg-white/10 text-white/90" : "border-burgundy/15 bg-white/70 text-burgundy-dark"}`}
                      >
                        <Clock3 aria-hidden="true" size={14} />
                        {program.duration}
                      </span>
                    </div>

                    <div
                      className={`mt-6 border-t pt-5 ${featured ? "border-white/20" : "border-burgundy/15"}`}
                    >
                      <p className="font-display text-4xl leading-none sm:text-5xl">
                        {program.price}
                      </p>
                    </div>

                    <p
                      className={`mt-4 text-sm leading-6 ${featured ? "text-white/80" : "text-stone-700"}`}
                    >
                      {program.description}
                    </p>

                    <p
                      className={`mt-4 border-l-2 pl-3 text-sm leading-6 ${featured ? "border-white/50 text-white/80" : "border-burgundy/40 text-stone-700"}`}
                    >
                      <span className="font-semibold">Best for: </span>
                      {program.bestFor}
                    </p>

                    <div className="mt-6">
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-[0.15em] ${featured ? "text-white/65" : "text-stone-500"}`}
                      >
                        What’s included
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {program.includes.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-2.5 text-sm leading-5 ${featured ? "text-white/90" : "text-stone-700"}`}
                          >
                            <Check
                              aria-hidden="true"
                              size={16}
                              className={`mt-0.5 shrink-0 ${featured ? "text-[#f1c7d0]" : "text-burgundy"}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto pt-7">
                      <Button
                        className="w-full"
                        href={siteContent.bookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant={featured ? "secondary" : "outline"}
                        icon={<ArrowUpRight aria-hidden="true" size={16} />}
                      >
                        Book {program.name}
                      </Button>
                    </div>
                  </article>
                </FadeIn>
              </div>
            );
          })}
        </div>

        <FadeIn>
          <article className="relative mt-8 overflow-hidden rounded-xl border border-burgundy/15 bg-[#f8f3ed] shadow-[0_18px_45px_-38px_rgba(75,20,43,0.65)] sm:mt-10">
            <div className="grid gap-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12 lg:p-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-burgundy sm:text-sm">
                  {siteContent.standaloneMealPlan.eyebrow}
                </p>
                <div className="mt-3">
                  <h3 className="max-w-[700px] font-display text-3xl leading-tight tracking-[-0.025em] text-burgundy-dark sm:text-4xl">
                    {siteContent.standaloneMealPlan.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-6 text-stone-700 sm:max-w-[850px] sm:text-base sm:leading-7">
                  {siteContent.standaloneMealPlan.description}
                </p>
                <p className="mt-4 border-l-2 border-burgundy/40 pl-3 text-sm leading-6 text-stone-700">
                  <span className="font-semibold text-burgundy-dark">
                    Best suited for:{" "}
                  </span>
                  {siteContent.standaloneMealPlan.bestFor}
                </p>
                {/* <p className="mt-2 flex items-center gap-2 text-sm font-medium text-burgundy-dark">
                  <Clock3 aria-hidden="true" size={16} />
                  {siteContent.standaloneMealPlan.duration}
                </p> */}

                <ul className="mt-5 grid gap-3 sm:grid-cols-3 sm:gap-4">
                  {siteContent.standaloneMealPlan.includes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-6 text-stone-700"
                    >
                      <Check
                        aria-hidden="true"
                        size={17}
                        className="mt-0.5 shrink-0 text-burgundy"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-red-200 rounded-md flex gap-2 lg:gap-4 p-2 lg:p-4 mt-4">
                  <AlertCircle className="text-red-700" size={46} strokeWidth={3} />
                  <p className="text-sm leading-6 text-burgundy-dark">
                    {siteContent.standaloneMealPlan.suitability}
                  </p>
                </div>
                <p className="mt-3 text-sm leading-6 text-burgundy-dark">
                  Not sure which option is right for you? Let&apos;s help you find
                  the best starting point.{" "}
                  <Link
                    href="#discovery-call"
                    className="font-semibold text-burgundy underline decoration-burgundy/40 underline-offset-4 transition-colors hover:text-burgundy-dark hover:decoration-burgundy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
                  >
                    Book a discovery call
                  </Link>{" "}
                  or email us at{" "}
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="font-semibold text-burgundy underline decoration-burgundy/40 underline-offset-4 transition-colors hover:text-burgundy-dark hover:decoration-burgundy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
                  >
                    {siteContent.contact.email}
                  </a>
                  .
                </p>
              </div>

              <div className="flex flex-col items-start gap-3 border-t border-burgundy/15 pt-5 lg:w-[240px] lg:border-l lg:border-t-0 lg:items-stretch lg:pl-8 lg:pt-0">
                <p className="font-display text-3xl text-burgundy-dark sm:text-4xl lg:text-center">
                  {siteContent.standaloneMealPlan.price}
                </p>
                <Button
                  className="w-full"
                  href={siteContent.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="primary"
                  icon={<ArrowUpRight aria-hidden="true" size={16} />}
                >
                  Book meal plan
                </Button>
                <p className="text-xs leading-5 text-stone-600">
                  {siteContent.standaloneMealPlan.addOn}
                </p>
              </div>
            </div>
          </article>
        </FadeIn>

        <FadeIn>
          <div className="mt-14 sm:mt-16">
            <div className="mx-auto mb-6 max-w-[700px] text-center">
              <h3 className="font-display text-3xl tracking-[-0.025em] text-burgundy-dark sm:text-4xl">
                {siteContent.packageComparison.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-stone-700 sm:text-base sm:leading-7">
                {siteContent.packageComparison.description}
              </p>
            </div>

            <p className="mb-2 text-xs text-stone-500 sm:hidden">
              Swipe to compare all four options.
            </p>
            <div
              className="overflow-x-auto rounded-xl border border-burgundy/15 bg-white shadow-[0_18px_45px_-40px_rgba(75,20,43,0.7)]"
              style={{
                scrollbarColor: "rgba(131, 11, 56, 0.65) rgba(131, 11, 56, 0.08)",
                scrollbarWidth: "thin",
              }}
            >
              <table className="w-full min-w-[900px] border-separate border-spacing-0 text-left text-sm">
                <caption className="sr-only">
                  Comparison of the standalone personalized meal plan and the
                  Starter, Thrive, and Nourish packages
                </caption>
                <thead>
                  <tr className="bg-burgundy-dark text-white">
                    <th
                      scope="col"
                      className="sticky left-0 z-5 w-[160px] sm:w-[220px] min-w-[160px] sm:min-w-[220px] border-r border-white/15 bg-burgundy px-5 py-5 text-xs font-semibold uppercase tracking-[0.12em] text-white/85"
                    >
                      What is included
                    </th>
                    {comparisonOptions.map((option, index) => (
                      <th
                        key={option.name}
                        scope="col"
                        className={`min-w-[170px] px-5 py-5 align-top ${index === 2 ? "bg-burgundy-dark" : "bg-burgundy"}`}
                      >
                        <span className="block font-display text-xl font-normal sm:text-2xl">
                          {option.name}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-white/75">
                          {option.price}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {siteContent.packageComparison.rows.map((row, rowIndex) => (
                    <tr
                      key={row.label}
                      className={
                        rowIndex % 2 === 0 ? "bg-[#fbf8f5]" : "bg-white"
                      }
                    >
                      <th
                        scope="row"
                        className={`sticky left-0 z-10 min-w-[160px] sm:min-w-[220px] border-r border-b border-burgundy/15 px-5 py-4 font-semibold text-burgundy-dark ${rowIndex % 2 === 0 ? "bg-[#fbf8f5]" : "bg-white"}`}
                      >
                        {row.label}
                      </th>
                      {row.values.map((value, valueIndex) => (
                        <td
                          key={`${row.label}-${comparisonOptions[valueIndex].name}`}
                          className={`border-b border-burgundy/10 px-5 py-4 leading-6 text-stone-700 ${valueIndex === 2 ? "bg-burgundy/[0.035]" : ""}`}
                        >
                          {value}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeIn>

        <p className="mt-5 text-center text-xs leading-5 text-stone-500 sm:text-sm">
          {siteContent.packageSection.bookingNote}
        </p>
      </div>
    </section>
  );
}
