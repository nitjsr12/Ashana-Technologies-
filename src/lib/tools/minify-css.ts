/**
 * Browser-safe CSS minifier (no Node fs). Preserves string contents and does not execute input.
 */
export function minifyCss(input: string): { css: string; error?: string } {
  if (!input.trim()) {
    return { css: "", error: "Paste CSS to minify." };
  }

  try {
    let out = "";
    let i = 0;
    let inString: "'" | '"' | null = null;
    let inComment = false;

    while (i < input.length) {
      const char = input[i];
      const next = input[i + 1];

      if (inComment) {
        if (char === "*" && next === "/") {
          inComment = false;
          i += 2;
          continue;
        }
        i += 1;
        continue;
      }

      if (inString) {
        out += char;
        if (char === "\\") {
          out += input[i + 1] ?? "";
          i += 2;
          continue;
        }
        if (char === inString) inString = null;
        i += 1;
        continue;
      }

      if (char === "/" && next === "*") {
        inComment = true;
        i += 2;
        continue;
      }

      if (char === '"' || char === "'") {
        inString = char;
        out += char;
        i += 1;
        continue;
      }

      if (/\s/.test(char)) {
        const last = out.at(-1);
        const nextNonWs = input.slice(i).match(/\S/)?.[0];
        if (last && nextNonWs && needsSpaceBetween(last, nextNonWs)) {
          out += " ";
        }
        i += 1;
        continue;
      }

      out += char;
      i += 1;
    }

    if (inString) {
      return { css: "", error: "Unclosed string in CSS." };
    }
    if (inComment) {
      return { css: "", error: "Unclosed comment in CSS." };
    }

    return { css: out.trim() };
  } catch {
    return { css: "", error: "Could not minify CSS." };
  }
}

function needsSpaceBetween(a: string, b: string): boolean {
  if (a === "{" || a === "}" || a === ";" || a === ":" || b === "{" || b === "}") {
    return false;
  }
  return /[a-zA-Z0-9%)]/.test(a) && /[a-zA-Z0-9#.(]/.test(b);
}