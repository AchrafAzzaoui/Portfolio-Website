import { Link, useLocation, useParams } from "react-router";
import ReadingMarkdown from "../components/article/ReadingMarkdown";
import ReadingPage from "../components/article/ReadingPage";
import { getRelatedEntry, resourceEntries, workEntries, writingEntries } from "../content";
import {
  entryPath, formatContentDate, resourcePath,
  type Collection, type ContentEntry, type ResourceEntry,
} from "../content/model";
import { githubTabProps } from "../utils/githubLink";
import { canonicalPath } from "./metadata";
import { NotFound } from "./Pages";

const linkStyle = "inline-link inline-flex min-h-target items-center";

const formats: Record<ContentEntry["format"], string> = {
  "case-study": "Case study",
  overview: "Project overview",
  article: "Article",
  essay: "Essay",
  note: "Note",
};

function displayTag(tag: string) {
  return tag === "ai" ? "AI" : tag.charAt(0).toUpperCase() + tag.slice(1).replace(/-/g, " ");
}

function EntryMetadata({ entry }: { entry: ContentEntry }) {
  return (
    <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm text-fg-secondary">
      <span className="font-medium text-fg">{formats[entry.format]}</span>
      <time dateTime={entry.published}>{formatContentDate(entry.published)}</time>
      {entry.updated && <span>Updated <time dateTime={entry.updated}>{formatContentDate(entry.updated)}</time></span>}
      <ul aria-label="Subjects" className="flex flex-wrap gap-x-2 gap-y-1">
        {entry.tags.map((tag) => (
          <li key={tag} className="rounded-full bg-surface-muted px-2.5 py-0.5">{displayTag(tag)}</li>
        ))}
      </ul>
    </div>
  );
}

function MarkdownEntry({ entry }: { entry: ContentEntry }) {
  return (
    <ReadingPage
      collection={entry.collection}
      title={entry.title}
      deck={entry.description}
      metadata={<EntryMetadata entry={entry} />}
      outline={entry.outline}
    >
      {entry.hero && (
        <figure>
          <img className="w-full rounded-lg" src={entry.hero.src} alt={entry.hero.alt} />
          {entry.hero.caption && <figcaption className="reading-caption">{entry.hero.caption}</figcaption>}
        </figure>
      )}
      {entry.collection === "work" && (
        <dl className="space-y-3 rounded-lg border border-line bg-surface p-4 text-sm sm:p-5">
          {[["Role", entry.role], ["Stack", entry.stack.join(", ")], ["Outcome", entry.outcome]].map(([label, value]) => (
            <div key={label} className="grid gap-x-4 sm:grid-cols-[5rem_1fr]">
              <dt className="font-semibold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
      <ReadingMarkdown body={entry.body} />
      {entry.collection === "work" && entry.links.length > 0 && (
        <section className="border-t border-line pt-5">
          <h2 className="text-lg font-semibold">Project links</h2>
          <ul className="flex flex-wrap gap-x-6">
            {entry.links.map(({ href, label }) => <li key={`${href}:${label}`}><a className={linkStyle} href={href} {...githubTabProps(href)}>{label}</a></li>)}
          </ul>
        </section>
      )}
      {entry.related.length > 0 && (
        <section className="border-t border-line pt-5">
          <h2 className="text-lg font-semibold">Related</h2>
          <ul>
            {entry.related.map((reference) => {
              const related = getRelatedEntry(reference);
              return related && <li key={reference}><Link to={`/${reference}`} className={linkStyle}>{related.title}</Link></li>;
            })}
          </ul>
        </section>
      )}
    </ReadingPage>
  );
}

function Detail({ collection }: { collection: Collection }) {
  const { slug } = useParams();
  const { pathname } = useLocation();

  if (!slug || entryPath(collection, slug) !== canonicalPath(pathname)) return <NotFound />;
  const entry = (collection === "work" ? workEntries : writingEntries).find((item) => item.slug === slug);
  if (entry) return <MarkdownEntry key={entryPath(collection, slug)} entry={entry} />;
  return <NotFound />;
}

export function WorkDetail() {
  return <Detail collection="work" />;
}

export function WritingDetail() {
  return <Detail collection="writing" />;
}

function ResourceMetadata({ resource }: { resource: ResourceEntry }) {
  return (
    <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-sm text-fg-secondary">
      {resource.tags.length > 0 && (
        <ul aria-label="Tags" className="flex flex-wrap gap-x-2 gap-y-1">
          {resource.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-surface-muted px-2.5 py-0.5">{displayTag(tag)}</li>
          ))}
        </ul>
      )}
      {resource.href && (
        <a className={linkStyle} href={resource.href} target="_blank" rel="noopener noreferrer">
          Visit resource
        </a>
      )}
    </div>
  );
}

export function ResourceDetail() {
  const { slug } = useParams();
  const { pathname } = useLocation();

  if (!slug || resourcePath(slug) !== canonicalPath(pathname)) return <NotFound />;
  const resource = resourceEntries.find((item) => item.slug === slug);
  if (!resource) return <NotFound />;

  return (
    <ReadingPage
      collection="resources"
      title={resource.title}
      deck={resource.description}
      metadata={<ResourceMetadata resource={resource} />}
      outline={resource.outline}
    >
      {resource.cover && (
        <figure>
          <img className="w-full max-w-[14.5rem] rounded-lg" src={resource.cover} alt={`Cover of ${resource.title}`} />
        </figure>
      )}
      <ReadingMarkdown body={resource.body} />
    </ReadingPage>
  );
}
