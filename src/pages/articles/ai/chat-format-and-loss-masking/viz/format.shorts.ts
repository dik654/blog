import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: template(템플릿이 만든 문자열) → read-back(토큰과 라벨) → mistakes(끝 토큰) → 서빙 쪽 대조.
 * 사례: 근거 문단을 보고 답하는 문답 한 쌍(가상). 토큰 수는 본문 read-back 절의 장난감 분절 값이다.
 */
const MSG: ShortNode = { id: "msg", label: "대화 목록", role: "시스템·질문·답", x: C[0], y: R[0], tone: "base" };
const TPL = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "tpl", label: "템플릿", role, x: C[1], y: R[0], tone });
const STR = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "str", label: "문자열", role, x: C[1], y: R[1], tone });
const TOK = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "tok", label: "토큰 열", role, x: C[0], y: R[1], tone });
const LOSS = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "loss", label: "손실 자리", role, x: C[0], y: R[2], tone });
const END = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "end", label: "끝 토큰", role, x: C[0], y: R[3], tone });
const OUT = (role: string, tone: ShortNode["tone"]): ShortNode => ({ id: "out", label: "모델 출력", role, x: C[1], y: R[3], tone });
const SERVE: ShortNode = { id: "serve", label: "서빙 템플릿", role: "같은 문자열인가", x: C[1], y: R[2], tone: "warn" };

