// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/azure-architect-devops-paths. 장 그림의 "305·400 경로" 칸(C0·R2)을 확대한다.
 * 계약: .ops-logs/flow_cloud_cert-azure_contract.md. 주인공 "변경 하나"(req, C0·R0), 설계 칸(d)과 전달 칸(v)은 모든 장면에서 같은 자리다.
 * 숫자는 모두 글에 있는 값이다.
 */
const ZOOM = { path: ["자격 확인", "Azure 범위", "305·400 경로"], origin: { x: 66, y: 173 } } as const;

const AT = {
  a: [C[1], R[0]],
  d: [C[0], R[1]],
  v: [C[1], R[1]],
  b: [C[0], R[2]],
  c: [C[1], R[2]],
} as const;
type Box = readonly [slot: keyof typeof AT, id: string, label: string, role: string, tone?: ShortNode["tone"]];

function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  boxes: readonly Box[],
  links: readonly (readonly [string, string])[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  const nodes: ShortNode[] = [{ id: "req", label: "변경 하나", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  for (const [slot, id, name, role, tone] of boxes) nodes.push({ id, label: name, role, x: AT[slot][0], y: AT[slot][1], tone: tone ?? "base" });
  const edges = links.map(([from, to]) => ({ from, to }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

const FORK = [["req", "d"], ["req", "v"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cl-az-paths",
  tag: "305·400 경로",
  question: "305와 400, 무엇이 다른가?",
  scenes: [
    scene(
      "사건",
      "배포 한 번이 두 지역을 함께 망가뜨린다",
      "1절 · 빈칸 두 개",
      "두 지역 배포",
      [["d", "d", "구조 담당", "ring 못 정함", "warn"], ["v", "v", "전달 담당", "목표 모름", "warn"]],
      FORK,
      "**구조 담당**과 **전달 담당**의 빈칸이 다르다",
      "(가정) 변경 하나가 두 지역 배포로 나가 둘 다 망가졌다. 구조 담당은 ring과 승인 단계를 정하지 않았고, 전달 담당은 지역별 복구 목표를 몰랐다.",
      ["변경 하나", "구조 담당", "전달 담당"],
    ),
    scene(
      "경계",
      "설계는 만들 것을, DevOps는 흐름을 정한다",
      "2절 · 두 역할",
      "사업 요구",
      [["d", "d", "설계", "무엇을 만들지"], ["v", "v", "DevOps", "어떻게 흐를지"]],
      FORK,
      "**설계**와 **DevOps**는 중심 질문이 다르다",
      "설계는 사업 요구를 신원·저장·연속성 선택으로 바꾸고, DevOps는 소스에서 관측까지 변경이 흐르는 길을 잇는다.",
      ["설계", "DevOps", "사업 요구"],
    ),
    scene(
      "목표",
      "30분 복구와 하루 20회 배포를 함께 둔다",
      "3절 · (가정) 주문 서비스",
      "30분·20회",
      [["d", "d", "설계", "복제·전환"], ["v", "v", "DevOps", "자동 중단"], ["b", "meet", "같은 지표", "운영 절차"]],
      [...FORK, ["d", "meet"], ["v", "meet"]],
      "두 판단은 **같은 지표**에서 만난다",
      "주문 서비스의 30분 복구는 설계가 복제·전환으로 맞추고, 하루 20회 배포는 DevOps가 10% 먼저 내보내는 배포와 자동 중단으로 받친다. 둘은 같은 지표에서 만난다.",
      ["설계", "DevOps", "같은 지표", "자동 중단"],
    ),
    scene(
      "입구",
      "지금 가진 경험이 시험의 입구를 정한다",
      "4절 · 선행 능력",
      "30분·20회",
      [["a", "now", "지금 경험", "입구를 정함"], ["d", "d", "AZ-305", "관리 경험 전제"], ["v", "v", "AZ-400", "관리·개발"]],
      [["now", "d"], ["now", "v"]],
      "**지금 경험**이 두 시험의 입구를 가른다",
      "지금 경험을 먼저 본다. AZ-305는 Azure 관리 경험을 전제로 하고, AZ-400은 관리·개발 중 한쪽이 강하고 다른 쪽도 알아야 한다.",
      ["지금 경험", "AZ-305", "AZ-400"],
    ),
    scene(
      "교환",
      "하나를 늘리면 다른 비용이 따라온다",
      "5절 · 교환 관계",
      "선택",
      [["d", "d", "AZ-305", "복제 늘림"], ["v", "v", "AZ-400", "승인 늘림"], ["b", "cost", "비용·주권", "관리가 는다", "warn"], ["c", "lead", "리드 타임", "길어진다", "warn"]],
      [...FORK, ["d", "cost"], ["v", "lead"]],
      "**비용·주권**과 **리드 타임**이 대가다",
      "지역 복제를 늘리면 비용·주권 관리가 늘고, 승인 단계를 늘리면 리드 타임이 길어진다. 시험은 이 교환을 고르게 한다.",
      ["비용·주권", "리드 타임"],
    ),
    scene(
      "이름",
      "Expert에는 선행 Associate 자격이 있다",
      "6절 · 현행과 폐지",
      "선택",
      [["d", "d", "AZ-305", "설계 시험"], ["v", "v", "AZ-400", "DevOps 시험"], ["b", "assoc", "Associate", "선행 자격"], ["c", "old", "AZ-204", "2026-07 폐지", "muted"]],
      [...FORK, ["assoc", "d"], ["old", "v"]],
      "**Associate** 없이는 Expert가 나오지 않는다",
      "AZ-305에는 관리자 Associate가, AZ-400에는 관리자나 개발자 Associate가 선행 자격이다. 개발자 쪽 시험 AZ-204는 2026년 7월 31일 폐지됐다.",
      ["AZ-305", "AZ-400", "Associate", "AZ-204"],
    ),
    scene(
      "선택",
      "공고의 책임 동사를 세어 경로를 고른다",
      "7절 · 선택 절차",
      "맡을 책임",
      [["a", "post", "목표 공고", "동사를 센다"], ["d", "d", "AZ-305", "design"], ["v", "v", "AZ-400", "pipeline"]],
      [["post", "d"], ["post", "v"]],
      "**목표 공고**의 동사가 경로를 고른다",
      "목표 공고에서 design·governance가 거듭되면 AZ-305, pipeline·release가 거듭되면 AZ-400 쪽이다. 그다음 선행 조건의 격차를 본다.",
      ["목표 공고", "AZ-305", "AZ-400"],
    ),
    scene(
      "305 비중",
      "AZ-305는 인프라 설계가 가장 크다",
      "8절 · 30~35%",
      "설계 사례",
      [["d", "d", "AZ-305", "설계 시험"], ["v", "v", "AZ-400", "DevOps 시험"], ["b", "infra", "인프라", "30~35%"], ["c", "note", "설계 기록", "대안과 교환"]],
      [...FORK, ["d", "note"], ["d", "infra"]],
      "**인프라** 30~35%, 선택은 **설계 기록**에",
      "AZ-305는 인프라가 30~35%로 가장 크다. 고른 구조와 포기한 대안, 교환을 설계 기록으로 남기고 복구 목표를 숫자로 넣는다.",
      ["AZ-305", "인프라", "설계 기록"],
    ),
    scene(
      "400 비중",
      "AZ-400은 파이프라인이 절반을 넘는다",
      "9절 · 50~55%",
      "전달 사례",
      [["d", "d", "AZ-305", "설계 시험"], ["v", "v", "AZ-400", "DevOps 시험"], ["b", "run", "되돌리기", "실패·중단"], ["c", "pipe", "파이프라인", "50~55%"]],
      [...FORK, ["v", "run"], ["v", "pipe"]],
      "**파이프라인** 50~55%, 실패까지 보여 준다",
      "AZ-400의 빌드·릴리스 파이프라인은 50~55%다. 실습에서는 성공 한 번보다 실패·중단·되돌리기를 보여 준다.",
      ["AZ-400", "파이프라인", "되돌리기"],
    ),
    scene(
      "한계",
      "AZ-204 자료는 기술 참고로만 쓴다",
      "10절 · 옛 자료",
      "접수 직전",
      [["d", "d", "AZ-305", "설계 시험"], ["v", "v", "AZ-400", "DevOps 시험"], ["b", "check", "다시 확인", "공식 문서"], ["c", "old", "AZ-204", "기술 참고만", "muted"]],
      [...FORK, ["old", "v"], ["d", "check"]],
      "**AZ-204**는 참고로만, 접수 전 **다시 확인**",
      "AZ-204의 기술 범위는 실습에 도움이 되지만 현행 자격 경로가 아니다. 접수 직전에 공식 문서를 다시 확인하고 날짜를 남긴다.",
      ["AZ-204", "다시 확인", "접수 직전"],
    ),
  ],
};
