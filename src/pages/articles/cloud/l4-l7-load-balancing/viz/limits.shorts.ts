import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: limits(제품마다 다른 것과 범위 밖). 값(5초·3회·30초)은 설명용이며 제품 기본값이 아니다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

const MINE = N("mine", "이 글의 값", "5초·3회·30초", 0, 0, "muted");
const DEV = N("dev", "장비의 값", "다섯 값을 읽음", 1, 1, "accent");
const CALC = N("calc", "다시 계산", "3절 장부에", 1, 2);
const ALL = N("all", "전부 실패 때", "거절 또는 전달", 0, 1, "warn");
const END = N("end", "비우기 끝", "끊는 방식", 0, 2, "warn");
const HDR = N("hdr", "쿠키·헤더", "이름·수명·동작", 1, 3, "warn");
const OUT = N("out", "범위 밖", "지역·과부하·메시", 0, 3, "muted");
const BASE_EDGES = [{ from: "mine", to: "dev", dashed: true, dir: "none" }, { from: "dev", to: "calc" }] as const;

export const LB_LIMITS_SHORT: ShortExplainerSpec = {
  id: "lb-limits",
  tag: "부하 분산 · 경계",
  question: "내 장비에서도 같을까?",
  scenes: [
    {
      label: "값",
      title: "이 글의 값은 제품 기본값이 아니다",
      subtitle: "구조를 보이려고 고른 숫자",
      diagram: {
        nodes: [MINE, DEV],
        edges: [BASE_EDGES[0]],
        highlight: ["dev"],
      },
      takeaway: "**장비의 값**은 직접 읽어야 안다",
      narration: "이 글의 값인 5초·3회·30초는 설명하려고 고른 것이다. 기본값은 제품마다 다르므로 장비의 값은 다섯 값을 읽음으로써 확인한다.",
      mentions: ["이 글의 값", "5초·3회·30초", "장비의 값", "다섯 값을 읽음"],
    },
    {
      label: "계산",
      title: "읽은 값으로 다시 센다",
      subtitle: "장부의 곱셈은 그대로",
      diagram: {
        nodes: [MINE, DEV, CALC],
        edges: [...BASE_EDGES],
        pulses: [{ from: "dev", to: "calc", kind: "payload" }],
        highlight: ["calc"],
      },
      takeaway: "읽은 값을 **3절 장부에** 넣어 **다시 계산**한다",
      narration: "장비의 값을 3절 장부에 넣어 다시 계산하면 내 서비스에서 죽은 서버로 요청이 가는 시간이 나온다.",
      mentions: ["장비의 값", "3절 장부에", "다시 계산"],
    },
    {
      label: "동작",
      title: "같은 상황에서 제품이 다르게 움직인다",
      subtitle: "전부 실패와 비우기의 끝",
      diagram: {
        nodes: [MINE, DEV, CALC, ALL, END],
        edges: [...BASE_EDGES],
        highlight: ["all", "end"],
      },
      takeaway: "**전부 실패 때**와 **비우기 끝**의 동작이 갈린다",
      narration: "모든 서버가 검사에 실패하면 전부 실패 때의 동작이 거절 또는 전달로 갈린다. 비우기 끝에 남은 연결을 끊는 방식도 제품마다 다르다.",
      mentions: ["전부 실패 때", "거절 또는 전달", "비우기 끝", "끊는 방식"],
    },
    {
      label: "범위",
      title: "헤더 동작과 다루지 않은 것",
      subtitle: "이름·수명, 그리고 범위 밖",
      diagram: {
        nodes: [MINE, DEV, CALC, ALL, END, HDR, OUT],
        edges: [...BASE_EDGES],
        highlight: ["hdr", "out"],
      },
      takeaway: "**범위 밖**의 여러 지역·과부하·메시는 따로 본다",
      narration: "쿠키·헤더의 이름·수명·동작도 제품마다 다르다. 여러 지역 분산, 과부하 대응, 서비스 메시는 범위 밖이며 지역·과부하·메시는 다른 글의 몫이다.",
      mentions: ["쿠키·헤더", "이름·수명·동작", "범위 밖", "지역·과부하·메시"],
    },
  ],
};
