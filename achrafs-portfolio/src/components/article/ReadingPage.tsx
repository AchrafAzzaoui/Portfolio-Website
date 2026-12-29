import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Collection, OutlineHeading } from "../../content/model";
import TableOfContents from "./TableOfContents";

type ReadingCollection = Collection | "resources";

const backLinks: Record<ReadingCollection, string> = {
  work: "All work",
  writing: "All writing",
  resources: "All resources",
};

type Props = {
  collection: ReadingCollection;
  title: string;
  deck: string;
  metadata?: ReactNode;
  outline?: OutlineHeading[];
  children: ReactNode;
};

export default function ReadingPage({ collection, title, deck, metadata, outline, children }: Props) {
  const hasOutline = Boolean(outline?.length);

  return (
    <article className={`reading-page${hasOutline ? " reading-page--outlined" : ""}`}>
      <header className="reading-header">
        <Link
          to={`/${collection}`}
          className="inline-flex min-h-target items-center gap-2 text-sm font-medium text-accent hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {backLinks[collection]}
        </Link>
        <h1 className="mt-4 text-pretty text-section font-semibold">{title}</h1>
        <p className="mt-4 text-pretty text-prose text-fg-secondary">{deck}</p>
        {metadata}
      </header>
      {outline && hasOutline && <TableOfContents headings={outline} />}
      <div className="reading-content">{children}</div>
    </article>
  );
}
