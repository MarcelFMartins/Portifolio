/** Renders text as word spans so headings can animate word by word. Reads as plain text to assistive tech. */
export default function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="split-word">{word}</span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
