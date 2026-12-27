// 장면 1 overview, 2 case, 3 picture, 4 mechanism, 5 source, 6 comparison, 7 limits, 8 practice-decision
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/kubernetes-request-path-and-cka. 장 흐름(k8s-whole-path)의 "첫 실패 찾기" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 장 그림과 같은 Pod 하나(C0·R0)이고, 준비되지 않은 셋째 Pod가 절을 지나며 첫 실패 위치와 복구 기록까지 간다.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_k8s-whole-path_contract.md
 */
const ZOOM = { path: ["Kubernetes", "전체 경로", "첫 실패"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const POD = (role: string, tone: Tone = "accent") => N("req", "Pod 하나", role, C[0], R[0], tone);
const CAP = (role: string, tone: Tone = "base") => N("cap", "받는 양", role, C[0], R[1], tone);
const RED = (role: string, tone: Tone = "base") => N("red", "첫 빨간불", role, C[1], R[0], tone);
const SCH = (role: string, tone: Tone = "base") => N("sch", "PodScheduled", role, C[1], R[1], tone);
const DOC = (role: string, tone: Tone = "base") => N("doc", "공식 문서", role, C[1], R[2], tone);
const CKA = (role: string, tone: Tone = "base") => N("cka", "CKA 범위", role, C[0], R[2], tone);
const PRD = (role: string, tone: Tone = "base") => N("prd", "현장 운영", role, C[0], R[3], tone);
const REC = (role: string, tone: Tone = "base") => N("rec", "실험 기록", role, C[1], R[3], tone);

const E1: ShortEdge = { from: "req", to: "cap" };
const E2: ShortEdge = { from: "req", to: "red" };
const E3: ShortEdge = { from: "red", to: "sch" };
const E4: ShortEdge = { from: "sch", to: "doc" };
const E5: ShortEdge = { from: "doc", to: "cka" };
const E6: ShortEdge = { from: "cka", to: "prd", dashed: true };
const E7: ShortEdge = { from: "prd", to: "rec" };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-k8s-fail",
  tag: "첫 실패 찾기",
  question: "셋째 Pod는 어디서 멈췄나?",
  scenes: [
    {
      label: "증상",
      title: "셋 중 둘만 Ready라 요청이 밀린다",
      subtitle: "1절 · 증상(가정)",
      diagram: { nodes: [POD("셋째가 미준비", "warn"), CAP("70<90건", "warn")], edges: [E1], zoom: ZOOM, highlight: ["req"] },
      takeaway: "**Pod 하나**가 빠지자 **받는 양**이 입력에 못 미친다",
      narration: "(가정) 셋 중 Pod 하나가 준비되지 않아 받는 양은 70<90건이고 p95 지연은 900ms에서 2.1초가 됐다.",
      mentions: ["Pod 하나", "받는 양", "70<90건"],
    },
    {
      label: "용량",
      title: "계획 105건이 현실에서는 70건이다",
      subtitle: "2절 · 용량 셈",
      diagram: { nodes: [POD("초당 35건"), CAP("105→70건", "accent")], edges: [E1], zoom: ZOOM, highlight: ["cap"] },
      takeaway: "**받는 양**은 셋이면 105건, 둘이면 70건이다",
      narration: "Pod 하나가 초당 35건이면 받는 양은 105→70건으로 줄고 20건이 밀린다.",
      mentions: ["받는 양", "105→70건", "Pod 하나"],
    },
    {
      label: "첫 실패",
      title: "마지막 초록불 바로 다음을 조사한다",
      subtitle: "3절 · 첫 빨간불",
      diagram: { nodes: [POD("여섯 전환"), CAP("105→70건"), RED("다음 칸부터", "accent")], edges: [E1, E2], zoom: ZOOM, highlight: ["red"] },
      takeaway: "**첫 빨간불**은 통과한 전환 바로 다음에 있다",
      narration: "저장, 배치, 실행, 준비, 게시의 여섯 전환에서 첫 빨간불을 찾는다.",
      mentions: ["첫 빨간불", "여섯 전환"],
    },
    {
      label: "추적",
      title: "Pending은 node를 고르기 전에서 막혔다",
      subtitle: "4절 · Pending 추적",
      diagram: { nodes: [POD("Pending", "warn"), CAP("105→70건"), RED("2번 전환"), SCH("False·cpu 부족", "accent")], edges: [E1, E2, E3], pulses: [{ from: "red", to: "sch", kind: "request" }], zoom: ZOOM, highlight: ["sch"] },
      takeaway: "**PodScheduled**가 False면 cpu request부터 본다",
      narration: "예시 사건에서 PodScheduled는 False·cpu 부족이다. 고친 뒤 client 성공까지 따라간다.",
      mentions: ["PodScheduled", "False·cpu 부족"],
    },
    {
      label: "원문",
      title: "전환마다 담당을 공식 문서에서 확인한다",
      subtitle: "5절 · architecture",
      diagram: { nodes: [POD("Pending"), CAP("105→70건"), RED("2번 전환"), SCH("담당 scheduler"), DOC("담당 확인", "accent")], edges: [E1, E2, E3, E4], zoom: ZOOM, highlight: ["doc"] },
      takeaway: "**공식 문서**로 담당을 정하되 log 위치는 따로 확인한다",
      narration: "공식 문서는 API server, scheduler, kubelet의 책임을 나눈다. component와 workload의 건강은 따로 기록한다.",
      mentions: ["공식 문서"],
    },
    {
      label: "CKA",
      title: "같은 경로를 시험 범위의 실습으로 바꾼다",
      subtitle: "6절 · CKA v1.37",
      diagram: { nodes: [POD("고장과 복구"), CAP("105→70건"), RED("2번 전환"), SCH("담당 scheduler"), DOC("담당 확인"), CKA("v1.37·2시간", "accent")], edges: [E1, E2, E3, E4, E5], zoom: ZOOM, highlight: ["cka"] },
      takeaway: "**CKA 범위**의 30%는 Troubleshooting이다",
      narration: "CKA 범위는 v1.37·2시간 실기 기준이다. 같은 장애를 반복해 고치며 증거를 남긴다.",
      mentions: ["CKA 범위", "v1.37·2시간"],
    },
    {
      label: "한계",
      title: "시험 cluster는 현장 운영과 같지 않다",
      subtitle: "7절 · 경계",
      diagram: { nodes: [POD("lab 안"), CAP("105→70건"), RED("2번 전환"), SCH("담당 scheduler"), DOC("담당 확인"), CKA("v1.37·2시간"), PRD("승인·용량·보안", "accent")], edges: [E1, E2, E3, E4, E5, E6], zoom: ZOOM, highlight: ["prd"] },
      takeaway: "**현장 운영**의 승인과 용량은 시험이 증명하지 않는다",
      narration: "현장 운영에는 승인·용량·보안 경험이 더 필요하다. 변경 전 증거와 rollback을 따로 남긴다.",
      mentions: ["현장 운영", "승인·용량·보안"],
    },
    {
      label: "기록",
      title: "이 진단 순서는 실험으로 뒤집을 수 있다",
      subtitle: "8절 · 실험 기록",
      diagram: { nodes: [POD("다시 3 Ready?"), CAP("목표 105건"), RED("2번 전환"), SCH("담당 scheduler"), DOC("담당 확인"), CKA("v1.37·2시간"), PRD("승인·용량·보안"), REC("proposed", "accent")], edges: [E1, E2, E3, E4, E5, E6, E7], zoom: ZOOM, highlight: ["rec"] },
      takeaway: "**실험 기록**은 아직 proposed이고 실측 결과가 없다",
      narration: "실험 기록은 proposed 상태다. 원인 도달 시간, 잘못 바꾼 객체 수, 복구 확인 시간을 비교한다.",
      mentions: ["실험 기록", "proposed"],
    },
  ],
};
