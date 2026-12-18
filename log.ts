const LABEL_WIDTH = 10;

export function label(name: string): string {
  return `${name}:`.padEnd(LABEL_WIDTH);
}

export function note(name: string, value: string): string {
  return `${label(name)} ${value}`;
}

export function chars(count: number): string {
  return `${count} characters`;
}

export function path(value: string): string {
  return value;
}