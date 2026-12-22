
import type { BlogContentBlock } from "@/types/blog";

type BlogContentProps = {
  content: BlogContentBlock[];
};

export function BlogContent({ content }: BlogContentProps) {
  return (
    <div className="blog-prose">
      {content.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index}>
                {block.text}
              </p>
            );

          case "heading":
            return block.level === 2 ? (
              <h2 key={index}>{block.text}</h2>
            ) : (
              <h3 key={index}>{block.text}</h3>
            );

          case "list":
            return block.ordered ? (
              <ol key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ol>
            ) : (
              <ul key={index}>
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            );

          case "code":
            return (
              <pre
                key={index}
                className="overflow-x-auto rounded-xl border border-border bg-muted p-5"
              >
                <code className="font-mono text-sm leading-7 text-foreground">
                  {block.code}
                </code>
              </pre>
            );

          case "quote":
            return (
              <blockquote key={index}>
                {block.text}
              </blockquote>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
