import { layoutProblems, layoutShortDiagram } from "./short-explainer-layout.ts";
import type { ShortDiagram, ShortExplainerSpec, ShortScene } from "./short-explainer-types.ts";

/**
 * 쇼츠형 설명의 "그림-설명 일치" 검사입니다.
 *
 * 설명에는 나오는데 그림에는 없는 대상을 구조로 막는 것이 목적입니다.
 * 브라우저 개발 모드 경고(ShortExplainer.tsx)와 node 감사(scripts/audit-short-explainer.mjs)가
 * 같은 함수를 씁니다. 그래서 런타임 import는 상대 경로 .ts 하나뿐입니다.
 */

export interface ShortExplainerIssue {
  level: "error" | "warning";
  scene: number; // 1부터. 묶음 전체 문제는 0
  message: string;
}

export const SHORT_SCENE_MIN = 3;
export const SHORT_SCENE_MAX = 9;
/** 결론 한 줄의 길이 상한(강조 표시 ** 제외). 모바일 두 줄 안에 들어오는 길이입니다. */
export const SHORT_TAKEAWAY_MAX = 64;

/**
 * 장면 참조 코드: S-<spec id>-<장면 번호(1부터)>. 예: S-kv-cache-3.
 * 대화에서 장면을 지목하는 이름이라 spec id는 바꾸지 않고, 사이트 전체에서 유일해야 합니다.
 */
export function shortSceneRef(specId: string, sceneIndex: number) {
  return `S-${specId}-${sceneIndex + 1}`;
}

/** spec id 형식: 소문자·숫자·하이픈, 끝이 "-숫자"가 아니어야 장면 번호와 헷갈리지 않습니다. */
export const SHORT_SPEC_ID = /^[a-z][a-z0-9]*(?:-[a-z][a-z0-9]*)*$/;

/** 띄어쓰기·가운뎃점·강조 표시·대소문자를 무시하고 비교합니다. */
export function normalizeShortText(value: string) {
  return value.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
}

/** 장면 그림에 실제로 그려지는 모든 글자(상자 이름·역할, 선·점 라벨, 자유 글씨, 확대 경로). */
export function diagramLabels(diagram: ShortDiagram) {
  return [
    ...diagram.nodes.flatMap((node) => [node.label, node.role ?? ""]),
    ...(diagram.edges ?? []).map((edge) => edge.label ?? ""),
    ...(diagram.pulses ?? []).map((pulse) => pulse.label ?? ""),
    ...(diagram.marks ?? []).map((mark) => mark.text),
    ...(diagram.zoom?.path ?? []),
  ].filter(Boolean);
}

function sceneText(scene: ShortScene) {
  return [scene.takeaway, scene.narration].join(" ");
}

function drawnIn(diagram: ShortDiagram, term: string) {
  const needle = normalizeShortText(term);
  return diagramLabels(diagram).some((label) => normalizeShortText(label).includes(needle));
}

function geometryIssues(diagram: ShortDiagram, sceneNo: number): ShortExplainerIssue[] {
  const issues: ShortExplainerIssue[] = [];
  const ids = new Set<string>();
  for (const node of diagram.nodes) {
    if (ids.has(node.id)) issues.push({ level: "error", scene: sceneNo, message: `상자 id "${node.id}"가 두 번 있습니다` });
    ids.add(node.id);
  }
  const refs = [
    ...(diagram.edges ?? []).flatMap((edge) => [edge.from, edge.to]),
    ...(diagram.pulses ?? []).flatMap((pulse) => [pulse.from, pulse.to]),
    ...(diagram.highlight ?? []),
  ];
  for (const ref of refs) {
    if (!ids.has(ref)) issues.push({ level: "error", scene: sceneNo, message: `없는 상자 "${ref}"를 선·점·강조가 가리킵니다` });
  }
  // 겹침·넘침·잘림·작은 글자·빈 공간: 컴포넌트가 그리는 배치와 같은 계산으로 검사합니다.
  for (const problem of layoutProblems(layoutShortDiagram(diagram))) {
    issues.push({ level: "error", scene: sceneNo, message: problem });
  }
  return issues;
}

/** 글 머리 큰 그림(flow/<카테고리>/articles/*.shorts.ts)은 장면 하나 = 절 하나라 절 수만큼 길어질 수 있다. 이 상한은 그 경로에만 쓴다. */
export const ARTICLE_HEAD_SCENE_MAX = 24;

