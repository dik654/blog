// 장면 1 overview, 장면 2 visibility, 장면 3 encoder-boundary, 장면 4 paper-bert
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/bert(1권 3부 11장 11.1절). 장 층(chapter:encoder-bert)의 "BERT" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글에서는 ‘은행에서 대출을 받았다’의 토큰 줄이다.
 * 숫자는 모두 글에 있는 값이다: 길이 5에서 위치 2(query 2)는 key 0…4를 읽고, 마지막 두 칸이 PAD이면 0…2만 남는다.
 * 질문 하나: 입력이 이미 모두 있을 때 각 위치를 양쪽 문맥으로 어떻게 다시 표현할까?
 */
const ZOOM = { path: ["1권 이론", "인코더와 BERT", "BERT"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 숫자 묶음(req)에서 시작해 s1→s2→s3으로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "숫자 묶음", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-bert",
  tag: "BERT 인코더",
  question: "양쪽 문맥은 어떻게 읽을까?",
  scenes: [
    scene(
      "개요",
      "이미 주어진 입력의 각 위치를 양쪽 문맥으로 다시 표현한다",
      "1절 · 생성이 아니라 다시 표현",
      "문장 토큰 줄",
      [["전체 입력", "이미 모두 있음"], ["대출 위치", "양쪽을 읽음"]],
      "BERT의 핵심은 **입력 전체**를 읽는 인코더 가시성이다",
      "숫자 묶음은 ‘은행에서 대출을 받았다’의 토큰 줄이다. 입력 전체가 이미 주어져 있어서 ‘대출’ 위치는 왼쪽 ‘은행’과 오른쪽 ‘받았다’를 모두 읽고, 그 결과로 양쪽 문맥이 반영된 상태를 만든다.",
      ["숫자 묶음", "전체 입력", "대출 위치"],
    ),
    scene(
      "가시성",
      "허용된 key 위에서만 softmax를 계산한다",
      "2절 · 길이 5에서 위치 2",
      "길이 5",
      [["허용 key", "위치 2는 0…4"], ["PAD 닫기", "0…2만 남음"], ["softmax", "허용 key 위만"]],
      "**PAD key**만 닫고 남은 key 위에서 비율을 정한다",
      "길이 5의 실제 토큰이면 위치 2는 key 0…4를 모두 읽는다. 마지막 두 칸이 PAD이면 key 3·4를 모든 위치에서 닫아 0…2만 남고, softmax는 이 허용 key끼리만 합이 1이 되도록 비율을 정한다.",
      ["숫자 묶음", "허용 key", "PAD 닫기", "softmax"],
    ),
    scene(
      "경계",
      "양방향은 두 방향으로 생성한다는 뜻이 아니다",
      "3절 · 디코더와 스트리밍",
      "다 주어진 입력",
      [["BERT 인코더", "양쪽 실제 key"], ["인과 디코더", "prefix 0…i만", "warn"], ["스트리밍", "오른쪽 미도착", "warn"]],
      "미래가 아직 없으면 **같은 가시성**을 그대로 쓸 수 없다",
      "BERT 인코더는 이미 주어진 입력의 모든 실제 위치를 읽는다. 인과 디코더는 위치 i가 prefix 0…i만 읽으며 다음 토큰을 순차로 만들고, 스트리밍은 오른쪽 토큰이 아직 오지 않은 시점이라 BERT의 가시성을 그대로 쓸 수 없다.",
      ["숫자 묶음", "BERT 인코더", "인과 디코더", "스트리밍"],
    ),
    scene(
      "논문",
      "원 논문의 주장은 사전학습과 미세조정 범위에서 읽는다",
      "4절 · Devlin 등의 BERT",
      "다 주어진 입력",
      [["원 논문", "MLM·NSP 사전학습"], ["미세조정", "여러 이해 작업"], ["한계", "생성기 아님", "warn"]],
      "모든 인코더 방식의 **보편 최적**이라는 뜻은 아니다",
      "원 논문은 깊은 양방향 트랜스포머 인코더를 MLM과 NSP로 사전학습하고 여러 언어 이해 작업에 미세조정한다. 자유 형식 생성기라는 뜻도, 모든 인코더 방식의 보편 최적이라는 뜻도 아니다.",
      ["숫자 묶음", "원 논문", "미세조정", "한계"],
    ),
  ],
};
