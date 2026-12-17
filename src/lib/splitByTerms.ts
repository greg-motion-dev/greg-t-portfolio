export function splitByTerms(text: string, terms: readonly string[]): readonly string[] {
  const first = terms
    .map((term) => ({ term, at: text.indexOf(term) }))
    .filter(({ at }) => at >= 0)
    .sort((a, b) => a.at - b.at)[0];
  if (first === undefined) {
    return text === "" ? [] : [text];
  }
  const end = first.at + first.term.length;
  return [
    ...(first.at > 0 ? [text.slice(0, first.at)] : []),
    first.term,
    ...splitByTerms(text.slice(end), terms),
  ];
}
