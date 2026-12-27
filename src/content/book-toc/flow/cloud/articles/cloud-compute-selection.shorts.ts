// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/cloud-compute-selection(2장 첫 글). 장 흐름의 "실행 고르기" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)이고, 실행 단위(C1·R0)에 무엇이 붙는지를 절 순서대로 더한다.
 * 숫자(0.2초, 초당 1건, 100건, 4.8시간, 20건)는 글과 3절 그림에 있는 가정 값이다. 계약: .ops-logs/flow_cloud_cloud-run-store-recover_contract.md
 */
const ZOOM = { path: ["Cloud", "실행·저장", "실행 고르기"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, 0, 0, tone);
const UNIT = (role: string, tone: Tone = "base") => N("unit", "실행 단위", role, 1, 0, tone);
const PEAK = (role: string, tone: Tone = "base") => N("peak", "점심 피크", role, 0, 1, tone);
const STORE = (role: string, tone: Tone = "store") => N("store", "공유 저장소", role, 1, 1, tone);
const SHAPE = (role: string, tone: Tone = "base") => N("shape", "작업 모양", role, 0, 2, tone);
const CTL = (role: string, tone: Tone = "base") => N("ctl", "제어와 책임", role, 1, 2, tone);
const FILTER = (role: string, tone: Tone = "base") => N("filter", "후보 거르기", role, 0, 3, tone);
const MEASURE = (role: string, tone: Tone = "base") => N("meas", "실제 측정", role, 1, 3, tone);

const RUN: ShortEdge = { from: "req", to: "unit" };
const SAVE: ShortEdge = { from: "unit", to: "store" };
const WEIGH: ShortEdge = { from: "shape", to: "ctl" };
const PICK: ShortEdge = { from: "shape", to: "filter" };
const CHECK: ShortEdge = { from: "filter", to: "meas" };
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ccompute",
  tag: "2장 실행 선택",
  question: "무엇 위에서 돌릴까?",
  scenes: [
    {
      label: "증상",
      title: "평균 초당 1건인데 피크에 무너졌다",
      subtitle: "1절 · 증상",
      diagram: {
        nodes: [REQ("0.2초면 끝"), UNIT("늦게 뜬다", "warn"), PEAK("초당 100건", "warn")],
        edges: [RUN],
        pulses: [ask("req", "unit")],
        zoom: ZOOM,
        highlight: ["req", "peak"],
      },
      takeaway: "**요청 하나**가 짧아도 **점심 피크**에는 목표를 놓친다",
      narration: "(가정) 요청 하나는 0.2초면 끝나지만 점심 피크에 초당 100건이 몰리자 새 실행 단위가 늦게 떴다.",
      mentions: ["요청 하나", "점심 피크", "100건", "실행 단위"],
    },
    {
      label: "모양",
      title: "요청, 긴 작업, 상시 프로세스를 가른다",
      subtitle: "2절 · 세 가지 모양",
      diagram: {
        nodes: [REQ("0.2초면 끝"), UNIT("아직 미정"), PEAK("초당 100건"), SHAPE("세 가지", "accent")],
        edges: [RUN],
        zoom: ZOOM,
        highlight: ["shape"],
      },
      takeaway: "**작업 모양**부터 나눠야 후보를 줄일 수 있다",
      narration: "짧고 독립된 요청, 몇 시간 걸리는 작업, 늘 연결을 유지하는 서버는 작업 모양이 달라 요구하는 것도 다르다.",
      mentions: ["작업 모양"],
    },
    {
      label: "계산",
      title: "하루 4.8시간이지만 피크에는 20건이 겹친다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("하루 4.8시간"), UNIT("20건 동시에", "accent"), PEAK("초당 100건"), SHAPE("짧은 요청")],
        edges: [RUN],
        pulses: [ask("req", "unit"), { ...ask("req", "unit"), delay: 0.4 }],
        zoom: ZOOM,
        highlight: ["unit"],
      },
      takeaway: "평균 비용보다 **20건 동시** 실행을 받는지가 먼저다",
      narration: "8만6400건에 0.2초를 곱하면 하루 4.8시간이다. 그러나 점심 피크의 초당 100건에는 20건 동시 실행이 필요하다.",
      mentions: ["4.8시간", "점심 피크", "20건 동시"],
    },
    {
      label: "제어",
      title: "더 많이 바꿀 수 있으면 더 많이 맡는다",
      subtitle: "4절 · 제어와 책임",
      diagram: {
        nodes: [REQ("짧은 요청"), UNIT("후보 여럿"), PEAK("초당 100건"), SHAPE("짧은 요청"), CTL("VM↔함수", "accent")],
        edges: [RUN, WEIGH],
        zoom: ZOOM,
        highlight: ["ctl"],
      },
      takeaway: "**제어와 책임**은 함께 늘고 함께 줄어든다",
      narration: "가상 서버(VM)는 운영체제까지 바꾸는 대신 패치와 교체를 맡는다. 함수 쪽으로 갈수록 제어와 책임이 함께 줄어든다.",
      mentions: ["제어와 책임", "VM", "함수"],
    },
    {
      label: "상태",
      title: "상태는 실행 단위 밖에 둔다",
      subtitle: "5절 · 복제본",
      diagram: {
        nodes: [REQ("다음 요청"), UNIT("언제든 교체", "accent"), PEAK("초당 100건"), STORE("세션·파일", "accent"), SHAPE("짧은 요청"), CTL("VM↔함수")],
        edges: [RUN, SAVE, WEIGH],
        pulses: [{ from: "unit", to: "store", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["store"],
      },
      takeaway: "**공유 저장소**에 두면 어느 실행 단위든 이어받는다",
      narration: "장바구니를 한 서버 메모리에만 두면 다음 요청에서 사라져 보인다. 그래서 세션·파일은 공유 저장소로 옮기고 실행 단위는 바꿔도 되게 만든다.",
      mentions: ["공유 저장소", "실행 단위", "세션·파일"],
    },
    {
      label: "이름",
      title: "역할에 VM·컨테이너·PaaS·함수를 붙인다",
      subtitle: "6절 · 이름",
      diagram: {
        nodes: [REQ("다음 요청"), UNIT("VM~서버리스", "accent"), PEAK("초당 100건"), STORE("세션·파일"), SHAPE("짧은 요청"), CTL("맡기는 층", "accent")],
        edges: [RUN, SAVE, WEIGH],
        zoom: ZOOM,
        highlight: ["unit", "ctl"],
      },
      takeaway: "서비스 이름보다 **맡기는 층**을 먼저 기억한다",
      narration: "운영체제 단위는 VM, 이미지 단위는 컨테이너, 실행 틀을 맡기면 PaaS, 이벤트마다 돌면 서버리스 함수다. 이름보다 맡기는 층이 먼저다.",
      mentions: ["맡기는 층", "VM", "서버리스"],
    },
    {
      label: "거르기",
      title: "요구 조건으로 후보를 하나씩 지운다",
      subtitle: "7절 · 선택 절차",
      diagram: {
        nodes: [REQ("사례 API"), UNIT("남은 후보"), PEAK("초당 100건"), STORE("세션·파일"), SHAPE("짧은 요청"), CTL("운영 역량"), FILTER("조건 순서", "accent")],
        edges: [RUN, SAVE, WEIGH, PICK],
        pulses: [ask("shape", "filter")],
        zoom: ZOOM,
        highlight: ["filter"],
      },
      takeaway: "**후보 거르기**는 수명, 제어, 피크, 운영 순서다",
      narration: "후보 거르기는 최대 실행 시간과 상시 프로세스, 직접 제어, 피크와 상태 위치, 팀의 운영 역량을 차례로 묻는다.",
      mentions: ["후보 거르기", "피크", "운영 역량"],
    },
    {
      label: "AWS",
      title: "AWS에서는 EC2·컨테이너·Lambda를 견준다",
      subtitle: "8절 · AWS",
      diagram: {
        nodes: [REQ("사례 API"), UNIT("EC2·Lambda", "accent"), PEAK("초당 100건"), STORE("세션·파일"), SHAPE("짧은 요청"), CTL("ECS·EKS", "accent"), FILTER("조건 순서")],
        edges: [RUN, SAVE, WEIGH, PICK],
        zoom: ZOOM,
        highlight: ["unit", "ctl"],
      },
      takeaway: "짧고 들쭉날쭉하면 **Lambda**, 제어가 필요하면 **EC2**",
      narration: "긴 프로세스와 운영체제 제어에는 EC2, 컨테이너에는 ECS·EKS, 짧은 이벤트에는 Lambda가 후보다.",
      mentions: ["EC2", "ECS·EKS", "Lambda"],
    },
    {
      label: "Azure",
      title: "Azure 이름도 같은 조건표에 놓는다",
      subtitle: "9절 · Azure",
      diagram: {
        nodes: [REQ("사례 API"), UNIT("VM·Functions", "accent"), PEAK("초당 100건"), STORE("세션·파일"), SHAPE("짧은 요청"), CTL("AKS는 필요시", "accent"), FILTER("조건 순서")],
        edges: [RUN, SAVE, WEIGH, PICK],
        zoom: ZOOM,
        highlight: ["unit", "ctl"],
      },
      takeaway: "**AKS**는 Kubernetes API가 필요할 때만 고른다",
      narration: "Azure에서는 VM, App Service, Container Apps, Functions를 같은 축으로 보고, AKS는 Kubernetes API가 꼭 필요할 때 고른다.",
      mentions: ["VM", "Functions", "AKS"],
    },
    {
      label: "실측",
      title: "고른 뒤에는 피크를 재현해 다시 잰다",
      subtitle: "10절 · 남는 판단",
      diagram: {
        nodes: [REQ("대표 요청"), UNIT("상태는 밖에", "accent"), PEAK("재현한다"), STORE("세션·파일"), SHAPE("짧은 요청"), CTL("이전 조건"), FILTER("남은 후보"), MEASURE("지연·비용", "accent")],
        edges: [RUN, SAVE, WEIGH, PICK, CHECK],
        pulses: [ask("filter", "meas")],
        zoom: ZOOM,
        highlight: ["meas", "unit"],
      },
      takeaway: "**실제 측정**까지 마친 **실행 단위**를 다음 저장 선택에 넘긴다",
      narration: "대표 요청과 피크를 재현해 시작 지연, 오류율, 처리량, 전체 비용을 잰다. 실제 측정을 거친 실행 단위는 상태를 밖에 둔 채 저장 고르기로 넘어간다.",
      mentions: ["실제 측정", "실행 단위"],
      textOnly: ["저장 고르기"],
    },
  ],
};
