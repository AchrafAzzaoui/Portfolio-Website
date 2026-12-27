import { Link, useLocation, useParams } from "react-router";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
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
    <>
      <h1 className="text-section font-display font-semibold">{title}</h1>
      <p className="text-prose">{description}</p>
      <img className="aspect-video w-full rounded-card object-cover" src={getImageUrl(image)} alt={`${title} screenshot`} />
      <p className="text-fg-secondary">{skills.map((skill) => skill.name).join(" · ")}</p>
      <div className="flex flex-wrap gap-x-6">
        {githubLink && <a className={linkStyle} href={githubLink} {...githubTabProps(githubLink)}>View code</a>}
        {demoLink && demoLink !== githubLink && <a className={linkStyle} href={demoLink} {...githubTabProps(demoLink)}>Live demo</a>}
      </div>
    </>
  );
}

function MarkdownEntry({ entry }: { entry: ContentEntry }) {
  return (
    <>
      <h1 className="text-section font-display font-semibold">{entry.title}</h1>
      <p className="text-prose">{entry.description}</p>
      <p className="text-sm text-fg-secondary">
        <time dateTime={entry.published}>{formatContentDate(entry.published)}</time>
        {entry.updated && <> · Updated <time dateTime={entry.updated}>{formatContentDate(entry.updated)}</time></>}
      </p>
      {entry.hero && <img className="w-full rounded-card" src={entry.hero.src} alt={entry.hero.alt} />}
      {entry.collection === "work" && (
        <dl className="space-y-2 border-y border-line py-4">
          <div><dt className="inline font-semibold">Role: </dt><dd className="inline">{entry.role}</dd></div>
          <div><dt className="inline font-semibold">Stack: </dt><dd className="inline">{entry.stack.join(", ")}</dd></div>
          <div><dt className="inline font-semibold">Outcome: </dt><dd className="inline">{entry.outcome}</dd></div>
        </dl>
      )}
      <div className="markdown-body text-prose">
        <Markdown
          skipHtml
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[[rehypeSlug, { prefix: "section-" }]]}
          components={{
            a: ({ href, children, ...attributes }) => {
              delete attributes.node;
              return href?.startsWith("#") || (href?.startsWith("/") && !href.startsWith("//"))
                ? <Link {...attributes} to={href} className="inline-link">{children}</Link>
                : <a {...attributes} href={href} className="inline-link" {...githubTabProps(href)}>{children}</a>;
            },
          }}
        >{entry.body}</Markdown>
      </div>
      {entry.collection === "work" && entry.links.length > 0 && (
        <ul className="flex flex-wrap gap-x-6">
          {entry.links.map(({ href, label }) => <li key={`${href}:${label}`}><a className={linkStyle} href={href} {...githubTabProps(href)}>{label}</a></li>)}
        </ul>
      )}
      {entry.related.length > 0 && (
        <section>
          <h2 className="font-semibold">Related</h2>
          <ul className="space-y-1">
            {entry.related.map((reference) => {
              const related = getRelatedEntry(reference);
              return related && <li key={reference}><Link to={`/${reference}`} className={linkStyle}>{related.title}</Link></li>;
            })}
          </ul>
        </section>
      )}
    </>
  );
}

function Detail({ collection }: { collection: Collection }) {
  const { slug } = useParams();
  const { pathname } = useLocation();

  if (!slug || entryPath(collection, slug) !== canonicalPath(pathname)) return <NotFound />;
  const entry = (collection === "work" ? workEntries : writingEntries).find((item) => item.slug === slug);
  const legacy = collection === "work" ? projects.find((project) => project.slug === slug) : undefined;
  if (!entry && !legacy) return <NotFound />;

  return (
    <article className="mx-auto max-w-measure space-y-5 pt-8">
      <Link to={`/${collection}`} className={linkStyle}>← {collection === "work" ? "Work" : "Writing"}</Link>
      {entry ? <MarkdownEntry entry={entry} /> : legacy && <LegacyProject project={legacy} />}
    </article>
  );
}

export function WorkDetail() {
  return <Detail collection="work" />;
}

export function WritingDetail() {
  return <Detail collection="writing" />;
}
