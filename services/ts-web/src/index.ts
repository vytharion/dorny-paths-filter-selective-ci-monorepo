export function formatHeader(name: string, count: number): string {
  return `${name} x${count}`;
}

if (import.meta.main) {
  console.log(formatHeader("ts-web", 1));
}
