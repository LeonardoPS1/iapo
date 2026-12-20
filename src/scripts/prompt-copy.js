export function promptVariables(text) {
  return [...new Set(Array.from(text.matchAll(/\{\{\s*([\p{L}_][\p{L}\p{N}_-]*)\s*\}\}/gu), match => match[1]))];
}

export async function copyPrompt(text, clipboard) {
  try {
    await clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
