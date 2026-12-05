import { Fragment } from "react";

// Renders admin-entered text: **bold** becomes a styled span, and line breaks
// become <br /> when `lines` is set. No HTML is interpreted.
export function RichText({ text, boldClassName = "font-bold", lines = false }) {
  if (!text) return null;
  const rows = lines ? String(text).split("\n") : [String(text)];
  return rows.map((row, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {row.split(/\*\*(.+?)\*\*/g).map((part, j) =>
        j % 2 === 1 ? (
          <span key={j} className={boldClassName}>
            {part}
          </span>
        ) : (
          part
        )
      )}
    </Fragment>
  ));
}
