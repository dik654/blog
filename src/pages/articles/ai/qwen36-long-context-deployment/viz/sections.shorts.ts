import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. Q36L_THREE_SHORT ↔ #overview, Q36L_RELEASE_SHORT ↔ #release-check.
 * 값(262,144 · 1,010,000 · 262K · 128K)은 본문 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const S = (label: string, title: string, subtitle: string, nodes: ShortNode[], from: string, to: string, highlight: string[], takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight },
  takeaway,
  narration,
  mentions,
});

export const Q36L_THREE_SHORT: ShortExplainerSpec = {
  id: "q36l-three",
  tag: "세 문제",
  question: "길면 무엇이 문제일까?",
  scenes: [
    S("위치", "먼저 긴 위치를 표현해야 한다", "RoPE가 맡는 문제",
      [N("req", "요청 하나", "긴 입력", 0, 0, "accent"), N("pos", "위치 표현", "RoPE", 1, 1)], "req", "pos", ["req", "pos"],
      "**위치 표현**은 첫 번째 문제일 뿐이다",
      "요청 하나의 입력이 길어지면 먼저 그 위치 표현이 가능해야 한다.", ["요청 하나", "위치 표현"]),
    S("메모리", "KV와 state를 메모리에 담는다", "hybrid가 일부를 던다",
      [N("req", "요청 하나", "긴 입력", 0, 0, "muted"), N("pos", "위치 표현", "RoPE", 1, 1, "muted"), N("mem", "메모리 수용", "KV+state", 0, 2, "warn")], "pos", "mem", ["mem"],
      "**메모리 수용**은 위치 설정과 따로 따진다",
      "메모리 수용은 KV 기록과 recurrent state가 GPU에 들어가느냐의 문제다.", ["메모리 수용"]),
    S("회수", "들어가도 찾아와야 한다", "품질은 따로 검증",
      [N("pos", "위치 표현", "RoPE", 1, 1, "muted"), N("mem", "메모리 수용", "KV+state", 0, 2, "muted"), N("ret", "정보 회수", "끝 위치", 1, 3, "accent")], "mem", "ret", ["ret"],
      "**정보 회수**는 저절로 따라오지 않는다",
      "마지막 위치에서 정보 회수가 실제로 되는지는 길이·modality·runtime별로 검증한다.", ["정보 회수"]),
  ],
};

export const Q36L_RELEASE_SHORT: ShortExplainerSpec = {
  id: "q36l-release",
  tag: "배포 승인",
  question: "무엇을 남겨야 할까?",
  scenes: [
    S("구조", "어떤 모델인지부터 고정한다", "architecture receipt",
      [N("arch", "구조 기록", "revision", 0, 0, "accent"), N("prof", "승인 단위", "profile", 1, 3, "store")], "arch", "prof", ["arch"],
      "**구조 기록**이 승인 대상을 정한다",
      "구조 기록은 model·config revision과 RoPE·vision 필드, tokenization을 승인 단위에 묶는다.", ["구조 기록", "승인 단위"]),
    S("메모리", "dtype별로 나눠 적는다", "memory receipt",
      [N("arch", "구조 기록", "revision", 0, 0, "muted"), N("mem", "메모리 기록", "peak 분리", 1, 1, "warn"), N("prof", "승인 단위", "profile", 1, 3, "store")], "mem", "prof", ["mem"],
      "**메모리 기록**은 계산값과 peak를 나란히 둔다",
      "메모리 기록에는 weight·KV·state를 나눠 적고, 128K 계산값과 warmup peak의 차이를 남긴다.", ["메모리 기록"]),
    S("커널", "어느 경로로 돌았는지 남긴다", "kernel receipt",
      [N("mem", "메모리 기록", "peak 분리", 1, 1, "muted"), N("ker", "커널 기록", "fast 여부", 0, 2, "base"), N("prof", "승인 단위", "profile", 1, 3, "store")], "ker", "prof", ["ker"],
      "**커널 기록**은 fallback 여부를 드러낸다",
      "커널 기록은 prefill·decode의 attention backend와 Delta의 fast·fallback kernel을 적는다.", ["커널 기록"]),
    S("품질", "못 미치면 되돌린다", "quality·rollback",
      [N("ker", "커널 기록", "fast 여부", 0, 2, "muted"), N("q", "품질 기록", "위치별", 1, 1, "accent"), N("prof", "승인 단위", "profile", 1, 3, "store")], "q", "prof", ["q", "prof"],
      "**품질 기록**이 미달이면 승인하지 않는다",
      "품질 기록이 기준에 못 미치면 native 길이·non-MTP 승인 단위로 되돌린다.", ["품질 기록", "승인 단위"]),
  ],
};
