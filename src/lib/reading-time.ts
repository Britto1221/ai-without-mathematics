export function countWords(text: string) {
  const words = text.trim().match(/\b[\w'-]+\b/g);
  return words ? words.length : 0;
}

export function readingTimeFromText(text: string) {
  return Math.max(1, Math.ceil(countWords(text) / 220));
}
