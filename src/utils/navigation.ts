/** Query parameters can preselect a vinyl without creating another page. */
export function parseNavigation(hash: string) {
  const value = hash.startsWith('#/') ? hash.slice(1) : '/';
  const [pathname, query = ''] = value.split('?');
  const legacyProject = pathname.match(/^\/projets\/([^/]+)$/);

  return {
    path: legacyProject ? '/projets' : pathname,
    selection: new URLSearchParams(query).get('selection') || legacyProject?.[1] || '',
  };
}

export function findProjectIndex(ids: string[], selection: string) {
  return Math.max(0, ids.indexOf(selection));
}
