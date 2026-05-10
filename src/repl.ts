export function cleanInput(input: string): string[] {
  return input.split(' ').filter((s): s is string => !!s);
}