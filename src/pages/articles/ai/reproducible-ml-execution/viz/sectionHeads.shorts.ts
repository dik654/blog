import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/reproducible-ml-execution의 절 머리 흐름 그림. 구체물은 승인한 v21을 다시 돌리는 repro-31이다.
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

export const RE_EQUIV: ShortExplainerSpec = {
  id: "repro-equiv",
  ...flow(
  "2절 같음",
  "무엇을 같다고?",
  [
    ["byte", "bundle", "byte 단위", 0, 0, ""],
    ["num", "tensor", "수치 오차", 0, 1, "byte"],
    ["dist", "여러 seed", "분포", 1, 1, "num"],
    ["beh", "중요 구간", "행동 기준", 1, 2, "dist"],
  ],
  [
    { label: "파일", title: "파일은 byte, tensor는 오차로 본다", subtitle: "대상별 기준", show: 2, takeaway: "**bundle**은 digest로 견준다", narration: "v21 bundle은 byte 단위로, 중간 tensor는 수치 오차로 본다.", mentions: ["bundle", "tensor"] },
    { label: "분포", title: "여러 seed의 지표는 분포로 본다", subtitle: "평균만으론 부족", show: 3, takeaway: "**여러 seed**는 분포를 본다", narration: "평균만 같으면 된다고 하면 중요한 구간의 회귀가 숨을 수 있어 여러 seed의 분포를 본다.", mentions: ["여러 seed"] },
    { label: "행동", title: "출시 결정은 중요 구간의 행동으로 본다", subtitle: "behavioral gate", show: 4, takeaway: "**중요 구간**은 따로 판정한다", narration: "출시 결정은 중요 구간의 행동 기준으로 한다.", mentions: ["중요 구간"] },
  ],
  ),
};

export const RE_SEED: ShortExplainerSpec = {
  id: "repro-seed",
  ...flow(
  "3절 난수",
  "같은 seed면 될까?",
  [
    ["root", "root seed", "24017", 0, 0, ""],
    ["coord", "좌표 묶음", "용도·rank·worker", 0, 1, "root"],
    ["hash", "고정 hash", "버전 기록", 1, 1, "coord"],
    ["man", "seed 목록", "manifest", 1, 2, "hash"],
  ],
  [
    { label: "복사", title: "그대로 복사하면 순서가 겹친다", subtitle: "모든 worker에 24017", show: 2, takeaway: "**좌표 묶음**으로 흐름을 나눈다", narration: "root seed를 모두에게 넣지 않고 용도·rank·worker·epoch를 묶은 좌표 묶음을 쓴다.", mentions: ["root seed", "좌표 묶음"] },
    { label: "파생", title: "고정한 hash로 child seed를 뽑는다", subtitle: "길이 구분 직렬화", show: 3, takeaway: "**고정 hash** 버전을 함께 남긴다", narration: "좌표를 직렬화해 고정 hash로 64-bit seed를 만든다.", mentions: ["고정 hash"] },
    { label: "기록", title: "만든 seed 목록을 증명 묶음에 넣는다", subtitle: "다시 계산", show: 4, takeaway: "**seed 목록**도 증명 묶음이다", narration: "만든 seed 목록과 버전을 실행 증명 묶음에 넣는다.", mentions: ["seed 목록"] },
  ],
  ),
};

export const RE_CLEAN: ShortExplainerSpec = {
  id: "repro-clean",
  ...flow(
  "4절 빈 worker",
  "언제 멈추나?",
  [
    ["proof", "증명값 대조", "실행 전", 0, 0, ""],
    ["stop", "시작 차단", "digest 다름", 0, 1, "proof", "warn"],
    ["run", "실행", "모두 맞을 때", 1, 1, "stop"],
    ["diff", "최초 차이", "step 820", 1, 2, "run", "warn"],
  ],
  [
    { label: "전", title: "승인 digest와 다르면 시작하지 않는다", subtitle: "d18c와 91ef", show: 2, takeaway: "**시작 차단** 뒤 worker를 버린다", narration: "증명값 대조에서 container가 다르면 시작 차단하고 worker를 폐기한다.", mentions: ["증명값 대조", "시작 차단"] },
    { label: "실행", title: "입력·환경·명령이 맞으면 실행한다", subtitle: "같은 명령", show: 3, takeaway: "**실행**은 모두 맞을 때만 한다", narration: "올바른 image로 다시 만든 뒤 실행을 한다.", mentions: ["실행"] },
    { label: "후", title: "실행 뒤에는 처음 달라진 곳을 남긴다", subtitle: "순서대로 대조", show: 4, takeaway: "**최초 차이**는 step 820의 logits다", narration: "입력, 환경, 난수를 대조한 뒤 최초 차이를 step 820 logits로 보고한다.", mentions: ["최초 차이"] },
  ],
  ),
};
