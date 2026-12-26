// 장면 1 overview, 2 store-integrity, 3 alias-promotion, 4 deployment-parity, 5 failure-paths
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/model-artifact-registry(4권 1부 7.2). 장 흐름의 "모델 등록" 칸(C1·R1)을 확대한 그림이다.
 * 주인공 ‘자료 한 행’(분홍 원)은 C0·R0에 있고, 절마다 그 행이 겪는 일이 다음 모양으로 바뀐다. 숫자는 모두 글의 값(대부분 설명용 가정)이다.
 */
const ZOOM = { path: ["자료에서 모델", "등록·재현", "모델 등록"], origin: { x: 222, y: 99 } } as const;

type Tone = ShortNode["tone"];
type Box = readonly [label: string, role: string, tone?: Tone];
const SLOTS = [
  { id: "a", x: C[1], y: R[0] },
  { id: "b", x: C[1], y: R[1] },
  { id: "c", x: C[0], y: R[1] },
  { id: "d", x: C[0], y: R[2] },
] as const;

/** 자료 한 행에서 a→b→c→d로 이어지는 같은 길. */
function scene(label: string, title: string, subtitle: string, rowRole: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: rowRole, x: C[0], y: R[0], tone: "accent" }];
  boxes.forEach(([l, role, tone], i) => nodes.push({ ...SLOTS[i], label: l, role, tone: tone ?? (i === boxes.length - 1 ? "accent" : "base") }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-registry",
  tag: "7.2 모델 등록",
  question: "승인한 것이 도나?",
  scenes: [
    scene("v21 승인", "승인한 v21이 요청을 처리하는 v21인가", "1절 · run-27", "추론에 쓰임", [["run-27", "모델 파일"], ["v21", "고정 버전"], ["Champion", "별명"], ["endpoint", "v21 읽음?"]], "**v21**의 이름이 같아도 **endpoint**를 따로 확인한다", "자료 한 행에 답하는 모델 파일을 run-27이 만들어 v21로 등록한다. Champion 별명을 승인했고 endpoint도 v21을 읽었다고 보고한다.", ["자료 한 행", "run-27", "v21", "Champion", "endpoint"]),
    scene("두 저장소", "행과 파일 네 개를 함께 살린다", "2절 · 재생 가능 판정", "입력 명세와 검사", [["backend DB", "실행 기록"], ["파일 4개", "object store"], ["digest 검사", "네 파일 모두"], ["tokenizer 없음", "재생 불가", "warn"]], "**파일 4개** 중 하나라도 빠지면 다시 실행 못 한다", "backend DB의 버전 행만 남고 파일 4개 가운데 하나가 지워지면 다시 실행 못 한다. digest 검사를 모두 통과해야 하며 tokenizer 없음은 재생 불가다.", ["backend DB", "파일 4개", "digest 검사", "tokenizer 없음"]),
    scene("고정", "움직이는 별명 대신 v21을 적는다", "3절 · promotion-84", "같은 판이 답함", [["Champion", "v21 → v25"], ["해석", "v21 고정"], ["digest 확인", "bytes 비교"], ["promotion-84", "승인자·시각"]], "**promotion-84**에는 v21과 digest 확인을 남긴다", "Champion은 나중에 v25로 옮겨 갈 수 있다. 승인 시각에 해석해 v21을 고정하고 digest 확인 뒤 promotion-84에 적는다.", ["Champion", "해석", "digest 확인", "promotion-84"]),
    scene("대조", "READY만으로는 모자란다", "4절 · canary 90·10", "응답을 받음", [["배포 명세", "v21 고정"], ["새 Pod", "attestation"], ["READY·v17", "실패", "warn"], ["대조 통과", "트래픽 허용"]], "**READY·v17**은 실패이고 **대조 통과**만 트래픽을 받는다", "배포 명세에 v21을 넣고 새 Pod가 attestation을 낸다. READY·v17이면 실패이고 버전과 digest 대조 통과 뒤에 트래픽을 준다.", ["배포 명세", "새 Pod", "READY·v17", "대조 통과"]),
    scene("갈림", "어디서 깨졌나에 따라 대응이 다르다", "5절 · 다섯 상태", "요청이 멈춤", [["object 없음", "promotion 전", "warn"], ["Champion v25", "과거 기록 정상"], ["config 불일치", "트래픽 전 차단", "warn"], ["책임 분리", "writer 따로"]], "**config 불일치**는 재배포, **object 없음**은 복구다", "object 없음이면 promotion 전에 막고, Champion v25는 과거 기록이면 정상이다. config 불일치는 트래픽 전에 막고 책임 분리를 한다.", ["object 없음", "Champion v25", "config 불일치", "책임 분리"]),
  ],
};
