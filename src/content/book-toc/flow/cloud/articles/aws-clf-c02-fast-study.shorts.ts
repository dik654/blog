// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/aws-clf-c02-fast-study. 장 흐름(cert-aws)의 "CLF 기초" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 장과 같은 "변경 하나"(C0·R0)다. 그 변경을 배포하기 전 월 비용을 묻는 문제 하나를 CLF 규칙으로 판정해 간다.
 * 숫자는 글에 있는 값만 쓴다. 계약: .ops-logs/flow_cloud_cert-aws_contract.md
 */
const ZOOM = { path: ["자격 확인", "AWS 범위", "CLF 범위"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "변경 하나", role, 0, 0, tone);
const OWNER = (role: string, tone: Tone = "base") => N("own", "책임 나누기", role, 1, 1, tone);
const CLUE = (role: string, tone: Tone = "base") => N("clue", "문제 단서", role, 0, 1, tone);
const TIME = (role: string, tone: Tone = "base") => N("time", "시험 시간", role, 1, 0, tone);
const AREA = (role: string, tone: Tone = "base") => N("area", "네 영역", role, 0, 2, tone);
const TOOL = (role: string, tone: Tone = "base") => N("tool", "비용 도구", role, 1, 2, tone);
const RULE = (role: string, tone: Tone = "base") => N("rule", "선택 규칙", role, 0, 3, tone);
const CHECK = (role: string, tone: Tone = "base") => N("chk", "공식 가이드", role, 1, 3, tone);

const E1: ShortEdge = { from: "req", to: "own" };
const E2: ShortEdge = { from: "req", to: "clue" };
const E3: ShortEdge = { from: "clue", to: "time" };
const E4: ShortEdge = { from: "clue", to: "area" };
const E5: ShortEdge = { from: "area", to: "tool" };
const E6: ShortEdge = { from: "area", to: "rule" };
const E7: ShortEdge = { from: "rule", to: "chk" };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cclf",
  tag: "AWS 자격 CLF",
  question: "CLF는 무엇을 가르나?",
  scenes: [
    {
      label: "증상",
      title: "이름은 알았지만 책임자를 반대로 골랐다",
      subtitle: "1절 · 증상",
      diagram: {
        nodes: [REQ("모의 문제"), OWNER("반대로 고름", "warn")],
        edges: [E1],
        pulses: [ask("req", "own")],
        zoom: ZOOM,
        highlight: ["own"],
      },
      takeaway: "**변경 하나**에도 먼저 **책임 나누기**가 필요하다",
      narration: "(가정) 모의 문제에서 저장 서비스 이름은 기억하고도 고객 몫인 접근 정책을 공급자 몫으로 골랐다. 책임 나누기가 먼저다.",
      mentions: ["책임 나누기", "모의 문제"],
      textOnly: ["변경 하나"],
    },
    {
      label: "단서",
      title: "문장에서 요구·책임·범주·비용을 찾는다",
      subtitle: "2절 · 단서",
      diagram: {
        nodes: [REQ("배포 전 비용"), OWNER("공유 책임"), CLUE("네 가지", "accent")],
        edges: [E1, E2],
        pulses: [ask("req", "clue")],
        zoom: ZOOM,
        highlight: ["clue"],
      },
      takeaway: "**문제 단서**는 제품명보다 역할을 먼저 알려 준다",
      narration: "누가 패치하는지, 사용량이 급증하는지, 예산을 알려야 하는지 같은 문제 단서를 먼저 찾는다.",
      mentions: ["문제 단서"],
    },
    {
      label: "시간",
      title: "90분에 65문항, 한 문항 약 83초",
      subtitle: "3절 · 시간",
      diagram: {
        nodes: [REQ("배포 전 비용"), OWNER("공유 책임"), CLUE("네 가지"), TIME("약 83초", "accent")],
        edges: [E1, E2, E3],
        zoom: ZOOM,
        highlight: ["time"],
      },
      takeaway: "**시험 시간**은 문항당 평균 **약 83초**다",
      narration: "시험 시간 90분을 65문항으로 나누면 약 83초다. 선명한 것부터 확정하고 어려운 것은 표시해 둔다.",
      mentions: ["시험 시간", "약 83초"],
    },
    {
      label: "영역",
      title: "네 영역을 회사의 도입 순서로 잇는다",
      subtitle: "4절 · 도입 순서",
      diagram: {
        nodes: [REQ("배포 전 비용"), OWNER("공유 책임"), CLUE("네 가지"), TIME("약 83초"), AREA("도입 순서", "accent")],
        edges: [E1, E2, E3, E4],
        zoom: ZOOM,
        highlight: ["area"],
      },
      takeaway: "**네 영역**은 가치, 책임, 서비스, 비용 순으로 이어진다",
      narration: "네 영역을 도입 이유, 책임, 서비스 조합, 비용과 지원의 도입 순서로 놓으면 흩어진 이름이 한 흐름이 된다.",
      mentions: ["네 영역", "도입 순서"],
    },
    {
      label: "도구",
      title: "비용 도구는 쓰는 시점이 서로 다르다",
      subtitle: "5절 · 입력과 시점",
      diagram: {
        nodes: [REQ("배포 전 비용"), OWNER("공유 책임"), CLUE("네 가지"), TIME("약 83초"), AREA("도입 순서"), TOOL("시점이 다름", "accent")],
        edges: [E1, E2, E3, E4, E5],
        zoom: ZOOM,
        highlight: ["tool"],
      },
      takeaway: "**비용 도구**는 **시점이 다름**으로 가른다",
      narration: "Pricing Calculator는 배포 전 추정, Cost Explorer는 지난 기록 분석, Budgets는 한도 알림이라 비용 도구는 시점이 다름으로 가른다.",
      mentions: ["비용 도구", "시점이 다름"],
    },
    {
      label: "이름",
      title: "공식 영역 비중과 대표 서비스를 붙인다",
      subtitle: "6절 · 이름",
      diagram: {
        nodes: [REQ("배포 전 비용"), OWNER("공유 책임"), CLUE("네 가지"), TIME("약 83초"), AREA("기술+보안 64%", "accent"), TOOL("시점이 다름")],
        edges: [E1, E2, E3, E4, E5],
        zoom: ZOOM,
        highlight: ["area"],
      },
      takeaway: "**기술+보안 64%**이니 두 영역을 미루지 않는다",
      narration: "비중은 개념 24, 보안 30, 기술 34, 청구·지원 12퍼센트다. 기술+보안 64%에 EC2·S3 같은 대표 서비스를 역할별로 붙인다.",
      mentions: ["기술+보안 64%"],
    },
    {
      label: "판정",
      title: "배포 전 월 비용은 추정 도구를 고른다",
      subtitle: "7절 · 한 문제",
      diagram: {
        nodes: [REQ("배포 전 비용"), OWNER("공유 책임"), CLUE("네 가지"), TIME("약 83초"), AREA("기술+보안 64%"), TOOL("추정 도구", "accent"), RULE("탈락 이유", "accent")],
        edges: [E1, E2, E3, E4, E5, E6],
        pulses: [ask("area", "rule")],
        zoom: ZOOM,
        highlight: ["tool", "rule"],
      },
      takeaway: "**추정 도구**를 고르고 **탈락 이유**도 적는다",
      narration: "배포 전이라 기록이 없으니 추정 도구인 Pricing Calculator를 고르고, 다른 보기의 탈락 이유를 한 줄씩 적는다.",
      mentions: ["추정 도구", "탈락 이유"],
    },
    {
      label: "가이드",
      title: "범위는 공식 가이드의 비중과 과제로 본다",
      subtitle: "8절 · 근거",
      diagram: {
        nodes: [REQ("배포 전 비용"), OWNER("공유 책임"), CLUE("네 가지"), TIME("약 83초"), AREA("기술+보안 64%"), TOOL("추정 도구"), RULE("탈락 이유"), CHECK("비중과 과제", "accent")],
        edges: [E1, E2, E3, E4, E5, E6, E7],
        zoom: ZOOM,
        highlight: ["chk"],
      },
      takeaway: "**공식 가이드**의 목록 순서는 중요도가 아니다",
      narration: "공식 가이드는 비중과 과제를 제시하고 서비스 목록 순서는 중요도가 아니라고 밝힌다. 접수 전에 최신본을 본다.",
      mentions: ["공식 가이드", "비중과 과제"],
    },
    {
      label: "비교",
      title: "자주 틀리는 쌍은 한 문장으로 묶는다",
      subtitle: "9절 · 비교",
      diagram: {
        nodes: [REQ("배포 전 비용"), OWNER("공유 책임"), CLUE("네 가지"), TIME("약 83초"), AREA("기술+보안 64%"), TOOL("추정 도구"), RULE("SG·NACL", "accent"), CHECK("비중과 과제")],
        edges: [E1, E2, E3, E4, E5, E6, E7],
        zoom: ZOOM,
        highlight: ["rule"],
      },
      takeaway: "**선택 규칙**은 쌍마다 한 문장으로 적는다",
      narration: "SG·NACL, 리전과 가용 영역, S3·EBS·EFS, Spot처럼 자주 틀리는 쌍은 한 문장 선택 규칙으로 묶는다.",
      mentions: ["선택 규칙", "SG·NACL"],
    },
    {
      label: "마무리",
      title: "덤프 대신 공식 연습, 합격선은 700",
      subtitle: "10절 · 남는 판단",
      diagram: {
        nodes: [REQ("규칙으로 판정"), OWNER("공유 책임"), CLUE("네 가지"), TIME("약 83초"), AREA("기술+보안 64%"), TOOL("추정 도구"), RULE("역할·시점", "accent"), CHECK("공식 연습", "accent")],
        edges: [E1, E2, E3, E4, E5, E6, E7],
        pulses: [ask("rule", "chk")],
        zoom: ZOOM,
        highlight: ["req", "chk"],
      },
      takeaway: "**선택 규칙**을 **공식 연습**으로 확인해 다음 시험에 넘긴다",
      narration: "덤프는 믿지 않고 공식 연습으로 오답을 역할·시점·책임의 선택 규칙으로 고친다. 합격선 700을 향해 큰 영역부터 끝낸다.",
      mentions: ["선택 규칙", "공식 연습", "역할·시점"],
      textOnly: ["책임", "700"],
    },
  ],
};
