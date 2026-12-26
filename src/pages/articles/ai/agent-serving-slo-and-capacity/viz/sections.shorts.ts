import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/agent-serving-slo-and-capacity의 절 머리 흐름 그림. 숫자는 해당 절 본문의 값만 쓴다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
export const AGENT_OVERVIEW: ShortExplainerSpec = {
  id: "agent-overview",
  tag: "1절 합계와 몫",
  question: "900은 누구의 속도?",
  scenes: [
    {
      label: "합계",
      title: "서버 한 대가 초당 900토큰을 냈다",
      subtitle: "커뮤니티 기록",
      diagram: { nodes: [N("srv", "8장 서버", "Kimi K2.5", C[0], R[0], "accent"), N("sum", "서버 합계", "900 tok/s", C[0], R[1], "store")], edges: [{ from: "srv", to: "sum" }], pulses: [{ from: "srv", to: "sum", kind: "payload" }] },
      takeaway: "**8장 서버**의 **서버 합계**는 900이다",
      narration: "8장 서버에서 Kimi K2.5를 돌려 서버 합계 900 tok/s를 냈다는 기록이 있다. 숫자만 보면 넉넉해 보인다.",
      mentions: ["8장 서버", "서버 합계"],
    },
    {
      label: "몫",
      title: "요청 100개가 나눠 가진 결과였다",
      subtitle: "하나의 몫은 9",
      diagram: { nodes: [N("srv", "8장 서버", "Kimi K2.5", C[0], R[0]), N("sum", "서버 합계", "900 tok/s", C[0], R[1], "store"), N("n", "동시 요청", "100개", C[1], R[1]), N("one", "요청 하나", "약 9 tok/s", C[0], R[2], "accent")], edges: [{ from: "sum", to: "one" }, { from: "n", to: "one" }], pulses: [{ from: "sum", to: "one", kind: "payload" }], highlight: ["one", "n"] },
      takeaway: "**요청 하나**의 속도는 약 9 tok/s다",
      narration: "동시 요청 100개의 합계라서 요청 하나가 받은 속도는 약 9 tok/s다. 사람이 읽기에는 조금 느린 정도다.",
      mentions: ["동시 요청", "요청 하나"],
    },
    {
      label: "에이전트",
      title: "에이전트는 답을 받아야 다음 일을 한다",
      subtitle: "느린 답이 쌓인다",
      diagram: { nodes: [N("srv", "8장 서버", "Kimi K2.5", C[0], R[0]), N("sum", "서버 합계", "900 tok/s", C[0], R[1]), N("n", "동시 요청", "100개", C[1], R[1]), N("one", "요청 하나", "약 9 tok/s", C[0], R[2]), N("loop", "에이전트", "왕복 수십 번", C[1], R[2], "warn")], edges: [{ from: "one", to: "loop" }], pulses: [{ from: "one", to: "loop", kind: "request" }], highlight: ["loop"] },
      takeaway: "**에이전트**에게는 느린 답이 반복해서 끼어든다",
      narration: "에이전트는 답을 받아야 도구를 실행하고 다음 질문을 보낸다. 왕복이 수십 번 이어지니 요청 하나의 느림이 작업 전체를 늦춘다.",
      mentions: ["에이전트", "요청 하나"],
    },
  ],
};

