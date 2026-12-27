import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: limits(장비마다 다른 것과 다루지 않은 것). 값과 조건은 그 절의 본문에 있는 것만 쓴다.
 * 왼쪽 칸은 이 글의 예(Linux), 오른쪽 칸은 장비에 따라 달라지는 모양이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  ...(tone ? { tone } : {}),
});

const LINUX = N("linux", "Linux 예", "netfilter", 0, 0);
const OTHER = N("other", "다른 장비", "값·순서 확인", 1, 0, "warn");
const FIRST = N("first", "처음 맞은 줄", "대개 이 방식", 0, 1);
const NARROW = N("narrow", "구체적인 줄", "고르는 장비도", 1, 1);
const AFTER = N("after", "변환 뒤 주소", "Linux의 허용", 0, 2);
const BEFORE = N("before", "변환 전 주소", "적는 장비도", 1, 2);
const LOOSE = N("loose", "중간 패킷", "Linux는 받음", 0, 3, "store");
const STRICT = N("strict", "SYN 없는 연결", "대체로 버림", 1, 3, "warn");

const BASE_EDGE = { from: "linux", to: "other", dir: "none", dashed: true } as const;
const RULE_EDGE = { from: "first", to: "narrow", dir: "none", dashed: true } as const;
const NAT_EDGE = { from: "after", to: "before", dir: "none", dashed: true } as const;
const TCP_EDGE = { from: "loose", to: "strict", dir: "none", dashed: true } as const;

export const FW_LIMITS_SHORT: ShortExplainerSpec = {
  id: "fw-device-limits",
  tag: "방화벽 · 적용 범위",
  question: "Linux 예를 다른 장비에 그대로 옮겨도 될까?",
  scenes: [
    {
      label: "예의 자리",
      title: "Linux는 관찰할 수 있는 예다",
      subtitle: "원리는 통해도 값과 순서는 다르다",
      diagram: {
        nodes: [LINUX, OTHER],
        edges: [BASE_EDGE],
        marks: [{ x: 144, y: 130, text: "규칙·주소·복사 범위", tone: "warn" }],
        highlight: ["other"],
      },
      takeaway: "**Linux 예**의 숫자와 순서를 **다른 장비**에 그대로 옮기지 않는다",
      narration: "Linux 예는 netfilter와 conntrack으로 관찰한 것이다. 원리는 다른 장비에도 통하지만 값·순서 확인 없이 옮기면 안 되며, 특히 규칙·주소·복사 범위가 갈린다.",
      mentions: ["Linux 예", "netfilter", "다른 장비", "값·순서 확인", "규칙·주소·복사 범위"],
    },
    {
      label: "규칙",
      title: "어느 줄을 고르는지가 다르다",
      subtitle: "맞춰 보는 방식",
      diagram: {
        nodes: [LINUX, OTHER, FIRST, NARROW],
        edges: [BASE_EDGE, RULE_EDGE],
        highlight: ["first", "narrow"],
      },
      takeaway: "**처음 맞은 줄**이 아니라 **구체적인 줄**을 고르는 장비도 있다",
      narration: "규칙은 대개 처음 맞은 줄을 쓴다. 하지만 가장 구체적인 줄을 고르는 장비도 있으니 설명서를 먼저 확인한다.",
      mentions: ["처음 맞은 줄", "구체적인 줄", "고르는 장비도"],
    },
    {
      label: "주소",
      title: "정책에 적는 주소가 갈린다",
      subtitle: "변환과 정책의 순서",
      diagram: {
        nodes: [LINUX, OTHER, FIRST, NARROW, AFTER, BEFORE],
        edges: [BASE_EDGE, RULE_EDGE, NAT_EDGE],
        highlight: ["after", "before"],
      },
      takeaway: "허용에 **변환 뒤 주소**를 적을지 **변환 전 주소**를 적을지 확인한다",
      narration: "Linux의 허용 줄에는 변환 뒤 주소를 적는다. 변환 전 주소를 정책에 적는 장비도 있어 패킷 처리 순서를 먼저 찾는다.",
      mentions: ["변환 뒤 주소", "변환 전 주소"],
    },
    {
      label: "중간 패킷",
      title: "SYN을 못 본 연결의 처리도 다르다",
      subtitle: "Linux 기본 설정은 받아들인다",
      diagram: {
        nodes: [LINUX, OTHER, FIRST, NARROW, AFTER, BEFORE, LOOSE, STRICT],
        edges: [BASE_EDGE, RULE_EDGE, NAT_EDGE, TCP_EDGE],
        highlight: ["loose", "strict"],
      },
      takeaway: "**중간 패킷**을 받는 것은 일반 규칙이 아니다",
      footnote: "nf_conntrack_tcp_loose 기본값이 켜짐일 때의 동작이다.",
      narration: "Linux는 받음이 기본이라 이미 맺어진 연결의 중간 패킷으로 줄을 새로 만든다. 상용 방화벽은 SYN 없는 연결을 대체로 버림 쪽이 기본이다.",
      mentions: ["중간 패킷", "Linux는 받음", "SYN 없는 연결", "대체로 버림"],
    },
  ],
};
