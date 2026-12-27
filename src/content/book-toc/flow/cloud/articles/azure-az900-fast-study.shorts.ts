// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need,
// 장면 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/azure-az900-fast-study. 장 흐름의 "AZ-900 기초" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 변경 하나(C0·R0)이고, 1절의 잘못 놓인 자원에서 출발해 3절의 자원 20개를 계층·규칙·도구에 놓아 간다.
 * 숫자(10개·20개, 25~40%, 2026년 7월)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_cert-azure_contract.md
 */
const ZOOM = { path: ["자격 확인", "Azure 범위", "AZ-900 기초"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

const REQ = (role: string, tone: Tone = "accent") => N("req", "변경 하나", role, 0, 0, tone);
const SUB = (label: string, role: string, tone: Tone = "base") => N("sub", label, role, 1, 0, tone);
const DEV = (tone: Tone = "base") => N("dev", "dev 그룹", "자원 10개", 0, 1, tone);
const PROD = (tone: Tone = "base") => N("prod", "prod 그룹", "자원 10개", 1, 1, tone);
const RULE = (label: string, role: string, tone: Tone = "store") => N("rule", label, role, 0, 2, tone);
const WATCH = (label: string, role: string, tone: Tone = "base") => N("watch", label, role, 1, 2, tone);
const LEFT = (label: string, role: string, tone: Tone = "base") => N("left", label, role, 0, 3, tone);
const RIGHT = (label: string, role: string, tone: Tone = "base") => N("right", label, role, 1, 3, tone);

const PUT: readonly ShortEdge[] = [{ from: "req", to: "sub" }];
const SPLIT: readonly ShortEdge[] = [...PUT, { from: "sub", to: "prod" }];
const ask = (from: string, to: string) => [{ from, to, kind: "request" as const }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "az900-flow",
  tag: "Azure 범위 · AZ-900",
  question: "자원은 어디에 놓였나?",
  scenes: [
    {
      label: "사고",
      title: "만든 자원이 개인 구독에 놓였다",
      subtitle: "1절 · 비용이 계속 는다",
      diagram: {
        nodes: [REQ("자원 하나 생성"), SUB("개인 구독", "팀이 안 보는 곳", "warn"), RULE("다른 범위", "경보·잠금")],
        edges: [...PUT],
        pulses: ask("req", "sub"),
        zoom: ZOOM,
        highlight: ["sub"],
      },
      takeaway: "**변경 하나**가 **개인 구독**에 놓여 눈에 띄지 않았다",
      narration: "변경 하나로 실습 자원을 만들었는데 개인 구독에 놓였다. 기능은 정상이라 며칠 동안 눈치채지 못했다.",
      mentions: ["변경 하나", "개인 구독"],
    },
    {
      label: "네 틀",
      title: "위치와 계층 밖에 규칙과 관측이 붙는다",
      subtitle: "2절 · 자원을 둘러싼 틀",
      diagram: {
        nodes: [REQ("자원 하나"), SUB("팀 구독", "위치와 계층"), RULE("접근·규칙", "역할·Policy"), WATCH("비용·상태", "배포 뒤 확인")],
        edges: [...PUT],
        highlight: ["rule", "watch"],
      },
      takeaway: "**팀 구독** 같은 계층에 **접근·규칙**과 관측이 붙는다",
      narration: "자원은 위치에 놓이고 팀 구독 같은 계층에서 관리된다. 접근·규칙을 정한 뒤에는 비용·상태를 계속 본다.",
      mentions: ["팀 구독", "접근·규칙", "비용·상태"],
    },
    {
      label: "두 팀",
      title: "자원 20개를 두 리소스 그룹에 나눈다",
      subtitle: "3절 · 팀별 10개",
      diagram: {
        nodes: [REQ("자원 20개"), SUB("팀 구독", "월 100만원"), DEV("accent"), PROD("accent"), RULE("접근·규칙", "역할·Policy"), WATCH("비용·상태", "태그로 추적")],
        edges: [...SPLIT],
        pulses: ask("sub", "prod"),
        highlight: ["dev", "prod"],
      },
      takeaway: "**dev 그룹**과 **prod 그룹**에 10개씩 놓는다",
      narration: "개발팀은 dev 그룹, 운영팀은 prod 그룹에 자원 10개씩을 둔다. 전체 월 100만원은 태그로 추적한다.",
      mentions: ["dev 그룹", "prod 그룹", "월 100만원"],
    },
    {
      label: "범위",
      title: "위에 붙인 규칙은 아래까지 닿을 수 있다",
      subtitle: "4절 · 테넌트에서 자원까지",
      diagram: {
        nodes: [REQ("자원 20개", "base"), SUB("관리 그룹", "Policy를 붙임", "accent"), DEV(), PROD(), RULE("접근·규칙", "아래로 상속"), WATCH("비용·상태", "태그로 추적")],
        edges: [...SPLIT],
        pulses: ask("sub", "prod"),
        highlight: ["sub"],
      },
      takeaway: "**관리 그룹**의 규칙은 편하지만 실수도 넓게 번진다",
      narration: "관리 그룹처럼 상위 범위에 Policy를 붙이면 아래 여러 자원에 영향을 줄 수 있다. 그래서 dev 그룹과 prod 그룹의 경계를 민감도에 맞춰 나눈다.",
      mentions: ["관리 그룹", "Policy", "dev 그룹", "prod 그룹"],
    },
    {
      label: "도구",
      title: "이름이 비슷한 도구를 하는 일로 가른다",
      subtitle: "5절 · 권고·강제·보호·관측",
      diagram: {
        nodes: [REQ("자원 20개", "base"), SUB("관리 그룹", "Policy를 붙임"), DEV(), PROD(), RULE("Policy", "평가·거부"), WATCH("Monitor", "지표·로그"), LEFT("Advisor·Lock", "권고·보호", "accent")],
        edges: [...SPLIT],
        highlight: ["left"],
      },
      takeaway: "권고는 Advisor, 강제는 **Policy**, 보호는 Lock이다",
      narration: "Policy는 규칙을 평가하고 거부할 수 있다. Advisor·Lock은 권고와 삭제 보호를 나눠 맡고, Monitor는 내 자원의 지표·로그를 본다.",
      mentions: ["Policy", "Advisor·Lock", "Monitor", "지표·로그"],
    },
    {
      label: "영역",
      title: "세 공식 영역에 이름을 붙인다",
      subtitle: "6절 · 비중 25~40%",
      diagram: {
        nodes: [REQ("자원 20개", "base"), SUB("관리 그룹", "Policy를 붙임"), DEV(), PROD(), RULE("Policy", "평가·거부"), WATCH("Monitor", "지표·로그"), LEFT("Advisor·Lock", "권고·보호"), RIGHT("세 영역", "25~40%", "accent")],
        edges: [...SPLIT],
        highlight: ["right"],
      },
      takeaway: "**세 영역** 가운데 4분의 1보다 작은 것은 없다",
      narration: "세 영역의 비중은 각각 25~40% 사이에 있다. 그래서 한 축을 버리는 전략은 위험하다.",
      mentions: ["세 영역", "25~40%"],
    },
    {
      label: "판단",
      title: "배포를 막으라는 문제에는 Policy가 남는다",
      subtitle: "7절 · 동사와 범위",
      diagram: {
        nodes: [REQ("잘못된 리전", "warn"), SUB("관리 그룹", "여러 구독"), DEV(), PROD(), RULE("Policy", "배포를 막는다", "accent"), WATCH("Monitor", "지표·로그"), LEFT("Advisor·Lock", "탈락", "muted"), RIGHT("세 영역", "25~40%")],
        edges: [...SPLIT],
        pulses: ask("req", "sub"),
        highlight: ["rule"],
      },
      takeaway: "**잘못된 리전**은 관리 그룹의 **Policy**로 막는다",
      narration: "잘못된 리전 배포를 여러 구독에서 막으려면 관리 그룹에 Policy를 적용한다. Advisor·Lock은 탈락이다.",
      mentions: ["잘못된 리전", "관리 그룹", "Policy", "Advisor·Lock", "탈락"],
    },
    {
      label: "근거",
      title: "범위는 공식 가이드의 날짜로 확인한다",
      subtitle: "8절 · 2026년 7월 기준",
      diagram: {
        nodes: [REQ("다시 확인", "base"), SUB("관리 그룹", "여러 구독"), DEV(), PROD(), RULE("Policy", "배포를 막는다"), WATCH("Monitor", "지표·로그"), LEFT("Advisor·Lock", "권고·보호"), RIGHT("공식 가이드", "2026년 7월", "accent")],
        edges: [...SPLIT],
        highlight: ["right"],
      },
      takeaway: "**공식 가이드**의 **2026년 7월** 변경일을 기준 삼는다",
      narration: "공식 가이드는 2026년 7월 기준 범위를 밝힌다. 번역판은 늦게 갱신될 수 있어 영어 변경표도 본다.",
      mentions: ["공식 가이드", "2026년 7월"],
    },
    {
      label: "비교",
      title: "사설 연결과 공개 연결을 한 축에 놓는다",
      subtitle: "9절 · 가까운 개념",
      diagram: {
        nodes: [REQ("보기 고르기", "base"), SUB("관리 그룹", "여러 구독"), DEV(), PROD(), RULE("Policy", "거버넌스"), WATCH("Monitor", "지표·로그"), LEFT("Endpoint", "공개·사설", "accent"), RIGHT("연결 두 가지", "터널·사설선", "accent")],
        edges: [...SPLIT],
        highlight: ["left", "right"],
      },
      takeaway: "**Endpoint**는 주소, **연결 두 가지**는 지나는 길을 본다",
      narration: "Endpoint는 공개·사설 주소의 차이다. 다른 망을 잇는 연결 두 가지는 터널·사설선으로 갈린다.",
      mentions: ["Endpoint", "공개·사설", "연결 두 가지", "터널·사설선"],
    },
    {
      label: "다음",
      title: "설명에서 끝내지 않고 만들어 본다",
      subtitle: "10절 · AZ-104 실습",
      diagram: {
        nodes: [REQ("직접 만들기"), SUB("관리 그룹", "여러 구독"), DEV(), PROD(), RULE("Policy", "거버넌스"), WATCH("Monitor", "경보"), LEFT("삭제·복구", "기록 남김"), RIGHT("AZ-104 실습", "Bicep·CLI", "accent")],
        edges: [...SPLIT],
        highlight: ["right"],
      },
      takeaway: "**AZ-104 실습**에서 만들고 **삭제·복구**를 남긴다",
      narration: "AZ-900은 설명 능력을 보는 시험이다. AZ-104 실습에서 Bicep·CLI로 만들고 삭제·복구를 기록한다.",
      mentions: ["AZ-104 실습", "Bicep·CLI", "삭제·복구"],
    },
  ],
};
