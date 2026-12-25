import { navigation, portfolio } from "@/src/data/portfolio";
import { AKMark } from "@/src/components/tech/ak-mark";

export function Footer() {
  const { profile } = portfolio;

  return (
    <footer className="bg-[var(--bg-canvas)]">
      <div className="arch-frame px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2.5 text-[15px] font-semibold text-[var(--fg-primary)]">
              <AKMark className="h-6 w-6 text-[var(--fg-primary)]" />
              <span>{profile.name}</span>
            </div>
            <p className="text-sm text-[var(--fg-muted)]">
              www.kresnarrafi.my.id · Yogyakarta, Indonesia
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[var(--fg-secondary)]"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--fg-primary)] sm:min-h-8"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-sm text-[var(--fg-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>2026 {profile.name}. Built with Next.js static export.</p>
          <div className="flex items-center gap-6">
            <a
              href={profile.socials[0].url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--fg-primary)] sm:min-h-8"
            >
              GitHub
            </a>
            <a
              href={profile.socials[1].url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--fg-primary)] sm:min-h-8"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center transition-colors hover:text-[var(--fg-primary)] sm:min-h-8"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
