import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(밤에 노는 GPU) → contract(파일 제출·24시간) → lane-math·deadline(빈 자리에 채움)
 *   → shared-pool(대화형이 돌아오면 회수) → contract(결과 파일) → deadline(마감 넘김).
 * 사례: 풀 16 GPU를 대화형과 배치가 나눠 씀. 숫자는 ../../batch-inference-lane-and-shared-pool.tsx 머리 주석(모두 가정).
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const APP: ShortNode = { id: "app", label: "호출 앱", role: "요청을 보냄", x: C[0], y: R[0] };
const SERVE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "serve", label: "대화형 서빙", role, x: C[1], y: R[0], tone });
const GPU = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "gpu", label: "빈 GPU", role, x: C[1], y: R[1], tone });
const INTAKE: ShortNode = { id: "intake", label: "접수 대기열", role: "마감 24시간", x: C[0], y: R[1], tone: "store" };
const RESULT: ShortNode = { id: "result", label: "결과 파일", role: "건별 id로 맞춤", x: C[1], y: R[2], tone: "store" };
const EXPIRE: ShortNode = { id: "expire", label: "만료 표시", role: "마감을 넘긴 건", x: C[0], y: R[2], tone: "warn" };

export const BATCH_LANE_SHORT: ShortExplainerSpec = {
  id: "batch-inference-lane",
  tag: "운영 · 배치 추론 차선",
  question: "당장 답이 필요 없는 요청은 어디로 보내나?",
  scenes: [
    {
      label: "빈 자리",
      title: "대화형만 받으면 밤에 GPU가 놉니다",
      subtitle: "낮에 12장, 밤에 4장만 씁니다",
      diagram: {
        nodes: [APP, SERVE("바로 응답"), GPU("밤에 노는 자리")],
        edges: [{ from: "app", to: "serve", label: "요청" }],
        pulses: [{ from: "app", to: "serve", kind: "request" }],
        highlight: ["gpu"],
      },
      takeaway: "밤에는 **빈 GPU**가 남습니다",
      narration: "호출 앱이 대화형 서빙에 요청을 보내면 바로 응답을 받습니다. 대화형은 밤에 적게 쓰므로 빈 GPU가 남습니다.",
      mentions: ["호출 앱", "대화형 서빙", "빈 GPU"],
    },
    {
      label: "제출",
      title: "급하지 않은 일은 파일로 한꺼번에 맡깁니다",
      subtitle: "요청 수만 건과 24시간 마감",
      diagram: {
        nodes: [APP, SERVE("바로 응답", "muted"), GPU("밤에 노는 자리"), INTAKE],
        edges: [{ from: "app", to: "serve", dir: "none", dashed: true }, { from: "app", to: "intake", label: "파일" }],
        pulses: [{ from: "app", to: "intake", kind: "payload" }],
        highlight: ["intake"],
      },
      takeaway: "배치는 **접수 대기열**에 파일로 들어갑니다",
      narration: "호출 앱이 급하지 않은 요청을 파일 하나로 접수 대기열에 맡깁니다. 응답 대신 24시간 안에 끝낸다는 마감을 받습니다.",
      mentions: ["호출 앱", "접수 대기열", "파일"],
    },
    {
      label: "채움",
      title: "빈 GPU가 생기면 대기열에서 꺼내 채웁니다",
      subtitle: "밤 12장이면 4.6시간",
      diagram: {
        nodes: [APP, SERVE("바로 응답", "muted"), GPU("배치를 처리", "accent"), INTAKE],
        edges: [{ from: "app", to: "intake" }, { from: "intake", to: "gpu", label: "일감" }],
        pulses: [{ from: "intake", to: "gpu", kind: "payload" }],
        highlight: ["gpu"],
      },
      takeaway: "빈 자리에 **일감**을 넣어 가동률을 올립니다",
      narration: "접수 대기열이 일감을 빈 GPU로 보냅니다. 장비를 따로 사지 않고 쉬던 시간을 채웁니다.",
      mentions: ["접수 대기열", "빈 GPU", "일감"],
    },
    {
      label: "회수",
      title: "대화형이 늘면 배치가 먼저 물러납니다",
      subtitle: "아침에 4장에서 12장으로",
      diagram: {
        nodes: [APP, SERVE("자리를 요구", "accent"), GPU("배치가 물러남", "warn"), INTAKE],
        edges: [{ from: "app", to: "intake" }, { from: "intake", to: "gpu" }, { from: "serve", to: "gpu", label: "회수" }],
        pulses: [{ from: "serve", to: "gpu", kind: "request" }],
        highlight: ["serve"],
      },
      takeaway: "대화형이 **회수**하면 배치가 내줍니다",
      narration: "대화형 서빙이 자기 몫 안에서 자리를 요구하면 빈 GPU에서 돌던 배치가 선점됩니다. 일감 조각이 작을수록 잃는 것이 적습니다.",
      mentions: ["대화형 서빙", "빈 GPU", "회수"],
    },
    {
      label: "결과",
      title: "끝난 건은 결과 파일에 모읍니다",
      subtitle: "순서가 달라도 id로 맞춥니다",
      diagram: {
        nodes: [APP, SERVE("자리를 요구", "muted"), GPU("배치가 물러남", "muted"), INTAKE, RESULT],
        edges: [{ from: "app", to: "intake" }, { from: "intake", to: "gpu" }, { from: "gpu", to: "result", label: "저장" }],
        pulses: [{ from: "gpu", to: "result", kind: "payload" }],
        highlight: ["result"],
      },
      takeaway: "건마다 **결과 파일**에 저장되어 보존됩니다",
      narration: "빈 GPU가 끝낸 건은 결과 파일에 저장됩니다. 쫓겨나도 저장된 건은 잃지 않고, 앱은 건별 id로 결과를 맞춥니다.",
      mentions: ["빈 GPU", "결과 파일", "저장"],
    },
    {
      label: "만료",
      title: "마감을 넘긴 건은 만료로 돌려줍니다",
      subtitle: "조용히 버리지 않습니다",
      diagram: {
        nodes: [APP, SERVE("자리를 요구", "muted"), GPU("배치가 물러남", "muted"), INTAKE, RESULT, EXPIRE],
        edges: [{ from: "app", to: "intake" }, { from: "intake", to: "gpu" }, { from: "gpu", to: "result" }, { from: "intake", to: "expire", label: "24시간" }],
        pulses: [{ from: "intake", to: "expire", kind: "payload" }],
        highlight: ["expire"],
      },
      takeaway: "못 끝낸 건은 **만료 표시**로 알립니다",
      narration: "24시간 안에 처리되지 못한 건은 접수 대기열에서 만료 표시로 돌려줍니다. 호출 앱이 빠진 건을 알고 다시 낼 수 있어야 합니다.",
      mentions: ["접수 대기열", "만료 표시", "호출 앱"],
    },
  ],
};
