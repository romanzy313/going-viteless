export function add(a: number, b: number): number {
  return a + b;
}

export function throwError(message: string): never {
  throw new Error(message);
}
