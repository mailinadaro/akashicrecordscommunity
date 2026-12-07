import React from "react";

export interface RichTextProps {
  readonly text: string;
  readonly strongClassName?: string;
}

/**
 * Pure RSC atom that safely renders inline `**bold**` segments as semantic `<strong>`
 * elements without `dangerouslySetInnerHTML`.
 */
export function RichText({
  text,
  strongClassName = "font-semibold text-text-primary",
}: RichTextProps) {
  if (!text.includes("**")) {
    return <>{text}</>;
  }

  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={index} className={strongClassName}>
              {part.slice(2, -2)}
            </strong>
          );
        }

        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
}

export default RichText;
