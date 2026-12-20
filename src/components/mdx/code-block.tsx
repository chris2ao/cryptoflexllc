import { isValidElement, type HTMLAttributes, type ReactNode } from "react";
import { CodeBlockClient } from "./code-block-client";

interface CodeBlockProps extends HTMLAttributes<HTMLPreElement> {
  children: ReactNode;
}

function getLanguage(children: ReactNode): string {
  if (!isValidElement<{ className?: unknown }>(children)) return "";
  const { className } = children.props;
  if (typeof className !== "string") return "";
  return className.match(/language-(\w+)/)?.[1] ?? "";
}

/**
 * Renders a fenced code block from an MDX post.
 *
 * Keep this a server component. The language has to be read here, while the
 * code element is still a real element. Past the server/client boundary React
 * may replace it with a lazy reference that has no `props`, and it can do so
 * on the server only, which loses the label and breaks hydration.
 */
export function CodeBlock({ children, ...props }: CodeBlockProps) {
  return (
    <CodeBlockClient {...props} language={getLanguage(children)}>
      {children}
    </CodeBlockClient>
  );
}
