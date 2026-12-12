export function formatDate(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
}

export function estimateReadingTime(body: string | undefined): string {
  if (!body) return "约 1 分钟";
  const stripped = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/[#>*_\-\[\]()!]/g, " ");

  const cjkMatches = stripped.match(/[\u4e00-\u9fff\u3040-\u30ff]/g);
  const cjkCount = cjkMatches ? cjkMatches.length : 0;

  const latinWords = stripped
    .replace(/[\u4e00-\u9fff\u3040-\u30ff]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const minutes = Math.max(1, Math.ceil(cjkCount / 360 + latinWords / 200));
  return `约 ${minutes} 分钟`;
}
