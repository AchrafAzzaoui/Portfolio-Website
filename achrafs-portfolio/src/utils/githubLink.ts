export function isGithubHref(href?: string) {
  return Boolean(href && /^https:\/\/(www\.)?github\.com(\/|$)/i.test(href));
}

export function githubTabProps(href?: string) {
  return isGithubHref(href) ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};
}
