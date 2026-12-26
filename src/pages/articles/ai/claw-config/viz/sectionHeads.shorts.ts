/**
 * 절 머리 흐름 그림(본문 대응: 각 export 주석의 절). 상자와 화살표로 갈라짐·합류를 보인다.
 */
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3];
type Link = readonly [from: string, to: string, label?: string];

/** 앞 장면의 상자를 남긴 채 shown까지 그린다. 이번 장면에서 새로 온 상자만 켠다. */
function scene(
  boxes: Record<string, Box>,
  links: readonly Link[],
  shown: readonly string[],
  fresh: readonly string[],
  text: Omit<ShortScene, "diagram">,
): ShortScene {
  const nodes = shown.map((id): ShortNode => {
    const [label, role, col, row] = boxes[id];
    return { id, label, role, x: C[col], y: R[row], tone: fresh.includes(id) ? "accent" : "base" };
  });
  const edges: ShortEdge[] = links
    .filter(([from, to]) => shown.includes(from) && shown.includes(to))
    .map(([from, to, label]) => ({ from, to, label }));
  const pulses = edges.filter((edge) => fresh.includes(edge.to)).map((edge) => ({ from: edge.from, to: edge.to, kind: "request" as const }));
  return { ...text, diagram: { nodes, edges, pulses, highlight: [...fresh] } };
}

/** 본문 대응: #overview */
const MERGE_HEAD_BOXES: Record<string, Box> = {
  u: ["USER", "model=slow", 0, 0],
  p: ["PROJECT", "model=fast", 0, 1],
  l: ["LOCAL", "network=true", 0, 2],
  f: ["최종 값", "값+출처", 1, 1],
};
const MERGE_HEAD_LINKS: readonly Link[] = [
  ["u", "f"],
  ["p", "f"],
  ["l", "f"],
];

export const MERGE_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-config-merge",
  tag: "설정 병합",
  question: "값은 어디서 왔나?",
  scenes: [
    scene(MERGE_HEAD_BOXES, MERGE_HEAD_LINKS, ["u", "f"], ["u", "f"], {
      label: "USER",
      title: "USER 값이 바닥에 깔린다",
      subtitle: "가장 낮은 우선순위",
      takeaway: "**USER** 값도 출처와 함께 기록한다",
      narration: "USER의 model=slow가 먼저 최종 값에 들어간다.",
      mentions: ["USER", "최종 값"],
    }),
    scene(MERGE_HEAD_BOXES, MERGE_HEAD_LINKS, ["u", "f", "p"], ["p"], {
      label: "PROJECT",
      title: "PROJECT가 겹친 field를 덮는다",
      subtitle: "model의 승자",
      takeaway: "**PROJECT** 값이 model의 승자다",
      narration: "PROJECT의 model=fast가 앞선 slow를 덮는다.",
      mentions: ["PROJECT"],
    }),
    scene(MERGE_HEAD_BOXES, MERGE_HEAD_LINKS, ["u", "f", "p", "l"], ["l"], {
      label: "LOCAL",
      title: "LOCAL은 network만 덮는다",
      subtitle: "나머지는 남는다",
      takeaway: "**LOCAL**은 지정한 field만 바꾼다",
      narration: "LOCAL의 network=true가 더해져도 PROJECT가 정한 값은 최종 값에 남는다.",
      mentions: ["LOCAL", "최종 값"],
    }),
  ],
};

/** 본문 대응: #bootstrap */
const BOOT_HEAD_BOXES: Record<string, Box> = {
  d: ["설정 발견", "파일 찾기", 0, 0],
  t: ["신뢰 결정", "policy·plugin", 1, 1],
  e: ["외부 시작", "provider·MCP", 1, 2],
  r: ["Ready", "필수 확인 뒤", 1, 3],
  c: ["cleanup", "실패 시 정리", 0, 2],
};
const BOOT_HEAD_LINKS: readonly Link[] = [
  ["d", "t"],
  ["t", "e"],
  ["e", "r"],
  ["e", "c"],
];

export const BOOT_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-boot-trust",
  tag: "기동 순서",
  question: "언제 외부를 켜나?",
  scenes: [
    scene(BOOT_HEAD_BOXES, BOOT_HEAD_LINKS, ["d", "t"], ["d", "t"], {
      label: "신뢰",
      title: "발견 다음에 신뢰를 정한다",
      subtitle: "hardening 목표",
      takeaway: "**신뢰 결정** 전에는 외부를 켜지 않는다",
      narration: "설정 발견 뒤 신뢰 결정을 끝낸다. pinned source는 순서 목록까지만 보장한다.",
      mentions: ["설정 발견", "신뢰 결정"],
    }),
    scene(BOOT_HEAD_BOXES, BOOT_HEAD_LINKS, ["d", "t", "e"], ["e"], {
      label: "시작",
      title: "승인된 것만 시작한다",
      subtitle: "provider·plugin·MCP",
      takeaway: "**외부 시작**은 신뢰 결정 뒤에 온다",
      narration: "외부 시작 단계에서 승인된 연결만 연다.",
      mentions: ["외부 시작"],
    }),
    scene(BOOT_HEAD_BOXES, BOOT_HEAD_LINKS, ["d", "t", "e", "r", "c"], ["r", "c"], {
      label: "끝",
      title: "두 갈래로 끝난다",
      subtitle: "Ready 또는 정리",
      takeaway: "**cleanup**은 생성의 역순이다",
      narration: "필수 capability가 확인되면 Ready이고, 실패하면 cleanup이 열린 자원을 닫는다.",
      mentions: ["Ready", "cleanup"],
    }),
  ],
};

