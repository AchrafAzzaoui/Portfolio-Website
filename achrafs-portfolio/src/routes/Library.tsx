import { Link } from "react-router";
import {
  futureReadingBooks,
  libraryBooks,
  libraryCopy,
  type LibraryBook,
} from "../data/books";

const shelves = {
  library: { ...libraryCopy.library, books: libraryBooks },
  future: { ...libraryCopy.future, books: futureReadingBooks },
} as const;

function ShelfTitle({
  shelf,
  current,
}: {
  shelf: keyof typeof shelves;
  current: keyof typeof shelves;
}) {
  const item = shelves[shelf];
  if (shelf === current) {
    return <span className="text-fg">{item.title}</span>;
  }
  return (
    <Link
      to={item.path}
      className="text-[0.82em] text-fg-secondary/70 transition-colors duration-300 hover:text-library-hover"
    >
      {item.title}
    </Link>
  );
}

function BookCard({ book }: { book: LibraryBook }) {
  const label = book.subtitle ? `${book.title}: ${book.subtitle}` : book.title;
  return (
    <a
      href={book.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
    >
      {book.cover ? (
        <img
          src={book.cover}
          alt={`Cover of ${book.title}`}
          className="aspect-[2/3] w-full max-w-[14.5rem] rounded-md object-cover shadow-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:opacity-80 group-hover:shadow-md"
        />
      ) : (
        <div className="aspect-[2/3] w-full max-w-[14.5rem] rounded-md border border-line bg-accent-wash shadow-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:opacity-80 group-hover:shadow-md" />
      )}
      <p className="mt-3 font-medium leading-snug transition-colors group-hover:text-library-hover">
        {label}
      </p>
      <p className="mt-1 text-sm text-fg-secondary">{book.author}</p>
    </a>
  );
}

export default function Library({ shelf = "library" }: { shelf?: keyof typeof shelves }) {
  const current = shelves[shelf];

  return (
    <div className="mx-auto max-w-[68rem]">
      <header className="pb-10 pt-12 md:pb-14 md:pt-16">
        <h1 className="flex flex-wrap items-baseline gap-x-3 font-serif text-hero font-semibold tracking-tight">
          <sup className="relative -top-3 mr-0.5 text-[0.38em] font-sans font-medium text-fg-secondary">
            {current.books.length}
          </sup>
          <ShelfTitle shelf="library" current={shelf} />
          <span aria-hidden="true" className="text-fg-secondary">|</span>
          <ShelfTitle shelf="future" current={shelf} />
        </h1>
        <p className="mt-3 max-w-[42ch] text-prose text-fg-secondary">
          {current.description}
        </p>
      </header>

      {current.books.length === 0 ? (
        <p className="pt-4 text-prose text-fg-secondary">{current.empty}</p>
      ) : (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-12 pt-2 sm:grid-cols-2 lg:grid-cols-4">
          {current.books.map((book) => (
            <li key={book.title}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