export function checkShortExplainer(spec: ShortExplainerSpec, options: { maxScenes?: number } = {}): ShortExplainerIssue[] {
  const issues: ShortExplainerIssue[] = [];
  const count = spec.scenes.length;
  const maxScenes = options.maxScenes ?? SHORT_SCENE_MAX;
  if (count < SHORT_SCENE_MIN || count > maxScenes) {
    issues.push({ level: "error", scene: 0, message: `장면 ${count}개 — ${SHORT_SCENE_MIN}~${maxScenes}개여야 합니다` });
  }
  if (!SHORT_SPEC_ID.test(spec.id)) {
    issues.push({ level: "error", scene: 0, message: `id "${spec.id}"는 소문자 단어를 하이픈으로 이은 형식이어야 합니다(각 단어는 글자로 시작)` });
  }
  if (!spec.question.trim()) issues.push({ level: "error", scene: 0, message: "질문이 비었습니다" });

  const labels = spec.scenes.map((scene) => scene.label);
  if (new Set(labels).size !== labels.length) {
    issues.push({ level: "error", scene: 0, message: "장면 label이 겹칩니다(조작부 버튼 key)" });
  }

  // 묶음 전체에서 그림에 한 번이라도 나온 상자 이름. 다른 장면 설명이 이 이름을 부르면 그 장면 그림에도 있어야 합니다.
  const vocabulary = new Set<string>();
  for (const scene of spec.scenes) {
    for (const node of scene.diagram.nodes) {
      if (normalizeShortText(node.label).length >= 2) vocabulary.add(node.label);
    }
  }

  spec.scenes.forEach((scene, index) => {
    const no = index + 1;
    const takeaway = scene.takeaway.replace(/\*\*/g, "");
    if (!takeaway.trim()) issues.push({ level: "error", scene: no, message: "결론 한 줄(takeaway)이 비었습니다" });
    if (/\n/.test(scene.takeaway)) issues.push({ level: "error", scene: no, message: "결론은 한 줄이어야 합니다" });
    if (takeaway.length > SHORT_TAKEAWAY_MAX) {
      issues.push({ level: "error", scene: no, message: `결론이 ${takeaway.length}자 — ${SHORT_TAKEAWAY_MAX}자 안으로 줄입니다` });
    }
    if ((scene.takeaway.match(/\*\*/g) ?? []).length % 2 !== 0) {
      issues.push({ level: "error", scene: no, message: "결론의 강조 표시 **가 짝이 맞지 않습니다" });
    }
    if (!scene.narration.trim()) issues.push({ level: "error", scene: no, message: "narration이 비었습니다" });
    if (scene.mentions.length === 0) issues.push({ level: "error", scene: no, message: "mentions가 비었습니다" });

    issues.push(...geometryIssues(scene.diagram, no));

    const text = normalizeShortText(sceneText(scene));
    for (const term of scene.mentions) {
      if (!text.includes(normalizeShortText(term))) {
        issues.push({ level: "error", scene: no, message: `mentions "${term}"가 결론·narration에 없습니다(쓰지 않는 말을 적었거나 표기가 다릅니다)` });
      }
      if (!drawnIn(scene.diagram, term)) {
        issues.push({ level: "error", scene: no, message: `"${term}"가 설명에는 있는데 이 장면 그림에는 없습니다` });
      }
    }

    // mentions에 빠뜨린 말도 잡습니다: 묶음 안 어느 그림의 상자 이름이 이 장면 설명에 나오면 이 장면 그림에도 있어야 합니다.
    const exempt = new Set([...(scene.textOnly ?? [])].map(normalizeShortText));
    for (const label of vocabulary) {
      const needle = normalizeShortText(label);
      if (exempt.has(needle) || !text.includes(needle)) continue;
      if (!drawnIn(scene.diagram, label)) {
        issues.push({ level: "error", scene: no, message: `설명이 "${label}"를 부르지만 이 장면 그림에는 없습니다(그리거나 textOnly에 이유와 함께 둡니다)` });
      }
    }

    // 장면마다 요소 하나만 더한다: 확대 장면이 아니면 앞 장면보다 새 상자가 세 개 이상 늘면 경고합니다.
    if (index > 0 && !scene.diagram.zoom && !spec.scenes[index - 1].diagram.zoom) {
      const before = new Set(spec.scenes[index - 1].diagram.nodes.map((node) => node.id));
      const added = scene.diagram.nodes.filter((node) => !before.has(node.id)).length;
      if (added >= 3) {
        issues.push({ level: "warning", scene: no, message: `앞 장면보다 상자가 ${added}개 늘었습니다 — 장면당 새 요소 하나가 원칙입니다` });
      }
    }
  });
  return issues;
}
