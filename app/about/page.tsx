import {
  aboutNarrative,
  certifications,
  education,
  experience,
  languages,
  site,
} from "@/lib/data";

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
        About
      </p>
      <h1 className="mt-3 font-syne text-4xl font-extrabold leading-[1.08] tracking-tight text-ink-white sm:text-5xl">
        Membangun sistem web, REST API, dan aplikasi mobile yang rapi dan tahan uji.
      </h1>

      <div className="mt-8 space-y-5 border-b border-hairline pb-14">
        {aboutNarrative.map((para) => (
          <p
            key={para}
            className="max-w-3xl font-serif text-base leading-relaxed text-body sm:text-lg"
          >
            {para}
          </p>
        ))}
        <p className="pt-2 font-mono text-xs text-muted">
          Lokasi: {site.location} · {site.email} · {site.phone}
        </p>
      </div>

      {/* Experience */}
      <section className="py-14">
        <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          Experience
        </p>
        <div className="divide-y divide-hairline border-y border-hairline">
          {experience.map((exp) => (
            <div
              key={`${exp.company}-${exp.start}`}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-[220px_1fr]"
            >
              <div className="font-mono text-xs text-muted">
                <div className="text-ink-white">
                  {exp.start} — {exp.end}
                </div>
                {exp.location && <div className="mt-1 text-dim">{exp.location}</div>}
              </div>
              <div>
                <h2 className="font-syne text-xl font-bold text-ink-white">
                  {exp.title} · <span className="text-accent">{exp.company}</span>
                </h2>
                <p className="mt-2 font-serif text-base leading-relaxed text-body">
                  {exp.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-serif text-sm text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education, Certifications & Languages */}
      <section className="grid grid-cols-1 gap-12 border-t border-hairline pt-14 md:grid-cols-3">
        <div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Education
          </p>
          {education.map((edu) => (
            <div key={edu.institution}>
              <h3 className="font-syne text-lg font-bold text-ink-white">
                {edu.institution}
              </h3>
              <p className="mt-1 font-serif text-sm text-body">{edu.degree}</p>
              <p className="mt-1 font-mono text-xs text-dim">Lulus {edu.end}</p>
            </div>
          ))}
        </div>

        <div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Certifications
          </p>
          <ul className="space-y-2 font-serif text-sm text-body">
            {certifications.map((cert) => (
              <li key={cert}>· {cert}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Languages
          </p>
          <ul className="space-y-2 font-mono text-xs text-body">
            {languages.map((lang) => (
              <li key={lang.name} className="flex justify-between border-b border-hairline pb-2">
                <span className="text-ink-white">{lang.name}</span>
                <span className="text-dim">{lang.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
