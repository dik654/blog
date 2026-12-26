// 장면 1 overview, 장면 2 litellm-gateway, 장면 3 k8s-gpu-fleet, 장면 4 serving-deployment, 장면 5 observability-aiops
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/llm-serving-ops(2권 4부 44.1). 장 층(chapter:operate-serving)의 "운영 계약" 칸(C1·R0)을 확대한 그림이다.
 * 무대 틀: 주인공 "요청 하나"(분홍 원)는 C0·R0에 있고, 첫 장면은 장 층 칸 이름 "운영 계약"에서 출발한다.
 * 장면마다 그 절의 상자가 하나나 둘씩 붙어, 요청 하나를 지키는 경로가 gateway → 복제본 → 배포 → 관측으로 자란다.
 * 숫자는 모두 글의 값(설명용 가정)이다.
 */
const ZOOM = { path: ["2권 추론", "운영", "서빙 운영", "운영 계약"], origin: { x: 222, y: 25 } } as const;

const req = (role: string): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone: "accent" });
const box = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const contract = (tone?: ShortNode["tone"]) => box("a", "운영 계약", "요청 종류별", C[1], R[0], tone);
const values = (tone?: ShortNode["tone"]) => box("v", "지킬 값", "TTFT·TPOT", C[1], R[1], tone);
const gateway = (tone?: ShortNode["tone"]) => box("b", "gateway", "호출 평균 1.4회", C[0], R[1], tone);
const ready = (tone?: ShortNode["tone"]) => box("d", "Ready 복제본", "동시에 60건", C[0], R[2], tone);
const prepare = (tone?: ShortNode["tone"]) => box("e", "GPU 준비", "10분 걸림", C[1], R[2], tone);
const probe = (tone?: ShortNode["tone"]) => box("f", "probe 전환", "Ready만 받음", C[1], R[3], tone);
const watch = (tone?: ShortNode["tone"]) => box("g", "관측·검증", "소진 10배", C[0], R[3], tone);

const E = {
  contract: { from: "req", to: "a" },
  values: { from: "a", to: "v" },
  gateway: { from: "v", to: "b" },
  ready: { from: "b", to: "d" },
  prepare: { from: "e", to: "d", dashed: true },
  probe: { from: "e", to: "f" },
  watch: { from: "f", to: "g" },
};

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-serving-ops",
  tag: "44.1 운영 계약",
  question: "요청 하나를 어떻게 지키나?",
  scenes: [
    {
      label: "계약",
      title: "지킬 값을 요청 종류마다 먼저 정한다",
      subtitle: "1절 · 빠른 엔진과 서비스의 차이",
      diagram: { nodes: [req("첫 글자 대기"), contract("accent"), values("accent")], edges: [E.contract, E.values], pulses: [{ ...E.values, kind: "request" }], zoom: ZOOM, highlight: ["a", "v"] },
      takeaway: "**운영 계약**은 **TTFT·TPOT**, 완료율, 비용을 함께 정한다",
      narration: "요청 하나를 지키는 일은 운영 계약에서 시작한다. 지킬 값에는 첫 글자까지의 시간과 글자 사이 간격을 뜻하는 TTFT·TPOT에 완료율, 비용, 허용할 조건을 workload마다 함께 적는다.",
      mentions: ["요청 하나", "운영 계약", "지킬 값", "TTFT·TPOT"],
    },
    {
      label: "문지기",
      title: "조건에 맞는 backend만 후보가 된다",
      subtitle: "2절 · gateway의 정책과 재시도",
      diagram: { nodes: [req("조건 확인"), contract(), values(), gateway("accent")], edges: [E.contract, E.values, E.gateway], pulses: [{ ...E.gateway, kind: "request" }], zoom: ZOOM, highlight: ["b"] },
      takeaway: "**gateway**의 호출이 평균 1.4회면 40% 더 나간다",
      narration: "요청 하나가 gateway를 지나면 조건에 안 맞는 후보는 빠진다. backend를 부르는 호출이 평균 1.4회면 들어온 것보다 40% 많이 나가므로, 재시도는 남은 시간 안에서만 한다.",
      mentions: ["요청 하나", "gateway"],
    },
    {
      label: "용량",
      title: "Ready가 된 복제본만 용량으로 센다",
      subtitle: "3절 · GPU 준비와 대기열",
      diagram: { nodes: [req("평균 3초 머묾"), contract(), values(), gateway(), ready("accent"), prepare("accent")], edges: [E.contract, E.values, E.gateway, E.ready, E.prepare], pulses: [{ ...E.ready, kind: "request" }], zoom: ZOOM, highlight: ["d", "e"] },
      takeaway: "초당 20건이 3초씩 머물면 **동시에 60건**이다",
      narration: "요청 하나가 평균 3초 머물고 초당 20건이 들어오면 동시에 60건이 안에 있다. 이들을 받는 것은 Ready 복제본뿐이고, GPU 준비부터 10분이 걸린다면 1분짜리 급증은 따라잡지 못한다.",
      mentions: ["요청 하나", "동시에 60건", "Ready 복제본", "GPU 준비"],
    },
    {
      label: "배포",
      title: "준비가 끝난 Pod에만 트래픽을 넘긴다",
      subtitle: "4절 · probe, canary, drain",
      diagram: { nodes: [req("Ready 쪽으로"), contract(), values(), gateway(), ready(), prepare(), probe("accent")], edges: [E.contract, E.values, E.gateway, E.ready, E.prepare, E.probe], pulses: [{ ...E.probe, kind: "request" }], zoom: ZOOM, highlight: ["f"] },
      takeaway: "**probe 전환**이 새 Pod와 내릴 Pod를 가른다",
      narration: "probe 전환에서는 초기화가 끝나고 readiness가 켜진 Pod만 요청 하나를 받는다. 새 version은 canary로 견주고, 내릴 때는 drain으로 나가던 stream을 마저 보낸다.",
      mentions: ["probe 전환", "요청 하나"],
    },
    {
      label: "관측",
      title: "실패가 쌓이는 속도를 보고 바꾼 뒤 다시 잰다",
      subtitle: "5절 · SLI, burn rate, 검증",
      diagram: { nodes: [req("기록으로 남음"), contract(), values(), gateway(), ready(), prepare(), probe(), watch("accent")], edges: [E.contract, E.values, E.gateway, E.ready, E.prepare, E.probe, E.watch], pulses: [{ ...E.watch, kind: "request" }], zoom: ZOOM, highlight: ["g"] },
      takeaway: "99.9% SLO에서 실패 1%면 **소진 10배**다",
      narration: "요청 하나의 기록은 관측·검증에 모인다. 99.9% SLO에서 실패율이 1%면 budget 소진 10배이고, 무엇을 바꿨다면 같은 SLI를 control과 견줘 다시 확인한다.",
      mentions: ["요청 하나", "관측·검증", "소진 10배"],
    },
  ],
};
