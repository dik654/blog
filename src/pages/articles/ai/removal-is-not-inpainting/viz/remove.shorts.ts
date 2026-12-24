import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(채우도록 학습된 도구) → absence-not-drawable → propagation → tool-contract → remove-gate.
 * 사례: 배경 앞의 가방을 마스크로 가리고 "지워"라고 요청. 값은 그리지 않는다.
 */
const REQ = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "req", label: "요청", role: "가방 마스크", x: C[0], y: R[0], tone });
const DIFF = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "diff", label: "확산 모델", role: "마스크를 채움", x: C[1], y: R[0], tone });
const BG = (tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "bg", label: "배경", role: "마스크 밖", x: C[0], y: R[1], tone });
const BAG = (tone: ShortNode["tone"] = "warn"): ShortNode => ({ id: "bag", label: "새 가방", role: "다른 물체가 생김", x: C[0], y: R[1], tone });
const ERASE = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "erase", label: "제거 모델", role: "주변을 이어 채움", x: C[1], y: R[1], tone });
const CONTRACT = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "contract", label: "도구 계약", role: "프롬프트 칸 없음", x: C[0], y: R[2], tone });
const CHECK = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "check", label: "검사", role: "새 물체가 없나", x: C[1], y: R[2], tone });

export const REMOVAL_SHORT: ShortExplainerSpec = {
  id: "removal-contract",
  tag: "지우기 도구 계약",
  question: "가방을 지워 달라는데 왜 다른 가방이 생길까?",
  scenes: [
    {
      label: "요청",
      title: "가방을 마스크로 가리고 지워 달라고 합니다",
      subtitle: "확산 모델에 그대로 보냅니다",
      diagram: {
        nodes: [REQ("accent"), DIFF(), BG()],
        edges: [{ from: "req", to: "diff" }, { from: "req", to: "bg", dir: "none" }],
        pulses: [{ from: "req", to: "diff", kind: "request" }],
        highlight: ["req"],
      },
      takeaway: "**확산 모델**은 마스크를 채우도록 학습됐습니다",
      narration: "가방을 가린 요청이 확산 모델에 들어가고 배경은 마스크 밖에 남습니다. 이 모델은 마스크 영역을 그럴듯하게 채우는 일로 학습돼 있어 비워 두는 선택지가 없습니다.",
      mentions: ["확산 모델", "배경"],
    },
    {
      label: "결과",
      title: "비워지는 대신 다른 물체가 생깁니다",
      subtitle: "없음은 그릴 수 있는 대상이 아닙니다",
      diagram: {
        nodes: [REQ("muted"), DIFF(), BAG()],
        edges: [{ from: "req", to: "diff" }, { from: "diff", to: "bag" }],
        pulses: [{ from: "diff", to: "bag", kind: "payload" }],
        highlight: ["bag"],
      },
      takeaway: "채우는 도구는 **새 가방**을 그려 넣습니다",
      narration: "확산 모델은 마스크 안에 그럴듯한 내용을 만들어 넣으므로 가방 자리에 다른 가방이 생기기 쉽습니다. 이것은 모델을 바꿔도 되풀이될 수 있는 도구의 성질입니다.",
      mentions: ["새 가방", "확산 모델"],
    },
    {
      label: "제거",
      title: "제거 전용 모델은 주변에서 이어 채웁니다",
      subtitle: "무엇을 그릴지 말하지 않습니다",
      diagram: {
        nodes: [REQ(), DIFF("muted"), BAG("muted"), ERASE("accent")],
        edges: [{ from: "req", to: "diff", dir: "none" }, { from: "req", to: "erase" }],
        pulses: [{ from: "req", to: "erase", kind: "request" }],
        highlight: ["erase"],
      },
      takeaway: "**제거 모델**은 마스크 주변 질감을 이어 갑니다",
      narration: "제거 모델은 마스크 주변의 질감과 구조를 마스크 안으로 이어 가도록 학습됩니다. 설명 문장을 받지 않으니 새 물체를 지어낼 통로가 없습니다.",
      mentions: ["제거 모델"],
    },
    {
      label: "계약",
      title: "도구에는 프롬프트 칸을 두지 않습니다",
      subtitle: "확장도 기본 0입니다",
      diagram: {
        nodes: [REQ("muted"), ERASE(), CONTRACT("accent")],
        edges: [{ from: "req", to: "erase" }, { from: "contract", to: "erase" }],
        pulses: [{ from: "contract", to: "erase", kind: "request" }],
        highlight: ["contract"],
      },
      takeaway: "**도구 계약**이 새 물체의 통로를 닫습니다",
      narration: "도구 계약은 제거 모델에 설명을 넣는 칸을 없애고 마스크 확장 기본값을 0으로 둡니다. 칸이 있으면 호출하는 쪽이 채우고, 그러면 물체를 그리는 모델로 돌아갑니다.",
      mentions: ["도구 계약", "제거 모델"],
    },
    {
      label: "검사",
      title: "결과에 새 물체와 이웃 훼손이 없는지 봅니다",
      subtitle: "마스크 밖은 바닥값만큼만 변해야 합니다",
      diagram: {
        nodes: [ERASE(), CONTRACT("muted"), CHECK("accent")],
        edges: [{ from: "erase", to: "check" }, { from: "contract", to: "erase", dir: "none" }],
        pulses: [{ from: "erase", to: "check", kind: "payload" }],
        highlight: ["check"],
      },
      takeaway: "**검사**가 새 물체와 이웃 훼손을 가립니다",
      narration: "제거 모델의 결과는 검사로 넘어갑니다. 마스크 안에 새 물체가 없는지, 밖은 바닥값을 넘어 변하지 않았는지 눈과 지표로 함께 봅니다.",
      mentions: ["검사", "제거 모델"],
    },
  ],
};
