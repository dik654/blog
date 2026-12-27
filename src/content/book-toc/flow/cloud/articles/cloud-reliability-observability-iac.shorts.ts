// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/cloud-reliability-observability-iac. 장 흐름의 "관측·복구" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)이고, 운영 고리를 목표 → 관측 → 코드 → 사본 → 실제 측정 → 두 검토 틀 순으로 뱀 모양으로 놓는다.
 * 숫자(47분, 15분, 60분, 여섯·다섯 기둥)는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_cloud-run-store-recover_contract.md
 */
const ZOOM = { path: ["Cloud", "실행·저장", "관측·복구"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const GOAL = (role: string, tone: Tone = "base", label = "복구 목표") => N("goal", label, role, C[1], R[0], tone);
const OBS = (label: string, role: string, tone: Tone = "base") => N("obs", label, role, C[1], R[1], tone);
const CODE = (label: string, role: string, tone: Tone = "base") => N("code", label, role, C[0], R[1], tone);
const COPY = (label: string, role: string, tone: Tone = "store") => N("copy", label, role, C[0], R[2], tone);
const CHECK = (role: string, tone: Tone = "base") => N("check", "실제 측정", role, C[1], R[2], tone);
const AWS = (role: string, tone: Tone = "base") => N("aws", "AWS 검토", role, C[0], R[3], tone);
const AZ = (role: string, tone: Tone = "base") => N("az", "Azure 검토", role, C[1], R[3], tone);

const LOOP: readonly ShortEdge[] = [
  { from: "req", to: "goal" },
  { from: "goal", to: "obs" },
  { from: "obs", to: "code" },
  { from: "code", to: "copy" },
  { from: "copy", to: "check" },
];
const REVIEW_AWS: ShortEdge = { from: "copy", to: "aws", dir: "none", dashed: true };
const REVIEW_AZ: ShortEdge = { from: "check", to: "az", dir: "none", dashed: true };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-crel",
  tag: "관측·복구",
  question: "주문을 어떻게 되살릴까?",
  scenes: [
    {
      label: "증상",
      title: "경보는 정상인데 주문은 47분 동안 실패",
      subtitle: "1절 · 증상",
      diagram: {
        nodes: [REQ("47분 실패", "warn"), OBS("CPU 경보", "정상 범위", "store")],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**CPU 경보**가 정상이어도 **요청 하나**는 실패한다",
      narration: "(가정) 결제 뒤 주문을 확정하려는 요청 하나가 47분 동안 실패했다. CPU 경보는 내내 정상 범위였다.",
      mentions: ["요청 하나", "47분", "CPU 경보"],
    },
    {
      label: "고리",
      title: "목표를 정하고 관측과 변경으로 잇는다",
      subtitle: "2절 · 운영 고리",
      diagram: {
        nodes: [REQ("다시 확인"), GOAL("중단·손실", "accent"), OBS("세 자료", "이상을 알림"), CODE("반복 배포", "수정·되돌리기", "accent")],
        edges: LOOP.slice(0, 3),
        pulses: [ask("req", "goal")],
        zoom: ZOOM,
        highlight: ["goal", "code"],
      },
      takeaway: "**복구 목표**에서 시작해 **반복 배포**로 고친다",
      narration: "복구 목표를 정하면 복제와 백업 주기가 따라 정해진다. 세 자료가 이상을 알리고, 반복 배포가 수정과 되돌리기를 빠르게 한다.",
      mentions: ["복구 목표", "세 자료", "반복 배포"],
    },
    {
      label: "숫자",
      title: "15분 손실과 60분 중단을 목표로 둔다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("60분 안에"), GOAL("15분·60분", "accent"), OBS("세 자료", "이상을 알림"), CODE("반복 배포", "수정·되돌리기"), COPY("복구 사본", "하루 1번 부족", "warn")],
        edges: LOOP.slice(0, 4),
        pulses: [ask("code", "copy")],
        zoom: ZOOM,
        highlight: ["goal", "copy"],
      },
      takeaway: "**복구 사본**이 하루 1번이면 15분 목표를 못 지킨다",
      narration: "(가정) 잃어도 되는 것은 15분치까지이고 60분 안에 돌아와야 한다. 하루 한 번인 복구 사본이나 두 시간 걸리는 복원은 목표를 넘긴다.",
      mentions: ["복구 사본", "15분", "60분"],
    },
    {
      label: "관측",
      title: "지표에서 추적으로, 다시 로그로 좁힌다",
      subtitle: "4절 · 세 자료",
      diagram: {
        nodes: [REQ("어디서 느렸나"), GOAL("15분·60분"), OBS("지표·로그·추적", "서로 다른 질문", "accent"), CODE("반복 배포", "수정·되돌리기"), COPY("복구 사본", "15분마다")],
        edges: LOOP.slice(0, 4),
        pulses: [ask("goal", "obs")],
        zoom: ZOOM,
        highlight: ["obs"],
      },
      takeaway: "**지표·로그·추적**은 각각 다른 질문에 답한다",
      narration: "지표·로그·추적 가운데 지표는 집계 숫자로 이상을 알리고, 추적은 요청 하나가 어느 구간에서 느려졌는지 잇고, 로그는 한 사건의 문맥을 남긴다.",
      mentions: ["지표·로그·추적", "요청 하나"],
    },
    {
      label: "코드",
      title: "손으로 고친 설정 대신 파일로 다시 만든다",
      subtitle: "5절 · 선언 코드",
      diagram: {
        nodes: [REQ("같은 환경으로"), GOAL("15분·60분"), OBS("지표·로그·추적", "원인 좁히기"), CODE("선언 코드", "검토·버전 관리", "accent"), COPY("복구 사본", "15분마다")],
        edges: LOOP.slice(0, 4),
        pulses: [ask("obs", "code")],
        zoom: ZOOM,
        highlight: ["code"],
      },
      takeaway: "**선언 코드**가 있어도 계획 검토는 빠질 수 없다",
      narration: "자원의 원하는 상태를 선언 코드로 적으면 다시 만들 수 있다. 상태 파일의 비밀, 삭제 계획, 수동 변경은 따로 관리한다.",
      mentions: ["선언 코드"],
    },
    {
      label: "이름",
      title: "숫자와 자료와 코드에 이름을 붙인다",
      subtitle: "6절 · 이름",
      diagram: {
        nodes: [REQ("복구 대상"), GOAL("15분·60분", "accent", "RPO·RTO"), OBS("관측 가능성", "내부 상태 추론", "accent"), CODE("IaC", "선언 파일", "accent"), COPY("복구 사본", "15분마다")],
        edges: LOOP.slice(0, 4),
        zoom: ZOOM,
        highlight: ["goal", "obs", "code"],
      },
      takeaway: "**RPO·RTO**, **관측 가능성**, **IaC**가 시험 이름이다",
      narration: "손실 구간과 복구 시간은 RPO·RTO, 출력 자료로 내부를 추론하는 성질은 관측 가능성, 코드로 관리하는 방식은 IaC다.",
      mentions: ["RPO·RTO", "관측 가능성", "IaC"],
    },
    {
      label: "처리",
      title: "오류율 경보부터 실제 RPO·RTO 측정까지",
      subtitle: "7절 · 장애 한 건",
      diagram: {
        nodes: [REQ("오류율 상승", "warn"), GOAL("15분·60분", "base", "RPO·RTO"), OBS("지표 → 추적", "그다음 로그"), CODE("되돌리기", "또는 전환", "accent"), COPY("복구 사본", "필요하면 복원"), CHECK("목표와 비교", "accent")],
        edges: LOOP,
        pulses: [ask("obs", "code"), { ...ask("copy", "check"), delay: 0.5 }],
        zoom: ZOOM,
        highlight: ["check"],
      },
      takeaway: "활동 완료가 아니라 **실제 측정** 결과를 본다",
      narration: "지표 → 추적 순으로 좁힌 뒤 되돌리기나 전환을 하고, 실제 측정으로 손실과 중단이 목표 안이었는지 비교한다.",
      mentions: ["지표 → 추적", "되돌리기", "실제 측정"],
    },
    {
      label: "AWS",
      title: "AWS는 여섯 기둥의 균형으로 검토한다",
      subtitle: "8절 · AWS",
      diagram: {
        nodes: [REQ("복구 대상"), GOAL("15분·60분", "base", "RPO·RTO"), OBS("지표 → 추적", "그다음 로그"), CODE("되돌리기", "또는 전환"), COPY("복구 사본", "지역 복제"), CHECK("목표와 비교"), AWS("여섯 기둥", "accent")],
        edges: [...LOOP, REVIEW_AWS],
        pulses: [ask("copy", "aws")],
        zoom: ZOOM,
        highlight: ["aws"],
      },
      takeaway: "**AWS 검토**는 여섯 기둥의 교환을 함께 본다",
      narration: "AWS 검토는 운영 우수성, 보안, 안정성, 성능 효율, 비용 최적화, 지속 가능성의 여섯 기둥을 본다. 지역 복제는 시간을 줄여도 비용이 는다.",
      mentions: ["AWS 검토", "여섯 기둥", "지역 복제"],
    },
    {
      label: "Azure",
      title: "Azure는 다섯 기둥으로 같은 교환을 본다",
      subtitle: "9절 · Azure",
      diagram: {
        nodes: [REQ("복구 대상"), GOAL("15분·60분", "base", "RPO·RTO"), OBS("지표 → 추적", "Monitor"), CODE("되돌리기", "Bicep 선언"), COPY("복구 사본", "지역 복제"), CHECK("목표와 비교"), AWS("여섯 기둥"), AZ("다섯 기둥", "accent")],
        edges: [...LOOP, REVIEW_AWS, REVIEW_AZ],
        pulses: [ask("check", "az")],
        zoom: ZOOM,
        highlight: ["az"],
      },
      takeaway: "**Azure 검토**도 요구와 교환을 기록한다",
      narration: "Azure 검토는 다섯 기둥을 쓴다. 자원 상태는 Bicep 선언으로 두고 지표·로그는 Monitor에서 본다.",
      mentions: ["Azure 검토", "다섯 기둥", "Monitor", "Bicep 선언"],
    },
    {
      label: "한계",
      title: "백업 성공과 경보는 운영 성공이 아니다",
      subtitle: "10절 · 남는 판단",
      diagram: {
        nodes: [REQ("살아났나?"), GOAL("15분·60분", "base", "RPO·RTO"), OBS("경보 발생", "담당자 필요", "warn"), CODE("자동화", "승인·중단 기준", "warn"), COPY("복구 사본", "복원 시험", "warn"), CHECK("목표와 비교", "accent")],
        edges: LOOP,
        zoom: ZOOM,
        highlight: ["copy", "check"],
      },
      takeaway: "**복구 사본**은 복원해 봐야 쓸 수 있는지 안다",
      narration: "복원에 실패하거나 키가 없으면 복구 사본은 쓸 수 없다. 경보 발생 뒤에도 담당자가 없으면 RTO를 넘고, 자동화는 실수도 빨리 퍼뜨린다.",
      mentions: ["복구 사본", "경보 발생", "자동화", "RTO"],
    },
  ],
};
