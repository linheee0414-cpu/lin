export function navigate(path: string) {
  window.location.hash = `#${path}`;
}

export function currentPath() {
  return window.location.hash.replace(/^#/, "") || "/";
}
