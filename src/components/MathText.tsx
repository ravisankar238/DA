import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  block?: boolean;
  className?: string;
}

function renderLatex(latex: string, displayMode: boolean): string {
  try {
    return katex.renderToString(latex.trim(), {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: false,
    });
  } catch {
    return latex;
  }
}

/**
 * Renders text supporting:
 * - $$ ... $$ display math
 * - $ ... $ inline math
 * - **bold**, *italic*, `inline code`
 * - line breaks (\n)
 */
export const MathText: React.FC<MathTextProps> = ({ text, block = false, className }) => {
  if (block) {
    return (
      <div
        className={className}
        dangerouslySetInnerHTML={{ __html: renderLatex(text, true) }}
      />
    );
  }

  const parts: React.ReactNode[] = [];
  // Tokenize $$...$$, $...$, `...`, **...**, *...*
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$(?!\$)[^$\n]+?\$|`[^`]+`|\*\*[^*]+\*\*|\*(?!\s)[^*]+?(?<!\s)\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      const plain = text.slice(lastIndex, match.index);
      parts.push(...splitNewlines(plain, `p-${key++}`));
    }
    const token = match[0];
    if (token.startsWith('$$') && token.endsWith('$$')) {
      const latex = token.slice(2, -2);
      parts.push(
        <div
          key={`m-${key++}`}
          style={{ margin: '10px 0', overflowX: 'auto', textAlign: 'center' }}
          dangerouslySetInnerHTML={{ __html: renderLatex(latex, true) }}
        />
      );
    } else if (token.startsWith('$') && token.endsWith('$')) {
      const latex = token.slice(1, -1);
      parts.push(
        <span
          key={`i-${key++}`}
          dangerouslySetInnerHTML={{ __html: renderLatex(latex, false) }}
        />
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code key={`c-${key++}`} className="inline-code">
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={`b-${key++}`}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={`e-${key++}`}>{token.slice(1, -1)}</em>);
    }
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(...splitNewlines(text.slice(lastIndex), `p-${key++}`));
  }

  return <span className={className}>{parts}</span>;
};

function splitNewlines(str: string, keyPrefix: string): React.ReactNode[] {
  const lines = str.split('\n');
  if (lines.length === 1) return [str];
  const out: React.ReactNode[] = [];
  lines.forEach((line, idx) => {
    if (line) out.push(line);
    if (idx < lines.length - 1) out.push(<br key={`${keyPrefix}-br-${idx}`} />);
  });
  return out;
}
