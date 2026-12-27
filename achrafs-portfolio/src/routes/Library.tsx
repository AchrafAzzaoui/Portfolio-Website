import { libraryBooks } from "../data/books";

export default function Library() {
  return (
    <div className="mx-auto max-w-[68rem]">
      <header className="pb-8 pt-12 md:pb-12 md:pt-16">
        <h1 className="text-hero font-semibold">Library</h1>
        <p className="mt-4 max-w-[40ch] text-prose text-fg-secondary">
          Books I have read and recommend.
        </p>
      </header>

      {libraryBooks.length === 0 ? (
        <p className="pt-8 text-prose text-fg-secondary">No books have been added yet.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-12 pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {libraryBooks.map((book) => (
            <li key={book.title}>
              <a
                href={book.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="flex aspect-[2/3] max-w-xs flex-col justify-between rounded-sm border border-line bg-accent-wash p-5 shadow-sm transition-transform group-hover:-translate-y-0.5 group-hover:shadow-md sm:max-w-none">
                  <p className="font-display text-xl font-semibold leading-tight">{book.title}</p>
                  <p className="text-sm text-fg-secondary">{book.author}</p>
                </div>
                <p className="mt-3 font-medium group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
                  {book.title}
                  {book.subtitle ? `: ${book.subtitle}` : ""}
                </p>
                <p className="mt-1 text-sm text-fg-secondary">{book.author}</p>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
