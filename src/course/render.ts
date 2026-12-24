import { marked } from "marked";
import katex from "katex";
import "katex/dist/katex.min.css";

/**
 * Markdown con fórmulas: $$…$$ (en bloque) y $…$ (en línea). Las fórmulas se sacan antes de pasar el Markdown
 * para que los _ y * de LaTeX no se lean como cursiva, y se vuelven a poner ya dibujadas por KaTeX.
 */
export function renderMd(src: string, inline = false): string {
  const math: string[] = [];
  const keep = (tex: string, display: boolean) => {
    math.push(katex.renderToString(tex.trim(), { displayMode: display, throwOnError: false, strict: false }));
    return `@@M${math.length - 1}@@`;
  };
  const text = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => keep(t, true)).replace(/\$([^$\n]+?)\$/g, (_, t) => keep(t, false));
  const html = (inline ? marked.parseInline(text, { async: false }) : marked.parse(text, { async: false })) as string;
  return html.replace(/@@M(\d+)@@/g, (_, i) => math[Number(i)]);
}