export const FORMAT_SHORT: ShortExplainerSpec = {
  id: "chat-format-loss",
  tag: "채팅 템플릿과 손실",
  question: "파일의 대화 한 줄은 어떻게 학습에 쓰이는 토큰이 될까?",
  scenes: [
    {
      label: "대화",
      title: "파일에는 역할이 붙은 대화 목록이 있다",
      subtitle: "아직 모델이 읽는 모양이 아니다",
      diagram: { nodes: [MSG, TPL("아직 안 지남", "muted"), STR("아직 없음", "muted"), TOK("아직 없음", "muted")], highlight: ["msg"] },
      takeaway: "파일의 **대화 목록**은 역할별 글줄일 뿐입니다",
      narration: "파일 한 줄에는 시스템, 질문, 답이 역할을 달고 들어 있습니다. 모델은 이 목록을 그대로 읽지 못하므로 템플릿을 거쳐 문자열이 되어야 합니다.",
      mentions: ["대화 목록", "템플릿", "문자열"],
    },
    {
      label: "템플릿",
      title: "템플릿이 역할 표지를 끼워 한 줄 문자열로 만든다",
      subtitle: "표지는 모델마다 다르다",
      diagram: {
        nodes: [MSG, TPL("역할 표지를 끼움"), STR("표지 토큰이 끼어듦"), TOK("아직 없음", "muted")],
        edges: [{ from: "msg", to: "tpl" }, { from: "tpl", to: "str", label: "렌더" }],
        pulses: [{ from: "msg", to: "tpl", kind: "payload" }, { from: "tpl", to: "str", kind: "payload", delay: 0.6 }],
        highlight: ["tpl", "str"],
      },
      takeaway: "**템플릿**이 표지를 끼워 문자열을 만듭니다",
      narration: "템플릿은 대화 목록의 역할마다 시작과 끝 표지를 끼워 하나의 문자열로 만듭니다. 같은 대화도 모델 계열마다 표지가 달라 문자열이 달라집니다.",
      mentions: ["템플릿", "문자열", "대화 목록"],
    },
    {
      label: "토큰",
      title: "문자열이 토큰으로 쪼개지고 응답 칸만 손실이 걸린다",
      subtitle: "나머지 칸은 −100으로 가린다",
      diagram: {
        nodes: [MSG, TPL("역할 표지를 끼움", "muted"), STR("표지 토큰이 끼어듦", "muted"), TOK("47칸으로 쪼갬"), LOSS("응답 9칸만 켜짐")],
        edges: [{ from: "msg", to: "tpl", dir: "none" }, { from: "tpl", to: "str", dir: "none" }, { from: "str", to: "tok", label: "분절" }, { from: "tok", to: "loss", label: "라벨" }],
        pulses: [{ from: "str", to: "tok", kind: "payload" }],
        highlight: ["tok", "loss"],
      },
      takeaway: "**손실 자리**는 응답 칸뿐이고 나머지는 가립니다",
      narration: "문자열은 토큰 열로 쪼개지고, 응답에 해당하는 칸만 라벨이 살아서 손실 자리가 됩니다. 질문과 시스템 칸의 라벨은 −100으로 두어 손실에서 뺍니다.",
      mentions: ["토큰 열", "손실 자리"],
    },
    {
      label: "끝 빠짐",
      title: "응답 끝 토큰의 라벨이 꺼지면 모델은 멈추는 법을 못 배운다",
      subtitle: "잘렸거나 가려진 경우",
      diagram: {
        nodes: [TOK("47칸으로 쪼갬", "muted"), LOSS("응답 9칸만 켜짐", "muted"), END("라벨이 −100", "warn"), OUT("끝없이 이어 씀", "warn")],
        edges: [{ from: "tok", to: "loss", dir: "none" }, { from: "loss", to: "end" }, { from: "end", to: "out" }],
        pulses: [{ from: "end", to: "out", kind: "payload" }],
        highlight: ["end", "out"],
      },
      takeaway: "**끝 토큰**의 라벨이 꺼지면 출력이 안 멈춥니다",
      narration: "답의 맨 끝 토큰이 최대 길이에서 잘리거나 라벨이 가려지면, 모델은 끝내라는 신호를 배우지 못해 모델 출력이 다음 사용자 차례까지 지어내며 계속 이어집니다.",
      mentions: ["끝 토큰", "모델 출력"],
    },
    {
      label: "끝 켜짐",
      title: "끝 토큰의 라벨이 살아 있으면 거기서 멈춘다",
      subtitle: "응답 9칸 안에 끝 토큰이 들어 있다",
      diagram: {
        nodes: [TOK("47칸으로 쪼갬", "muted"), LOSS("응답 9칸만 켜짐", "muted"), END("라벨이 살아 있음", "accent"), OUT("여기서 멈춤", "store")],
        edges: [{ from: "tok", to: "loss", dir: "none" }, { from: "loss", to: "end" }, { from: "end", to: "out" }],
        pulses: [{ from: "end", to: "out", kind: "payload" }],
        highlight: ["end", "out"],
      },
      takeaway: "**끝 토큰**도 손실 자리에 들어 있어야 멈춥니다",
      narration: "응답 9칸 안에 끝 토큰이 들어 있고 그 라벨이 살아 있으면 모델은 답을 마친 뒤 끝 토큰을 내놓는 법을 배우고, 모델 출력도 거기서 멈춥니다.",
      mentions: ["끝 토큰", "모델 출력", "손실 자리"],
    },
    {
      label: "서빙",
      title: "서빙 쪽 템플릿이 학습과 같은 문자열을 만드는지 대조한다",
      subtitle: "글자 하나까지 같아야 한다",
      diagram: {
        nodes: [TOK("47칸으로 쪼갬", "muted"), LOSS("응답 9칸만 켜짐", "muted"), END("라벨이 살아 있음", "muted"), STR("학습 쪽 문자열"), SERVE],
        edges: [{ from: "str", to: "tok", dir: "none" }, { from: "tok", to: "loss", dir: "none" }, { from: "loss", to: "end", dir: "none" }, { from: "str", to: "serve", dir: "both", dashed: true, label: "대조" }],
        pulses: [{ from: "serve", to: "str", kind: "request" }],
        highlight: ["serve"],
      },
      takeaway: "**서빙 템플릿**의 문자열이 학습 쪽과 같아야 합니다",
      narration: "같은 대화를 학습 코드와 서빙 엔진에 각각 넣어 나온 문자열을 글자 단위로 비교합니다. 서빙 템플릿이 다르면 학습 손실이 낮아도 서빙에서만 엉뚱한 답이 나옵니다.",
      mentions: ["서빙 템플릿", "문자열"],
    },
  ],
};
