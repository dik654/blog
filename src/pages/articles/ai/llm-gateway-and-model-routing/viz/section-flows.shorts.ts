import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/llm-gateway-and-model-routing의 절 머리 흐름 그림. problem·routing·cascade 절은 기존 그림이 절 전체를 보이므로
 * gateway-unified-api와 fallback-model 절에만 둔다. 구체물은 글 머리 그림과 같은 요청 하나다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "요청 하나", role, C[0], R[0], "accent");

export const GW_UNIFIED: ShortExplainerSpec = {
  id: "gw-unified",
  tag: "2절 gateway",
  question: "API 차이는 누가 흡수하나?",
  scenes: [
    {
      label: "직접 호출",
      title: "provider마다 schema가 제각각이다",
      subtitle: "코드가 갈래마다 늘어난다",
      diagram: { nodes: [REQ("앱의 호출"), N("oa", "OpenAI", "schema A", C[1], R[0]), N("an", "Anthropic", "schema B", C[1], R[1])], edges: [{ from: "req", to: "oa" }, { from: "req", to: "an" }] },
      takeaway: "**요청 하나**의 모양이 provider마다 다르다",
      narration: "요청 하나를 OpenAI와 Anthropic에 각각 보내려면 서로 다른 schema를 맞춰야 한다. 앱 코드가 provider를 따라 갈라진다.",
      mentions: ["요청 하나", "OpenAI", "Anthropic"],
    },
    {
      label: "중개",
      title: "가운데 계층이 호출 형식을 하나로 만든다",
      subtitle: "unified model API",
      diagram: { nodes: [REQ("앱의 호출"), N("gw", "gateway", "하나의 형식", C[0], R[1], "accent"), N("oa", "OpenAI", "schema A", C[1], R[0]), N("an", "Anthropic", "schema B", C[1], R[1])], edges: [{ from: "req", to: "gw" }, { from: "gw", to: "oa" }, { from: "gw", to: "an" }], pulses: [{ from: "req", to: "gw", kind: "request" }], highlight: ["gw"] },
      takeaway: "**gateway**가 schema 차이를 감춘다",
      narration: "gateway가 앱에서 같은 형식의 호출을 받아 provider의 형식으로 바꾼다. 앱 코드는 provider가 바뀌어도 그대로다.",
      mentions: ["gateway"],
    },
    {
      label: "endpoint",
      title: "실제 주소와 인증은 endpoint가 가진다",
      subtitle: "같은 alias 뒤에 여럿 등록",
      diagram: { nodes: [REQ("앱의 호출"), N("gw", "gateway", "하나의 형식", C[0], R[1]), N("oa", "OpenAI", "schema A", C[1], R[0]), N("an", "Anthropic", "schema B", C[1], R[1]), N("ep", "endpoint", "주소·인증", C[0], R[2], "accent")], edges: [{ from: "req", to: "gw" }, { from: "gw", to: "ep" }, { from: "gw", to: "oa" }, { from: "gw", to: "an" }], highlight: ["ep"] },
      takeaway: "**endpoint**를 여럿 둔다고 선택이 정해지진 않는다",
      narration: "endpoint는 요청을 실제로 처리하는 주소와 인증 정보다. 같은 model 이름 뒤에 여럿 등록해도 어느 것을 고를지는 router의 일이다.",
      mentions: ["endpoint"],
    },
  ],
};

export const GW_FALLBACK: ShortExplainerSpec = {
  id: "gw-fallback",
  tag: "5절 fallback",
  question: "실패하면 어디로 가나?",
  scenes: [
    {
      label: "호출",
      title: "확신도 낮은 답 뒤에 상위 model을 부른다",
      subtitle: "cascade의 전환",
      diagram: { nodes: [REQ("확신도 0.42"), N("hi", "상위 model", "호출 중", C[1], R[0], "accent"), N("lo", "저비용 model", "0.42", C[0], R[1], "muted")], edges: [{ from: "req", to: "lo" }, { from: "req", to: "hi" }], pulses: [{ from: "req", to: "hi", kind: "request" }] },
      takeaway: "**요청 하나**가 **상위 model**로 올라간다",
      narration: "요청 하나는 낮은 확신도 때문에 상위 model에 다시 보내졌다. 여기까지는 품질 신호를 따른 것이다.",
      mentions: ["요청 하나", "상위 model"],
    },
    {
      label: "실패",
      title: "답을 받기 전에 timeout이 난다",
      subtitle: "실행 실패라는 다른 신호",
      diagram: { nodes: [REQ("확신도 0.42"), N("hi", "상위 model", "timeout", C[1], R[0], "warn"), N("lo", "저비용 model", "0.42", C[0], R[1], "muted"), N("sig", "실패 신호", "timeout·5xx", C[1], R[1], "warn")], edges: [{ from: "req", to: "lo" }, { from: "req", to: "hi" }, { from: "hi", to: "sig" }], highlight: ["sig"] },
      takeaway: "**실패 신호**는 확신도와 상관이 없다",
      narration: "상위 model이 timeout, rate limit, 5xx 같은 실패 신호를 내면 확신도를 볼 답 자체가 없다.",
      mentions: ["실패 신호"],
    },
    {
      label: "다시 보내기",
      title: "다른 provider에 같은 요청을 보낸다",
      subtitle: "provider fallback",
      diagram: { nodes: [REQ("확신도 0.42"), N("hi", "상위 model", "timeout", C[1], R[0], "warn"), N("sig", "실패 신호", "timeout·5xx", C[1], R[1], "warn"), N("lo", "저비용 model", "0.42", C[0], R[1], "muted"), N("alt", "provider B", "응답", C[1], R[2], "accent")], edges: [{ from: "req", to: "lo" }, { from: "req", to: "hi" }, { from: "hi", to: "sig" }, { from: "sig", to: "alt" }], pulses: [{ from: "sig", to: "alt", kind: "request" }], highlight: ["alt"] },
      takeaway: "**provider B**가 **요청 하나**를 이어받는다",
      narration: "같은 unified API 뒤의 provider B에 요청 하나를 다시 보낸다. 몇 번까지 허용할지는 남은 시간 안에서 retry budget이 정한다.",
      mentions: ["provider B", "요청 하나"],
    },
  ],
};