/* 2절 black-box */
export const AGENT_BOX: ShortExplainerSpec = {
  id: "agent-box",
  tag: "2절 측정 상자",
  question: "무엇을 넣고 얻나?",
  scenes: [
    {
      label: "기록",
      title: "실제 에이전트의 호출 기록을 넣는다",
      subtitle: "문맥·출력·대기",
      diagram: { nodes: [N("log", "호출 기록", "길이와 대기", C[0], R[0], "accent"), N("box", "측정", "동시 재생", C[0], R[1])], edges: [{ from: "log", to: "box" }], pulses: [{ from: "log", to: "box", kind: "payload" }] },
      takeaway: "**호출 기록**이 부하의 모양을 정한다",
      narration: "첫째 입력은 호출 기록이다. 호출마다 문맥 길이와 출력 길이, 다음 호출까지의 대기를 담아 측정에 넣는다.",
      mentions: ["호출 기록", "측정"],
    },
    {
      label: "약속",
      title: "속도 하한과 첫 토큰 상한을 함께 둔다",
      subtitle: "평균이 아닌 분포의 점",
      diagram: { nodes: [N("log", "호출 기록", "길이와 대기", C[0], R[0]), N("slo", "속도 약속", "하한·상한", C[1], R[0], "store"), N("box", "측정", "동시 재생", C[0], R[1])], edges: [{ from: "slo", to: "box" }], pulses: [{ from: "slo", to: "box", kind: "request" }], highlight: ["slo"] },
      takeaway: "**속도 약속**은 요청 분포의 한 지점이다",
      narration: "둘째 입력은 속도 약속이다. 요청 하나의 출력 속도에 하한을, 첫 토큰까지의 기다림에 상한을 두고 평균이 아닌 분포의 점으로 판정한다.",
      mentions: ["속도 약속"],
    },
    {
      label: "결과",
      title: "최대 동시 수와 그때의 총 출력이 나온다",
      subtitle: "두 숫자가 쓰이는 곳",
      diagram: { nodes: [N("log", "호출 기록", "길이와 대기", C[0], R[0]), N("slo", "속도 약속", "하한·상한", C[1], R[0]), N("box", "측정", "동시 재생", C[0], R[1]), N("max", "최대 동시 수", "팔 수 있는 수", C[0], R[2], "accent"), N("out", "총 출력", "비용의 분모", C[1], R[2], "store")], edges: [{ from: "box", to: "max" }, { from: "box", to: "out" }], pulses: [{ from: "box", to: "max", kind: "payload" }], highlight: ["max", "out"] },
      takeaway: "**최대 동시 수**와 **총 출력**을 함께 얻는다",
      narration: "최대 동시 수는 몇 명에게 팔 수 있는지를, 그때의 총 출력은 장비가 한 해 만드는 출력량을 정한다.",
      mentions: ["최대 동시 수", "총 출력"],
    },
  ],
};

/* 8절 evidence */
export const AGENT_EVIDENCE: ShortExplainerSpec = {
  id: "agent-sources",
  tag: "8절 원문",
  question: "누가 말한 숫자?",
  scenes: [
    {
      label: "독립 평가",
      title: "AA는 지표 정의와 런칭 결과를 냈다",
      subtitle: "P25와 P95",
      diagram: { nodes: [N("aa", "AA 발표", "정의·등급", C[0], R[0], "accent"), N("use", "이 글", "정의를 빌림", C[0], R[2], "store")], edges: [{ from: "aa", to: "use" }], pulses: [{ from: "aa", to: "use", kind: "payload" }] },
      takeaway: "**AA 발표**의 정의를 이 글이 쓴다",
      narration: "AA 발표에서 지표 정의와 등급, 런칭 결과를 가져온다. 이 글은 그 정의를 빌릴 뿐 결과를 다시 재지 않았다.",
      mentions: ["AA 발표"],
    },
    {
      label: "자기보고",
      title: "벤더·논문 숫자는 그 조건의 결과다",
      subtitle: "NVIDIA·MLPerf·논문",
      diagram: { nodes: [N("aa", "AA 발표", "정의·등급", C[0], R[0]), N("nv", "벤더 블로그", "자기보고", C[1], R[0], "warn"), N("paper", "논문", "자기보고", C[1], R[1], "warn"), N("use", "이 글", "조건과 함께", C[0], R[2], "store")], edges: [{ from: "paper", to: "use" }], highlight: ["nv", "paper"] },
      takeaway: "**벤더 블로그**와 **논문**은 조건부 값이다",
      narration: "벤더 블로그의 표는 등급을 30·100·300으로 적었지만 같은 글의 그림 설명은 20과 60이다. 논문의 붕괴 수치도 그 모델과 장비의 결과다.",
      mentions: ["벤더 블로그", "논문"],
    },
    {
      label: "권장값",
      title: "출발점은 P25 30과 P95 10초다",
      subtitle: "표준이 아닌 해석",
      diagram: { nodes: [N("aa", "AA 발표", "정의·등급", C[0], R[0]), N("nv", "벤더 블로그", "자기보고", C[1], R[0]), N("paper", "논문", "자기보고", C[1], R[1]), N("use", "이 글", "조건과 함께", C[0], R[2]), N("base", "출발점", "30·10초", C[1], R[2], "accent")], edges: [{ from: "use", to: "base" }], pulses: [{ from: "use", to: "base", kind: "payload" }], highlight: ["base"] },
      takeaway: "**출발점**은 표준 기관의 값이 아니다",
      narration: "자체 서비스의 출발점은 P25 30 tok/s와 P95 10초로 잡을 수 있다. 이 글이 해석한 권장값이며 표준 기관이 정한 값은 아니다.",
      mentions: ["출발점"],
    },
  ],
};
