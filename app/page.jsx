const work = [
  { name: "Skala+", isNew: true, href: "https://skalapl.us" },
  {
    name: "Seefluencer For Businesses",
    year: 2026,
    href: "https://seefluencer.com",
  },
  {
    name: "Seefluencer Store",
    year: 2025,
    href: "https://seefluencer.com/store",
  },
  {
    name: "Seefluencer Summit",
    year: 2024,
    href: "https://seefluencer.com/summit",
  },
  {
    name: "Mega Creator (Mega Best-Selling Author)",
    year: 2025,
    href: "https://s.shopee.co.id/4qINb0Ks73",
  },
  { name: "Seefluencer Events", year: 2023, href: "https://seefluencer.com" },
];

export default function Page() {
  return (
    <main>
      <header>
        <div>
          <h1>Joy Lodra</h1>
          <p className="roles">
            <span>Builder</span>
            <span>Founder</span>
            <span>Investor</span>
          </p>
        </div>
        <div className="contact">
          <a
            href="https://wa.me/6285174259955"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Work with me on WhatsApp"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
            </svg>
          </a>
          <a
            href="https://www.instagram.com/joylodra"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.5" />
              <circle cx="12" cy="12" r="4.25" />
              <circle cx="17.25" cy="6.75" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </div>
      </header>
      <div className="work">
        {work.map(({ name, year, isNew, href }) => (
          <h2 key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer">{name}</a>
            {isNew ? <span className="badge">New</span> : <span>{year}</span>}
          </h2>
        ))}
      </div>
    </main>
  );
}
