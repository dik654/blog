import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: ../KubernetesFleet.tsx(#k8s-gpu-fleet) 절 머리. 도착률 20건/초와 체류 3초는 설명용 가정이다. */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });

const req = (role: string) => N("req", "요청 하나", role, C[0], R[0], "accent");
const pod = (tone?: ShortNode["tone"]) => N("pod", "Pod 요청", "GPU 1장", C[1], R[0], tone);
const pending = (tone?: ShortNode["tone"]) => N("pend", "Pending", "빈 GPU 없음", C[1], R[1], tone);
const node = (tone?: ShortNode["tone"]) => N("node", "새 node", "machine 준비", C[0], R[1], tone);
const gpu = (tone?: ShortNode["tone"]) => N("gpu", "GPU 준비", "driver·plugin", C[0], R[2], tone);
const model = (tone?: ShortNode["tone"]) => N("model", "model 준비", "weight·warm-up", C[1], R[2], tone);
const ready = (tone?: ShortNode["tone"]) => N("ready", "Ready", "여기부터 용량", C[1], R[3], tone);
const inflight = N("fly", "안에 머묾", "평균 60건", C[0], R[3], "accent");

const E = [
  { from: "req", to: "pod" },
  { from: "pod", to: "pend" },
  { from: "pend", to: "node" },
  { from: "node", to: "gpu" },
  { from: "gpu", to: "model" },
  { from: "model", to: "ready" },
  { from: "ready", to: "fly" },
];

export const FLEET_FLOW_SHORT: ShortExplainerSpec = {
  id: "ops-fleet",
  tag: "GPU 용량",
  question: "용량은 언제 생기나?",
  scenes: [
    {
      label: "Pod",
      title: "Pod를 배치해도 token은 아직 안 나온다",
      subtitle: "빈 GPU가 없으면 Pending",
      diagram: { nodes: [req("token 대기"), pod("accent"), pending("accent")], edges: E.slice(0, 2), pulses: [{ ...E[1], kind: "request" }], highlight: ["pod", "pend"] },
      takeaway: "**Pod 요청**은 아직 용량이 아니다",
      narration: "수요가 늘어 Pod 요청을 내도 빈 GPU가 없으면 Pending에 머물고, 요청 하나는 계속 기다린다.",
      mentions: ["Pod 요청", "Pending", "요청 하나"],
    },
    {
      label: "node",
      title: "새 machine을 구해 붙인다",
      subtitle: "provisioning",
      diagram: { nodes: [req("token 대기"), pod(), pending(), node("accent")], edges: E.slice(0, 3), pulses: [{ ...E[2], kind: "request" }], highlight: ["node"] },
      takeaway: "**새 node**를 만드는 시간이 먼저 든다",
      narration: "남는 GPU가 없으면 새 node를 만드는데, machine이 붙는 데 시간이 걸린다.",
      mentions: ["새 node"],
    },
    {
      label: "GPU",
      title: "driver와 plugin이 갖춰져야 GPU를 쓴다",
      subtitle: "GPU Operator가 관리하는 층",
      diagram: { nodes: [req("token 대기"), pod(), pending(), node(), gpu("accent")], edges: E.slice(0, 4), pulses: [{ ...E[3], kind: "request" }], highlight: ["gpu"] },
      takeaway: "**GPU 준비**에는 driver와 device plugin이 든다",
      narration: "GPU 준비는 driver, container toolkit, device plugin, label이 모두 맞춰지는 일이다.",
      mentions: ["GPU 준비"],
    },
    {
      label: "model",
      title: "weight를 올리고 warm-up을 통과해야 한다",
      subtitle: "Ready가 용량의 시작",
      diagram: { nodes: [req("token 대기"), pod(), pending(), node(), gpu(), model("accent"), ready("accent")], edges: E.slice(0, 6), pulses: [{ ...E[5], kind: "request" }], highlight: ["model", "ready"] },
      takeaway: "**Ready**가 되어야 용량으로 센다",
      narration: "image와 weight를 받아 worker를 띄우는 model 준비가 끝나고 warm-up을 통과하면 Ready가 되어 요청 하나를 받는다.",
      mentions: ["model 준비", "Ready", "요청 하나"],
    },
    {
      label: "머묾",
      title: "안에 머무는 요청 수는 도착률과 시간의 곱이다",
      subtitle: "Little의 법칙 · 설명용 가정",
      diagram: { nodes: [req("평균 3초 머묾"), pod(), pending(), node(), gpu(), model(), ready(), inflight], edges: E, pulses: [{ ...E[6], kind: "request" }], highlight: ["fly"] },
      takeaway: "초당 20건 × 3초, **평균 60건**이 안에 머묾",
      narration: "요청 하나가 평균 3초 머물고 초당 20건이 들어오면 안에 머묾 값은 평균 60건이다. 이 평균은 긴 prompt가 만드는 tail까지 보장하지는 않는다.",
      mentions: ["안에 머묾", "평균 60건", "요청 하나"],
    },
  ],
};
