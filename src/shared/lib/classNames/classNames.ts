type Mods = Record<string, boolean | string>;

export function classNames(
  cls: string,
  additional: string[] = [],
  mods: Mods = {}
) {
  return [
    cls,
    ...additional.filter(Boolean),
    ...Object.entries(mods)
      .filter(([key, val]) => Boolean(val))
      .map(([key, val]) => key),
  ].join(' ');
}
