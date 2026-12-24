import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(유출된 토큰) → bearer-weakness(소지자 토큰) → dpop-proof(키에 묶기, 요청마다 증명) → dpop-replay(증명 재전송).
 * 숫자는 ../../sender-bound-tokens-dpop-mtls.tsx 머리 주석의 공유 숫자(설명용 가정).
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

const CLIENT = (role: string, tone?: ShortTone) => N("client", "클라이언트", role, 0, 0, tone);
const AS = (role: string, tone?: ShortTone) => N("as", "인가 서버", role, 1, 0, tone);
const RS = (role: string, tone?: ShortTone) => N("rs", "자원 서버", role, 0, 1, tone);
const ATT = (role: string, tone?: ShortTone) => N("att", "공격자", role, 1, 1, tone);

export const BOUND_TOKEN_SHORT: ShortExplainerSpec = {
  id: "sender-bound-tokens",
  tag: "소지자 토큰과 보낸 사람에 묶는 토큰",
  question: "훔친 접근 토큰은 어떻게 다시 통하지 않게 막을까?",
  scenes: [
    {
      label: "소지자",
      title: "토큰을 가진 쪽이 곧 주인으로 취급됩니다",
      subtitle: "소지자 토큰",
      diagram: {
        nodes: [CLIENT("토큰을 들고 요청"), RS("토큰만 보고 통과")],
        edges: [{ from: "client", to: "rs", label: "토큰" }],
        pulses: [{ from: "client", to: "rs", kind: "payload" }],
        highlight: ["rs"],
      },
      takeaway: "**자원 서버**는 토큰만 보고 요청을 통과시킵니다",
      narration: "클라이언트가 접근 토큰을 들고 요청하면 자원 서버는 토큰이 유효한지만 봅니다. 누가 보냈는지는 묻지 않습니다.",
      mentions: ["클라이언트", "자원 서버", "토큰"],
    },
    {
      label: "유출",
      title: "로그에 남은 토큰을 공격자가 그대로 씁니다",
      subtitle: "서명은 위조만 막을 뿐입니다",
      diagram: {
        nodes: [CLIENT("토큰을 들고 요청", "muted"), RS("남의 토큰도 통과", "warn"), ATT("로그에서 훔침", "warn")],
        edges: [{ from: "att", to: "rs" }],
        pulses: [{ from: "att", to: "rs", kind: "payload" }],
        highlight: ["att"],
      },
      takeaway: "**공격자**가 같은 토큰을 내밀어도 통과합니다",
      narration: "접근 로그나 브라우저 저장소에서 토큰이 새면 공격자가 같은 토큰을 내밀 수 있고, 자원 서버는 두 요청을 구별하지 못합니다.",
      mentions: ["공격자", "자원 서버", "토큰"],
    },
    {
      label: "묶기",
      title: "토큰을 클라이언트의 공개키에 묶습니다",
      subtitle: "발급할 때 공개키 지문을 넣습니다",
      diagram: {
        nodes: [CLIENT("개인키를 가짐"), RS("토큰만 보고 통과", "muted"), ATT("로그에서 훔침", "muted"), AS("토큰에 지문 넣음", "accent")],
        edges: [{ from: "client", to: "as" }],
        pulses: [{ from: "client", to: "as", kind: "request" }],
        highlight: ["as"],
      },
      takeaway: "**인가 서버**가 공개키 지문을 토큰 안에 넣습니다",
      narration: "클라이언트가 자기 공개키와 함께 토큰을 요청하면 인가 서버가 그 공개키의 지문을 토큰 안에 넣어 발급합니다.",
      mentions: ["인가 서버", "클라이언트"],
    },
    {
      label: "증명",
      title: "요청마다 개인키로 서명한 증명을 붙입니다",
      subtitle: "토큰과 증명이 함께 갑니다",
      diagram: {
        nodes: [CLIENT("요청마다 서명"), RS("지문·서명 대조", "accent"), ATT("로그에서 훔침", "muted"), AS("토큰에 지문 넣음", "muted")],
        edges: [{ from: "client", to: "rs", label: "토큰+증명" }],
        pulses: [{ from: "client", to: "rs", kind: "payload" }],
        highlight: ["rs"],
      },
      takeaway: "**자원 서버**는 토큰의 지문과 증명의 서명을 대조합니다",
      narration: "클라이언트는 요청마다 개인키로 서명한 증명을 토큰과 함께 보내고, 자원 서버는 증명의 공개키 지문이 토큰 안의 지문과 같은지 확인합니다.",
      mentions: ["자원 서버", "클라이언트"],
    },
    {
      label: "토큰만",
      title: "토큰만 훔친 공격자는 증명을 못 만듭니다",
      subtitle: "개인키가 없으니 서명할 수 없습니다",
      diagram: {
        nodes: [CLIENT("요청마다 서명", "muted"), RS("증명이 없어 거부", "warn"), ATT("토큰만 있음", "accent"), AS("토큰에 지문 넣음", "muted")],
        edges: [{ from: "att", to: "rs" }],
        pulses: [{ from: "att", to: "rs", kind: "payload" }],
        highlight: ["att"],
      },
      takeaway: "**공격자**는 토큰만으로는 거부됩니다",
      narration: "공격자가 훔친 것은 토큰뿐이라 증명을 붙이지 못하고, 자원 서버는 증명이 없는 요청을 거부합니다.",
      mentions: ["공격자", "자원 서버"],
    },
    {
      label: "재전송",
      title: "복사한 증명은 시각과 기억으로 막습니다",
      subtitle: "증명 번호를 기억하거나 서버 값을 섞습니다",
      diagram: {
        nodes: [CLIENT("요청마다 서명", "muted"), RS("번호 기억, 거부", "warn"), ATT("증명도 복사", "warn"), AS("토큰에 지문 넣음", "muted")],
        edges: [{ from: "att", to: "rs" }],
        pulses: [{ from: "att", to: "rs", kind: "payload" }],
        highlight: ["rs"],
      },
      takeaway: "**자원 서버**는 같은 증명 번호를 두 번 받지 않습니다",
      narration: "공격자가 증명까지 복사해 보내도 자원 서버가 허용 시간 안의 증명 번호를 기억하고 있으면 두 번째 요청을 거부합니다.",
      mentions: ["자원 서버", "공격자"],
    },
  ],
};
