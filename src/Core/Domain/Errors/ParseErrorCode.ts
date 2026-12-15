export function parseErrorCode<T extends Record<string, string>>(
  enumObj: T,
  code: string,
  fallback: T[keyof T]
): T[keyof T] {
  const values = Object.values(enumObj) as string[];
  if (values.includes(code)) {
    return code as T[keyof T];
  }
  return fallback;
}
