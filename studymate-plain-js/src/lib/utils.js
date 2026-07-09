/**
 * Simple class name joiner (replaces clsx + tailwind-merge, which we don't need
 * since we are using plain CSS class names and never merging Tailwind utilities).
 */
export function cn(...inputs) {
  return inputs
    .flat()
    .filter(x => typeof x === 'string' && x.length > 0 || (x && typeof x === 'object'))
    .map(x => {
      if (typeof x === 'string') return x;
      // object form: { className: bool }
      return Object.entries(x)
        .filter(([, v]) => v)
        .map(([k]) => k)
        .join(' ');
    })
    .join(' ')
    .trim();
}
