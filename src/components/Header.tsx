
const NAV_ITEMS = [
  { label: "Discover", href: "/" },
  { label: "Following (NonFunctional)", href: "/" },
  { label: "About (NonFunctional)", href: "/" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-grey-800 bg-emerald-950">
      <div className="mx-auto flex h-16  items-center justify-between max-w-7xl px-4 sm:px-6 lg:px-8">
        <a href="/" className="text-lg font-bold text-green-500">
          StreamHub
        </a>
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-green-100 transition-colors hover:text-green-500"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
