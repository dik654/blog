import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 층(2권 2부 6장 서버 안의 길) 흐름. 부 층 6장 장면(C1·R1)의 확대다: zoom.origin이 그 상자 가운데(222, 99)이고 경로가 "2권 추론 › GPU 여러 장 › 서버 안"이다.
 * 장면 i ↔ 본문 절: 장면 2 = gpu/gpu-interconnects (장면 1 도입, 장면 3 정리, 둘 다 target null). 본문 절 글이 하나라 장면은 셋이다.
 * 숫자는 해당 글의 (가정) 사례와 raw 상한 계산 값이다.
 * 무대 틀: 데이터 전송은 위 층과 같은 자리(C0·R0)와 같은 분홍 원 점이다.
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장", "서버 안"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => N("req", "데이터 전송", role, C[0], R[0], tone);
const PATH = (role: string, tone: ShortNode["tone"]): ShortNode => N("path", "GPU 사이 길", role, C[1], R[0], tone);

export const INSIDE_SERVER_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-inside-server",
  tag: "6장 서버 안",
  question: "어느 선로를 지날까?",
  scenes: ([
    {
      label: "느린 쌍",
      title: "GPU 여덟 개 중 한 쌍이 다섯 배 느리다",
      subtitle: "장의 흐름: 길을 확인한다",
      diagram: {
        nodes: [REQ("GPU 8장에 걸침"), PATH("한 쌍만 100µs", "accent"), N("wait", "단계 완료", "100µs를 기다림", C[1], R[1], "warn")],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "wait" }],
        pulses: [{ from: "req", to: "path", kind: "request" }],
        zoom: ZOOM,
        highlight: ["wait"],
      },
      takeaway: "**단계 완료**는 가장 느린 쌍에 맞춰진다",
      narration: "(가정) 한 단계에서 동시에 끝나야 하는 데이터 전송 여덟 개 중 일곱은 20µs, 하나는 100µs다. 평균은 30µs인데 단계 완료는 100µs보다 빠를 수 없다. 그래서 GPU 사이 길을 쌍마다 본다.",
      mentions: ["데이터 전송", "단계 완료", "GPU 사이 길"],
    },
    {
      label: "두 길",
      title: "같은 1 GiB도 지나는 길에 따라 다르다",
      subtitle: "6.1절 · GPU Interconnects",
      diagram: {
        nodes: [REQ("버퍼 1 GiB"), PATH("쌍마다 확인", "accent"), N("pcie", "PCIe 길", "하한 17.0 ms", C[1], R[1], "store"), N("nv", "NVLink 길", "지원 쌍만", C[0], R[1])],
        edges: [{ from: "req", to: "path" }, { from: "path", to: "pcie" }, { from: "path", to: "nv" }],
        pulses: [{ from: "path", to: "pcie", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["path", "pcie", "nv"],
      },
      takeaway: "**PCIe 길**의 17.0 ms는 실측이 아닌 이상적 하한이다",
      narration: "버퍼 1 GiB를 옆 GPU로 보낸다고 하자. PCIe 길은 5.0 x16의 한 방향 raw 상한 63.0 GB/s로 나눠 17.0 ms가 하한이다. NVLink 길은 지원하는 쌍에만 있고 peer access가 켜져야 쓸 수 있다.",
      mentions: ["PCIe 길", "NVLink 길"],
    },
    {
      label: "확인",
      title: "이름이 보여도 실제 전송은 재 봐야 안다",
      subtitle: "장의 정리: 연결표에서 전송까지",
      diagram: {
        nodes: [REQ("실제 경로 위에서"), PATH("쌍마다 확인", "muted"), N("check", "연결표·허용", "topo와 P2P", C[1], R[1]), N("meas", "실제 전송", "지연·대역폭", C[1], R[2], "accent")],
        edges: [{ from: "path", to: "check" }, { from: "check", to: "meas" }, { from: "req", to: "path" }],
        pulses: [{ from: "check", to: "meas", kind: "request" }],
        zoom: ZOOM,
        highlight: ["check", "meas"],
      },
      takeaway: "**실제 전송**을 쌍마다 재야 길이 증명된다",
      narration: "데이터 전송 경로를 찾으려면 연결표·허용 여부를 먼저 적고, 그다음 실제 전송의 지연과 대역폭을 쌍마다 잰다. 연결표에 이름이 있다고 속도까지 보장되지는 않는다.",
      mentions: ["데이터 전송", "연결표·허용", "실제 전송"],
    },
  ] satisfies ShortScene[]).map(withBranches("inside-server")),
};
