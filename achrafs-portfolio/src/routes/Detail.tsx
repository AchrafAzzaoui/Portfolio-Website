import { Link, useLocation, useParams } from "react-router";
import ReadingMarkdown from "../components/article/ReadingMarkdown";
import ReadingPage from "../components/article/ReadingPage";
import { getRelatedEntry, workEntries, writingEntries } from "../content";
import { entryPath, formatContentDate, type Collection, type ContentEntry } from "../content/model";
import { projects, type Project } from "../data/projects";
import { getImageUrl } from "../utils/getImageUrl";
import { githubTabProps } from "../utils/githubLink";
import { canonicalPath } from "./metadata";
import { NotFound } from "./Pages";

const linkStyle = "inline-link inline-flex min-h-target items-center";

function LegacyProject({ project }: { project: Project }) {
  const { title, description, image, skills, githubLink, demoLink } = project;
  return (
    <ReadingPage
      collection="work"
      title={title}
      deck={description}
      metadata={<p className="mt-5 text-sm text-fg-secondary">{skills.map((skill) => skill.name).join(" · ")}</p>}
    >
      <img className="w-full rounded-lg" src={getImageUrl(image)} alt={`${title} screenshot`} />
      <div className="flex flex-wrap gap-x-6">
        {githubLink && <a className={linkStyle} href={githubLink} {...githubTabProps(githubLink)}>View code</a>}
        {demoLink && demoLink !== githubLink && <a className={linkStyle} href={demoLink} {...githubTabProps(demoLink)}>Live demo</a>}
      </div>
    </ReadingPage>
  );
}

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
  const legacy = collection === "work" ? projects.find((project) => project.slug === slug) : undefined;
  if (entry) return <MarkdownEntry key={entryPath(collection, slug)} entry={entry} />;
  if (legacy) return <LegacyProject project={legacy} />;
  return <NotFound />;
}

export function WorkDetail() {
  return <Detail collection="work" />;
}

export function WritingDetail() {
  return <Detail collection="writing" />;
}
