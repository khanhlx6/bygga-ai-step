/**
 * A dictionary line rendered with the few inline tags the copy uses:
 * <b> for a stressed word, <u> for an underlined phrase.
 *
 * Not a client component: it takes plain text, so a server page can use it too.
 */
export default function Rich({ text }: { text: string }) {
  const parts = text.split(/(<\/?(?:b|u)>)/g);
  const out: React.ReactNode[] = [];
  const stack: React.ReactNode[][] = [out];
  parts.forEach((part, i) => {
    const m = part.match(/^<(\/?)(b|u)>$/);
    const top = stack[stack.length - 1];
    if (m) {
      if (!m[1]) {
        const kids: React.ReactNode[] = [];
        top.push(m[2] === "b" ? <b key={i}>{kids}</b> : <u key={i}>{kids}</u>);
        stack.push(kids);
      } else if (stack.length > 1) stack.pop();
    } else if (part) {
      top.push(part);
    }
  });
  return <>{out}</>;
}
