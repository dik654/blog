// 장면 1 overview, 장면 2 bootstrap, 장면 3 oauth, 장면 4 remote
/**
 * 글 머리 큰 그림: ai/claw-config(3권 1장 곁가지). 장 흐름(chapter:agent-loop)의 '도구 루프' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이고, 여기서는 설정 세 파일을 읽어 띄운 실행에 들어가는 요청이다.
 */
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "도구 루프", "갈라짐"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-claw-conf",
  tag: "1장 사례",
  question: "설정은 어디서 왔나?",
  scenes: [
    {
      label: "갈라짐",
      title: "요청 하나를 받기 전에 설정 값이 정해진다",
      subtitle: "1장 도구 루프 칸에서 갈라짐",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "설정이 먼저", x: C[0], y: R[0], tone: "base" }, { id: "loop", label: "도구 루프", role: "1장 칸", x: C[1], y: R[0], tone: "muted" }, { id: "m", label: "설정 병합", role: "값과 출처", x: C[1], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "loop", dashed: true }, { from: "loop", to: "m" }],
        pulses: [{ from: "loop", to: "m", kind: "request" }],
        highlight: ["m"], zoom: ZOOM,
      },
      takeaway: "**설정 병합**은 출처까지 남긴다",
      narration: "1장 도구 루프 칸에서 갈라지는 글이다. 요청 하나가 돌기 전에 USER, PROJECT, LOCAL 파일이 병합돼 model=fast 같은 값과 출처가 정해진다.",
      mentions: ["도구 루프", "요청 하나", "설정 병합"],
    },
    {
      label: "준비",
      title: "순서 목록이 있어도 준비된 것은 아니다",
      subtitle: "plan과 readiness",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "아직 대기", x: C[0], y: R[0], tone: "base" }, { id: "m", label: "plan", role: "순서만 보장", x: C[1], y: R[1], tone: "base" }, { id: "g", label: "Ready", role: "검증해야 함", x: C[1], y: R[2], tone: "accent" }],
        edges: [{ from: "a", to: "m" }, { from: "m", to: "g" }],
        pulses: [{ from: "m", to: "g", kind: "request" }],
        highlight: ["g"], zoom: ZOOM,
      },
      takeaway: "**plan**과 **Ready**는 다른 상태다",
      narration: "pinned source의 plan은 단계 순서와 중복 제거만 보장한다. 필수 capability가 검증돼야 Ready라는 것은 이 글의 hardening 목표다.",
      mentions: ["plan", "Ready"],
    },
    {
      label: "로그인",
      title: "PKCE와 state는 다른 공격을 막는다",
      subtitle: "한 번의 login attempt",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "로그인 필요", x: C[0], y: R[0], tone: "base" }, { id: "p", label: "PKCE", role: "code 탈취", x: C[1], y: R[1], tone: "accent" }, { id: "s", label: "state", role: "callback 위조", x: C[0], y: R[1], tone: "accent" }],
        edges: [{ from: "a", to: "p" }, { from: "a", to: "s" }],
        pulses: [{ from: "a", to: "s", kind: "request" }],
        highlight: ["p", "s"], zoom: ZOOM,
      },
      takeaway: "**PKCE**와 **state**를 함께 검사한다",
      narration: "PKCE는 code를 훔친 사람의 token 교환을 막고 state는 내가 시작한 login의 callback인지 확인한다.",
      mentions: ["PKCE", "state"],
    },
    {
      label: "원격",
      title: "proxy 환경을 만들어도 전송 규약은 남는다",
      subtitle: "remote.rs의 범위",
      diagram: {
        nodes: [{ id: "a", label: "요청 하나", role: "원격 실행", x: C[0], y: R[0], tone: "base" }, { id: "x", label: "proxy 환경", role: "네 조건", x: C[1], y: R[1], tone: "base" }, { id: "y", label: "전송 규약", role: "source에 없음", x: C[1], y: R[2], tone: "warn" }],
        edges: [{ from: "a", to: "x" }, { from: "x", to: "y", dashed: true }],
        pulses: [{ from: "x", to: "y", kind: "request" }],
        highlight: ["y"], zoom: ZOOM,
      },
      takeaway: "**전송 규약**은 따로 검증한다",
      narration: "remote.rs는 네 조건이 모두 참일 때 proxy 환경을 만든다. ack와 replay 같은 전송 규약은 이 source에서 확인되지 않는다.",
      mentions: ["proxy 환경", "전송 규약"],
    },
  ],
};
