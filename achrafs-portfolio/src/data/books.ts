export interface LibraryBook {
  title: string;
  subtitle?: string;
  author: string;
  href: string;
  cover?: string;
}

export const libraryBooks: LibraryBook[] = [
  {
    title: "The Tyranny of Merit",
    subtitle: "What's Become of the Common Good?",
    author: "Michael J. Sandel",
    href: "https://books.google.com/books/about/The_Tyranny_of_Merit.html?id=RXBuzQEACAAJ",
    cover: "/library/tyranny-of-merit.png",
  },
];

export const futureReadingBooks: LibraryBook[] = [];

export const libraryCopy = {
  library: {
    path: "/library",
    title: "Library",
    description: "Books that have left a significant impression on me, and that I would recommend.",
    empty: "No books have been added yet.",
  },
  future: {
    path: "/library/future-reading",
    title: "Future reading",
    description: "Books I want to read next.",
    empty: "No books have been added yet.",
  },
} as const;