/** 본문 대응: #oauth */
const OAUTH_HEAD_BOXES: Record<string, Box> = {
  v: ["PKCE·state", "attempt마다", 0, 0],
  b: ["browser", "login·동의", 1, 1],
  cb: ["callback", "state 비교", 1, 2],
  x: ["token 교환", "verifier 제출", 1, 3],
  no: ["거부", "state 불일치", 0, 2],
};
const OAUTH_HEAD_LINKS: readonly Link[] = [
  ["v", "b"],
  ["b", "cb", "code"],
  ["cb", "x", "일치"],
  ["cb", "no"],
];

export const OAUTH_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-oauth-attempt",
  tag: "login 한 번",
  question: "code를 어떻게 지키나?",
  scenes: [
    scene(OAUTH_HEAD_BOXES, OAUTH_HEAD_LINKS, ["v", "b"], ["v", "b"], {
      label: "준비",
      title: "verifier와 state를 먼저 만든다",
      subtitle: "challenge만 보낸다",
      takeaway: "**PKCE·state**는 attempt 하나에 묶인다",
      narration: "PKCE·state를 만든 뒤 browser에는 challenge와 state를 보낸다.",
      mentions: ["PKCE·state", "browser"],
    }),
    scene(OAUTH_HEAD_BOXES, OAUTH_HEAD_LINKS, ["v", "b", "cb", "no"], ["cb", "no"], {
      label: "검사",
      title: "callback에서 state를 본다",
      subtitle: "한 번만 소비",
      takeaway: "**거부**하면 code를 쓰지 않는다",
      narration: "callback의 state가 다르거나 이미 소비됐으면 거부한다. 이 소비 검사는 상위 flow의 몫이다.",
      mentions: ["callback", "거부"],
    }),
    scene(OAUTH_HEAD_BOXES, OAUTH_HEAD_LINKS, ["v", "b", "cb", "no", "x"], ["x"], {
      label: "교환",
      title: "같은 verifier로 교환한다",
      subtitle: "token endpoint",
      takeaway: "**token 교환**에는 verifier가 필요하다",
      narration: "state가 일치하면 token 교환에 verifier를 제출한다.",
      mentions: ["token 교환", "verifier"],
    }),
  ],
};

/** 본문 대응: #remote */
const REMOTE_HEAD_BOXES: Record<string, Box> = {
  env: ["환경 읽기", "flag·ID·token", 0, 0],
  g: ["네 조건", "모두 필요", 1, 1],
  off: ["disabled", "하나라도 없음", 0, 2],
  st: ["proxy state", "URL·CA", 1, 2],
  sub: ["subprocess", "환경 전달", 1, 3],
};
const REMOTE_HEAD_LINKS: readonly Link[] = [
  ["env", "g"],
  ["g", "off"],
  ["g", "st", "모두"],
  ["st", "sub"],
];

export const REMOTE_HEAD_SHORT: ShortExplainerSpec = {
  id: "claw-remote-gate",
  tag: "원격 조건",
  question: "언제 proxy를 켜나?",
  scenes: [
    scene(REMOTE_HEAD_BOXES, REMOTE_HEAD_LINKS, ["env", "g"], ["env", "g"], {
      label: "조건",
      title: "flag 둘과 ID, token을 본다",
      subtitle: "should_enable",
      takeaway: "**네 조건**이 모두 맞아야 켠다",
      narration: "환경 읽기로 얻은 값이 네 조건을 채우는지 본다.",
      mentions: ["환경 읽기", "네 조건"],
    }),
    scene(REMOTE_HEAD_BOXES, REMOTE_HEAD_LINKS, ["env", "g", "off"], ["off"], {
      label: "거짓",
      title: "하나라도 없으면 끈다",
      subtitle: "disabled state",
      takeaway: "**disabled**면 proxy 환경도 없다",
      narration: "조건이 하나라도 빠지면 disabled state를 돌려준다.",
      mentions: ["disabled"],
    }),
    scene(REMOTE_HEAD_BOXES, REMOTE_HEAD_LINKS, ["env", "g", "off", "st", "sub"], ["st", "sub"], {
      label: "참",
      title: "모두 맞으면 환경을 만든다",
      subtitle: "전송 규약은 별개",
      takeaway: "**proxy state**는 준비 자료일 뿐이다",
      narration: "조건이 맞으면 proxy state를 만들어 subprocess에 넘긴다. 연결 인증까지 검증한 것은 아니다.",
      mentions: ["proxy state", "subprocess"],
    }),
  ],
};
