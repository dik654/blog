import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/model-artifact-registry의 절 머리 흐름 그림. 구체물은 승인한 v21과 필수 파일 네 개다.
 * 절 본문 앞에서 그 절의 흐름을 먼저 보인다. 숫자는 모두 해당 절 본문의 값(대부분 설명용 가정)이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, from: string, tone?: ShortNode["tone"]];
interface Step {
  label: string;
  title: string;
  subtitle: string;
  /** 앞에서부터 그림에 놓는 상자 수 */
  show: number;
  takeaway: string;
  narration: string;
  mentions: readonly string[];
  /** 이 장면에서 바뀌는 상자의 역할 말 */
  roles?: Readonly<Record<string, string>>;
}

/** 상자를 장면마다 앞에서부터 더해 가며 from → 자기 선을 잇는다. 마지막으로 더한 상자가 켜진다. */
function flow(tag: string, question: string, boxes: readonly Box[], steps: readonly Step[]): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: steps.map(({ show, roles, ...text }) => {
      const shown = boxes.slice(0, show);
      const nodes = shown.map(([key, label, role, col, row, , tone], i): ShortNode => ({ id: key, label, role: roles?.[key] ?? role, x: C[col], y: R[row], tone: tone ?? (i === shown.length - 1 ? "accent" : "base") }));
      const edges = shown.filter((box) => box[5] !== "").map((box) => ({ from: box[5], to: box[0] }));
      const last = edges[edges.length - 1];
      return { ...text, diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [shown[shown.length - 1][0]] } };
    }),
  };
}

export const MR_STORE: ShortExplainerSpec = {
  id: "registry-store",
  ...flow(
  "2절 두 저장소",
  "다시 읽을 수 있나?",
  [
    ["db", "backend DB", "행·URI", 0, 0, ""],
    ["obj", "object store", "파일 4개", 0, 1, "db"],
    ["chk", "네 검사", "존재·읽기·값", 1, 1, "obj"],
    ["gate", "replayable", "전부 참일 때", 1, 2, "chk"],
  ],
  [
    { label: "저장", title: "기록과 바이트는 다른 곳에 있다", subtitle: "두 저장소", show: 2, takeaway: "**backend DB**만 살아도 모델은 못 읽는다", narration: "backend DB에는 행과 URI가, object store에는 파일 4개가 있다.", mentions: ["backend DB", "object store"] },
    { label: "검사", title: "파일마다 존재·읽기·digest·schema를 본다", subtitle: "네 가지 검사", show: 3, takeaway: "**네 검사**를 파일마다 한다", narration: "파일마다 네 검사를 한다.", mentions: ["네 검사"] },
    { label: "판정", title: "하나라도 거짓이면 대상에서 뺀다", subtitle: "AND", show: 4, takeaway: "**replayable**은 전부 참일 때다", narration: "하나라도 실패하면 replayable을 false로 두고 promotion에서 뺀다.", mentions: ["replayable"] },
  ],
  ),
};

export const MR_PARITY: ShortExplainerSpec = {
  id: "registry-parity",
  ...flow(
  "4절 대조",
  "READY면 끝인가?",
  [
    ["spec", "배포 명세", "v21 고정", 0, 0, ""],
    ["pod", "새 Pod", "attestation", 0, 1, "spec"],
    ["cmp", "다섯 항목", "버전·digest", 1, 1, "pod"],
    ["traf", "트래픽", "모두 참일 때", 1, 2, "cmp"],
  ],
  [
    { label: "명세", title: "controller가 v21을 명세에 고정한다", subtitle: "promotion-84를 읽음", show: 2, takeaway: "**새 Pod**가 읽은 값을 보고한다", narration: "배포 명세에 v21을 고정하고 새 Pod는 실행 attestation을 낸다.", mentions: ["배포 명세", "새 Pod"] },
    { label: "비교", title: "버전과 세 digest, smoke를 견준다", subtitle: "다섯 항목", show: 3, takeaway: "**다섯 항목**이 모두 같아야 한다", narration: "버전, bundle, container, config digest와 smoke를 다섯 항목으로 견준다.", mentions: ["다섯 항목"] },
    { label: "허용", title: "모두 참일 때만 트래픽을 준다", subtitle: "canary 90·10", show: 4, takeaway: "READY만으로 **트래픽**을 주지 않는다", narration: "모두 참일 때만 트래픽을 허용한다. canary의 90%·10%는 기록에 있으면 정상이다.", mentions: ["트래픽"] },
  ],
  ),
};

export const MR_FAIL: ShortExplainerSpec = {
  id: "registry-fail",
  ...flow(
  "5절 실패",
  "어디서 막나?",
  [
    ["store", "저장 실패", "object 하나 없음", 0, 0, ""],
    ["alias", "별명 이동", "v25, 과거는 v21", 0, 1, "store"],
    ["par", "배포 실패", "READY, v17", 1, 1, "alias", "warn"],
    ["own", "책임 분리", "writer 따로", 1, 2, "par"],
  ],
  [
    { label: "저장", title: "파일이 없으면 promotion 전에 막는다", subtitle: "재생 불가", show: 2, takeaway: "**저장 실패**는 promotion 전에 막는다", narration: "저장 실패는 같은 복구 시점의 object를 되살리고, 별명 이동은 정상 과거 기록이면 막지 않는다.", mentions: ["저장 실패", "별명 이동"] },
    { label: "배포", title: "v17을 읽은 Pod는 편입 전에 막는다", subtitle: "endpoint READY", show: 3, takeaway: "**배포 실패**는 편입 전에 막는다", narration: "READY라도 v17을 읽은 배포 실패는 Service 편입 전에 막는다.", mentions: ["배포 실패"] },
    { label: "책임", title: "복구와 승인, 배포의 책임을 나눈다", subtitle: "identity 전달", show: 4, takeaway: "레지스트리가 모두 복구해 주지 않는다", narration: "저장소 복구, 승인, 배포 controller, runtime probe는 책임 분리가 되어 있어야 한다.", mentions: ["책임 분리"] },
  ],
  ),
};
