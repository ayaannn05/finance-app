const forbiddenKeys = ["$where", "$regex", "$ne", "$gt", "$gte", "$lt", "$lte", "$expr", "__proto__", "prototype", "constructor"];

export const assertNoDangerousKeys = (value: unknown, path = "root") => {
  if (value === null || value === undefined) return;

  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoDangerousKeys(item, `${path}[${index}]`));
    return;
  }

  if (typeof value !== "object") return;

  for (const [key, nestedValue] of Object.entries(value as Record<string, unknown>)) {
    if (forbiddenKeys.includes(key) || key.startsWith("$")) {
      throw new Error(`Dangerous key detected at ${path}.${key}`);
    }

    assertNoDangerousKeys(nestedValue, `${path}.${key}`);
  }
};
