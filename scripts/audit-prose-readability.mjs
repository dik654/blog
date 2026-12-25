import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  collectArticleSourceClosure,
  loadPublicArticleCatalog,
} from "./lib/public-article-catalog.mjs";

const strict = process.argv.includes("--strict");
const refreshBaseline = process.argv.includes("--refresh-baseline");
const routeFilter = process.argv
  .find((argument) => argument.startsWith("--route="))
  ?.slice("--route=".length);
const reportStyle =
  process.argv.includes("--report-style") ||
  (routeFilter !== undefined && !process.argv.includes("--no-style"));
const jsonOutput = process.argv.includes("--json");
const baselinePath = path.resolve("docs/prose-readability-baseline.json");
const internalTerms = [
  "artifact",
  "receipt",
  "fixture",
  "fingerprint",
  "snapshot",
  "canonical",
  "release gate",
];
const transitionTerms = [
  "예를 들어",
  "하지만",
  "따라서",
  "그러면",
  "반대로",
  "여기서",
  "즉",
  "이 때문에",
];

function stripJsx(value) {
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/\{[^{}]*\}/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collectTagText(source, tag) {
  const pattern = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi");
  return [...source.matchAll(pattern)]
    .map((match) => stripJsx(match[1]))
    .filter(Boolean);
}

function countMatches(source, needle) {
  return source.toLowerCase().split(needle.toLowerCase()).length - 1;
}

function analyze(source) {
  const headings = [...collectTagText(source, "h2"), ...collectTagText(source, "h3")];
  const paragraphs = collectTagText(source, "p");
  const longHeadings = headings.filter(
    (heading) =>
      heading.length >= 58 ||
      (heading.match(/[·/+→]/g)?.length ?? 0) >= 3,
  );
  const longParagraphs = paragraphs.filter(
    (paragraph) => paragraph.length >= 260,
  );
  const listLikeParagraphs = paragraphs.filter(
    (paragraph) => (paragraph.match(/[·]/g)?.length ?? 0) >= 5,
  );
  const proseText = [...headings, ...paragraphs].join("\n");
  const internalTermCount = internalTerms.reduce(
    (sum, term) => sum + countMatches(proseText, term),
    0,
  );
  const transitionCount = transitionTerms.reduce(
    (sum, term) => sum + countMatches(proseText, term),
    0,
  );
  const proseChars = paragraphs.reduce(
    (sum, paragraph) => sum + paragraph.length,
    0,
  );
  const pacingScore =
    longHeadings.length * 2 +
    longParagraphs.length * 2 +
    listLikeParagraphs.length * 2 +
    (proseChars >= 1000 && transitionCount === 0 ? 2 : 0);
  const editorialJargonScore = Math.max(0, internalTermCount - 8);
  const score = pacingScore + editorialJargonScore;
  const signalSnippets = [
    ...longHeadings.map((text) => ({ kind: "긴 제목", text })),
    ...longParagraphs.map((text) => ({ kind: "긴 문단", text })),
    ...listLikeParagraphs.map((text) => ({ kind: "목록형 문단", text })),
  ];

  return {
    score,
    paragraphCount: paragraphs.length,
    proseChars,
    longHeadings: longHeadings.length,
    longParagraphs: longParagraphs.length,
    listLikeParagraphs: listLikeParagraphs.length,
    internalTermCount,
    transitionCount,
    pacingScore,
    editorialJargonScore,
    signalSnippets,
  };
}

// ---- 보고용 문체 지표 (점수·baseline·종료 코드에 영향 없음) ----
function splitSentences(paragraph) {
  return paragraph
    .split(/(?<=[.?!])\s+/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);
}

function endingKey(sentence) {
  const bare = sentence.replace(/[\s.?!"'”’)\]]+$/g, "");
  // 합니다체: 습/입/됩/합니다를 서로 다른 맺음으로 본다(있습니다·없습니다는 "습니다" 하나).
  if (/[습입됩합]니다$/.test(bare)) return bare.slice(-3);
  // 평서체: 같은 기준으로 묶는다. 합니다체가 합/입/됩/습니다만 따로 보고 나머지(갑니다·큽니다)는 "니다"
  // 하나로 모으듯, 평서체도 한다·이다·된다·는다·받침 ㅆ·ㅄ+다(있다·없다·했다)만 따로 보고
  // 나머지(크다·빠르다·간다)는 "다" 하나로 모은다. "~다."가 줄줄이 이어지는 것을 같은 기준으로 잡기 위해서다.
  if (/[가-힣]다$/.test(bare)) {
    const stem = bare[bare.length - 2];
    const code = stem.charCodeAt(0) - 0xac00;
    if (code >= 0 && code < 11172 && (code % 28 === 20 || code % 28 === 18)) return "ㅆ다";
    if ("한이된는".includes(stem)) return `${stem}다`;
    return "다";
  }
  return bare.slice(-2);
}

function maxRun(keys) {
  let best = 0;
  let run = 0;
  keys.forEach((key, index) => {
    run = index > 0 && key === keys[index - 1] ? run + 1 : 1;
    best = Math.max(best, run);
  });
  return best;
}

function quantile(sorted, q) {
  if (sorted.length === 0) return 0;
  const pos = (sorted.length - 1) * q;
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

const round = (value, digits = 2) => Number(value.toFixed(digits));

const translationesePatterns = {
  "에는 두 가지": /에는 (두|세|네) 가지/g,
  "예고 뒤 나열(~있습니다. A와 B입니다)":
    /있(습니다|다)\.\s*[^.?!]{1,40}[와과] [^.?!]{1,40}(입니다|이다)[.]/g,
  "이 글은": /이 글은/g,
  "에 따라 달라집니다": /에 따라 달라(집니다|진다)/g,
  "를 가집니다/제공/수행/허용": /[을를] (가집니다|가진다|제공합니다|제공한다|수행합니다|수행한다|허용합니다|허용한다)/g, // 합니다체·평서체 모두,
  "할 수 있습니다": /할 수 (있습니다|있다)/g, // 평서체 "할 수 있다"도 같은 항목으로 센다
  해당: /해당/g,
  "이 경우": /이 경우/g,
  "~의 ~의 ~ 연쇄": /[가-힣A-Za-z0-9]+의 [가-힣A-Za-z0-9]+의 [가-힣A-Za-z0-9]+/g,
};

function analyzeStyle(source) {
  const headings = [...collectTagText(source, "h2"), ...collectTagText(source, "h3")];
  const paragraphs = collectTagText(source, "p");
  const runs = paragraphs.map((paragraph) =>
    maxRun(splitSentences(paragraph).map(endingKey)),
  );
  const lengths = paragraphs
    .flatMap(splitSentences)
    .map((sentence) => sentence.length)
    .sort((a, b) => a - b);
  const mean = lengths.reduce((sum, v) => sum + v, 0) / (lengths.length || 1);
  const std = Math.sqrt(
    lengths.reduce((sum, v) => sum + (v - mean) ** 2, 0) / (lengths.length || 1),
  );
  const shortParagraphs = paragraphs.filter(
    (paragraph) => splitSentences(paragraph).length <= 2,
  ).length;
  const text = [...headings, ...paragraphs].join("\n");
  const translationese = Object.fromEntries(
    Object.entries(translationesePatterns).map(([name, pattern]) => [
      name,
      text.match(pattern)?.length ?? 0,
    ]),
  );
  const headingFormal = headings.filter((h) => /(합니다|입니다|한다|이다)\.?$/.test(h)).length;
  // 전환기 참고용: 합니다체/평서체로 끝나는 문장 수(문장 끝이 "니다"인가, 그 밖의 "다"인가).
  const allSentences = paragraphs.flatMap(splitSentences);
  // "ㅂ니다"(합니다·입니다·습니다 …)만 합니다체로 센다. "아니다"처럼 받침 ㅂ이 없는 "니다"는 평서체다.
  const isFormalEnding = (sentence) => {
    const m = sentence.match(/([가-힣])니다[\s.?!"'”’)\]]*$/);
    if (!m) return false;
    const code = m[1].charCodeAt(0) - 0xac00;
    return code >= 0 && code % 28 === 17;
  };
  const formalSentences = allSentences.filter(isFormalEnding).length;
  const plainSentences = allSentences.filter(
    (sentence) => /[가-힣]다[\s.?!"'”’)\]]*$/.test(sentence) && !isFormalEnding(sentence),
  ).length;
  return {
    paragraphs: paragraphs.length,
    sentences: lengths.length,
    formalSentences,
    plainSentences,
    sameEndingRunMax: Math.max(0, ...runs),
    paragraphsWithRun3Plus: runs.filter((run) => run >= 3).length,
    sentenceLenMean: round(mean, 1),
    sentenceLenStd: round(std, 1),
    sentenceLenQ1: round(quantile(lengths, 0.25), 1),
    sentenceLenMedian: round(quantile(lengths, 0.5), 1),
    sentenceLenQ3: round(quantile(lengths, 0.75), 1),
    sentenceLenIqr: round(quantile(lengths, 0.75) - quantile(lengths, 0.25), 1),
    shortParagraphRatio: round(shortParagraphs / (paragraphs.length || 1)),
    translationese,
    canSayPerParagraph: round(
      translationese["할 수 있습니다"] / (paragraphs.length || 1),
    ),
    headings: headings.length,
    headingFormalEndingRatio: round(headingFormal / (headings.length || 1)),
  };
}

const catalog = await loadPublicArticleCatalog();
const findings = [];

for (const article of catalog) {
  const files = collectArticleSourceClosure(article.sourcePath);
  const source = files.map((file) => fs.readFileSync(file, "utf8")).join("\n");
  const metrics = analyze(source);
  if (metrics.score < 5) continue;
  findings.push({
    route: article.route,
    fingerprint: crypto.createHash("sha256").update(source).digest("hex").slice(0, 16),
    ...metrics,
  });
}

findings.sort((left, right) => right.score - left.score || left.route.localeCompare(right.route));

if (refreshBaseline) {
  fs.writeFileSync(
    baselinePath,
    `${JSON.stringify(
      {
        description:
          "Known legacy prose-compression inventory keyed by route and source fingerprint. New or changed findings must be rewritten or explicitly re-reviewed; an entry is not a claim that prose quality is complete.",
        findings: Object.fromEntries(
          findings.map(({ route, fingerprint, score }) => [route, { fingerprint, score }]),
        ),
      },
      null,
      2,
    )}\n`,
  );
}

const baseline = fs.existsSync(baselinePath)
  ? JSON.parse(fs.readFileSync(baselinePath, "utf8"))
  : { findings: {} };
const unreviewed = findings.filter((finding) => {
  const decision = baseline.findings[finding.route];
  return (
    !decision ||
    decision.fingerprint !== finding.fingerprint ||
    finding.score > decision.score
  );
});

console.log(
  `문장 호흡 검사: 공개 글 ${catalog.length}개 · 압축 신호 ${findings.length}개 · 재검토 ${unreviewed.length}개`,
);
const reportedFindings = routeFilter
  ? findings.filter((finding) => finding.route === routeFilter)
  : findings.slice(0, 20);
for (const finding of reportedFindings) {
  console.log(
    `${finding.route} score=${finding.score} pacing=${finding.pacingScore} jargon=${finding.editorialJargonScore} heading=${finding.longHeadings} paragraph=${finding.longParagraphs} list=${finding.listLikeParagraphs} ops=${finding.internalTermCount} transitions=${finding.transitionCount}`,
  );
  if (routeFilter) {
    finding.signalSnippets.forEach((signal) =>
      console.log(`  - ${signal.kind}: ${signal.text.slice(0, 220)}`),
    );
  }
}

if (unreviewed.length > 0) {
  unreviewed.forEach((finding) =>
    console.error(`- 설명 호흡 재검토 필요: ${finding.route} (${finding.fingerprint}, score ${finding.score})`),
  );
  if (strict) process.exitCode = 1;
} else {
  console.log("문장 호흡 baseline 검사 통과");
}

if (reportStyle) {
  const targets = routeFilter
    ? catalog.filter((article) => article.route === routeFilter)
    : catalog;
  const styleRows = targets.map((article) => {
    const source = collectArticleSourceClosure(article.sourcePath)
      .map((file) => fs.readFileSync(file, "utf8"))
      .join("\n");
    return { route: article.route, ...analyzeStyle(source) };
  });
  if (jsonOutput) {
    console.log(JSON.stringify(styleRows, null, 2));
  } else {
    console.table(
      styleRows.map(({ translationese, ...row }) => ({
        ...row,
        translationeseTotal: Object.values(translationese).reduce((a, b) => a + b, 0),
      })),
    );
    styleRows.forEach((row) => console.log(row.route, row.translationese));
  }
}
