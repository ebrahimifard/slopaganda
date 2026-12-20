const entries = [
  {
    outlet: "VRT · De wereld van Sofie",
    date: "8 December 2026",
    title:
      'Filosoof die het woord \'slopaganda\' bedacht: "Het fenomeen is gevaarlijk voor de democratie"',
    format: "Fragment · 15 min",
    description:
      "Slopaganda, dat zijn 'sloppy' of rommelige video’s - door AI gegenereerd - die online verspreid worden als propaganda. Het is een fenomeen dat almaar vaker voorkomt, en niet toevallig werd het door Oxford University Press dan ook uitgeroepen tot woord van het jaar. De bedenker van de term, de man die er onderzoek naar deed, is filosoof Michal Klincewicz (Tilburg University). Hij legt uit wat het verschil is met klassieke propaganda en hoe slopaganda een bedreiging vormt voor de democratie.",
    href: "https://www.vrt.be/vrtmax/luister/radio/d/de-wereld-van-sofie~11-65/de-wereld-van-sofie~11-39301-0/fragment~23b2cbee-2d37-44a4-8f2d-e185eee785b7/",
    action: "Beluister de hele aflevering",
  },
  {
    outlet: "Tilburg University · TAISIG Talks",
    date: "3 December 2026",
    title:
      "TAISIG Talks #35: Slopaganda: The rise of AI-generated propaganda",
    format: "Video",
    description:
      "As AI “slop” floods social media, “slopaganda”, Oxford’s Word of the Year 2026, has the power to shape elections and influence what we trust online. In this episode of TAISIG Talks, Michał Klincewicz, who coined the term, joins Pieter Spronck to unpack how this digital trend is reshaping politics and public debate.",
    href: "https://www.youtube.com/watch?v=Sr-drBXWYho",
    embed: "https://www.youtube.com/embed/Sr-drBXWYho",
    action: "Watch on YouTube",
  },
];

export default function OxfordWordOfTheYearPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-6 py-12 text-slate-100 sm:px-10">
      <section className="rounded-3xl border border-slate-800 bg-slate-900/95 p-10 shadow-xl shadow-slate-950/20">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-emerald-300/90">
            Special coverage
          </p>
          <h1 className="text-3xl font-semibold text-white sm:text-4xl">
            Oxford Word of the Year
          </h1>
          <p className="leading-8 text-slate-300">
            Oxford University Press named “slopaganda” its Word of the Year
            2026. The term dates to the 1920s, when it described something
            poorly made or lacking thoughtfulness and analysis. In its modern
            sense, it refers to propaganda amplified by AI, enabling political
            messaging to be automated and distributed. In 2025, three academic
            researchers explored this use of the term in a{" "}
            <a
              href="https://www.filosofiskanotiser.com/KlincewiczAlfanoFard.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 underline decoration-emerald-500/50 underline-offset-4 hover:text-emerald-200"
            >
              paper on generative AI and political messaging
            </a>
            . Explore the media coverage and features that followed.
          </p>
          <a
            href="https://corp.oup.com/news/slopaganda-is-the-oxford-word-of-the-year-2026/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-block rounded-xl border border-slate-700 bg-slate-950/60 px-4 py-3 transition-colors hover:border-emerald-400/60 hover:bg-slate-900"
          >
            <p className="text-sm leading-6 text-slate-300 group-hover:text-white">
              Read Oxford University Press’s announcement of the 2026 Word of
              the Year.
            </p>
          </a>
        </div>

        <div className="mt-10 grid gap-6">
          {entries.map((entry) => (
            <article
              key={entry.outlet}
              className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-800 p-6 shadow-lg"
            >
              <div className="mb-3 flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    {entry.outlet}
                  </p>
                </div>
                <span className="text-right text-xs text-slate-500">
                  {entry.date}
                </span>
              </div>
              <h2 className="mb-2 text-lg font-semibold leading-tight text-white">
                {entry.title}
              </h2>
              <p className="mb-3 text-xs uppercase tracking-wide text-slate-500">
                {entry.format}
              </p>
              <p className="mb-4 text-sm leading-7 text-slate-400">
                {entry.description}
              </p>
              {entry.embed && (
                <div className="mb-5 aspect-video overflow-hidden rounded-xl border border-slate-700">
                  <iframe
                    className="h-full w-full"
                    src={entry.embed}
                    title={entry.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
              <a
                href={entry.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-emerald-300 transition-colors hover:text-emerald-200"
              >
                {entry.action}
                <span aria-hidden="true">-&gt;</span>
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
