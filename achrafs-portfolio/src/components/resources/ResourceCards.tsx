import { Link } from "react-router";
import { resourcePath, type ResourceEntry } from "../../content/model";
import { displayWritingLabel } from "../../writing/archive";

export function ResourceCard({ resource }: { resource: ResourceEntry }) {
  const titleId = `resource-${resource.slug}`;
  const tags = resource.tags.map((tag) => displayWritingLabel(tag)).join(" · ");

  return (
    <article>
      <Link
        to={resourcePath(resource.slug)}
        aria-labelledby={titleId}
        className="group block"
      >
        {resource.cover ? (
          <img
            src={resource.cover}
            alt={`Cover of ${resource.title}`}
            className="aspect-square w-full max-w-[14.5rem] rounded-md object-cover shadow-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:opacity-80 group-hover:shadow-md"
          />
        ) : (
          <div className="aspect-square w-full max-w-[14.5rem] rounded-md border border-line bg-accent-wash shadow-sm transition duration-300 group-hover:-translate-y-0.5 group-hover:opacity-80 group-hover:shadow-md" />
        )}
        <h2 id={titleId} className="mt-3 font-medium leading-snug transition-colors group-hover:text-library-hover">
          {resource.title}
        </h2>
        <p className="mt-1 text-sm text-fg-secondary">{resource.description}</p>
        {tags && <p className="mt-1 text-sm text-fg-secondary">{tags}</p>}
      </Link>
    </article>
  );
}
