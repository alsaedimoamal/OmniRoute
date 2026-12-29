/**
 * Ctrl/Cmd+K. Non-Latin layouts (Arabic, Russian, …) report their own letter in `key`, so fall
 * back to the physical key there; Latin layouts keep following the letter they print.
 */
export function isCommandPaletteShortcut(
  e: Pick<KeyboardEvent, "key" | "code" | "metaKey" | "ctrlKey">
): boolean {
  if (!e.metaKey && !e.ctrlKey) return false;
  const key = e.key.toLowerCase();
  return key === "k" || (!/^[a-z]$/.test(key) && e.code === "KeyK");
}

/**
 * POSTs a shutdown/restart request. A dropped connection is expected (the server is going away),
 * but an HTTP error means the server is still up and refused the request.
 */
export async function requestServerAction(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: "POST" });
    return res.ok;
  } catch {
    return true;
  }
}
