import { useLocation, useNavigate } from "react-router";
import { ResourceCard } from "../components/resources/ResourceCards";
import WritingTopics from "../components/writing/WritingTopics";
import { resourceEntries } from "../content";
import {
  filterResources,
  parseResourceSearch,
  resourceSearchParams,
  resourcesCopy,
  tagsInUse,
} from "../resources/archive";

export default function Resources() {
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const selected = parseResourceSearch(new URLSearchParams(search));
  const tags = tagsInUse(resourceEntries);
  const visible = filterResources(resourceEntries, selected);
  const hasResources = resourceEntries.length > 0;

  function update(next: string[]) {
    const nextSearch = resourceSearchParams(next).toString();
    navigate({ pathname, search: nextSearch ? `?${nextSearch}` : "" }, { replace: true });
  }

  return (
    <div className="mx-auto max-w-[68rem]">
      <header className="pb-10 pt-12 md:pb-14 md:pt-16">
        <h1 className="flex flex-wrap items-baseline gap-x-3 font-serif text-hero font-semibold tracking-tight">
          <sup className="relative -top-3 mr-0.5 text-[0.38em] font-sans font-medium text-fg-secondary">
            {resourceEntries.length}
          </sup>
          {resourcesCopy.title}
        </h1>
        <p className="mt-3 max-w-[42ch] text-prose text-fg-secondary">
          {resourcesCopy.description}
        </p>
      </header>

      {hasResources && tags.length > 0 && (
        <div className="border-b border-line pb-5">
          <WritingTopics subjects={tags} selected={selected} onChange={update} label="Tags" />
        </div>
      )}

      {!hasResources ? (
        <p className="pt-4 text-prose text-fg-secondary">{resourcesCopy.empty}</p>
      ) : visible.length === 0 ? (
        <p className="pt-10 text-prose text-fg-secondary">No resources match these filters.</p>
      ) : (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-12 pt-2 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((resource) => (
            <li key={resource.slug}>
              <ResourceCard resource={resource} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
