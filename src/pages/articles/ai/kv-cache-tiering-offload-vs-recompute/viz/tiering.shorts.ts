import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(쫓겨난 앞부분) → tiers(내려 둠) → break-even(가져오기 43 ms, 다시 계산 328 ms)
 *   → break-even(느린 망 1,074 ms) → compression(4배 줄이면 268 ms).
 * 숫자는 ../../kv-cache-tiering-offload-vs-recompute.tsx 머리 주석의 공유 숫자(모두 설명용 가정).
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

const REQ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "req", label: "새 요청", role, x: C[0], y: R[0], tone });
const GPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "gpu", label: "GPU", role, x: C[1], y: R[0], tone });
const CPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cpu", label: "CPU 메모리", role, x: C[1], y: R[1], tone });
const CALC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "calc", label: "다시 계산", role, x: C[0], y: R[1], tone });
const FAR = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "far", label: "다른 서버", role, x: C[1], y: R[2], tone });

export const KV_TIERING_SHORT: ShortExplainerSpec = {
  id: "kv-tier-recompute",
  tag: "KV 계층과 재계산",
  question: "GPU에서 쫓겨난 KV는 어디에 두고, 언제 다시 가져올까?",
  scenes: [
    {
      label: "쫓겨남",
      title: "GPU 자리가 차면 앞부분 KV가 밀려납니다",
      subtitle: "8,192 token 앞부분 = 1 GiB",
      diagram: {
        nodes: [REQ("같은 앞부분"), GPU("자리 없음", "warn")],
        edges: [{ from: "req", to: "gpu", label: "찾음" }],
        pulses: [{ from: "req", to: "gpu", kind: "request" }],
        marks: [
          { x: 144, y: 150, text: "8,192 token × 128 KiB", anchor: "middle" },
          { x: 144, y: 176, text: "= 1 GiB", anchor: "middle", tone: "accent" },
        ],
        highlight: ["gpu"],
      },
      takeaway: "버리면 같은 앞부분을 **처음부터 계산**합니다",
      narration: "GPU의 KV 자리가 가득 차면 오래 안 쓴 앞부분이 밀려나 버려지고, 같은 앞부분을 가진 새 요청은 GPU에서 처음부터 계산해야 합니다.",
      mentions: ["새 요청", "GPU"],
    },
    {
      label: "내려 둠",
      title: "버리지 않고 CPU 메모리에 내려 둡니다",
      subtitle: "자리는 크고 GPU보다 느린 계층",
      diagram: {
        nodes: [REQ("같은 앞부분", "muted"), GPU("자리 확보"), CPU("256 GiB", "store")],
        edges: [{ from: "gpu", to: "cpu", label: "내림" }],
        pulses: [{ from: "gpu", to: "cpu", kind: "payload" }],
        highlight: ["cpu"],
      },
      takeaway: "밀려난 KV를 **CPU 메모리**에 둡니다",
      narration: "밀려나는 KV를 지우는 대신 용량이 큰 CPU 메모리로 내려 둡니다. GPU 자리는 비고, 같은 앞부분이 다시 오면 쓸 수 있는 사본이 남습니다.",
      mentions: ["CPU 메모리", "GPU"],
    },
    {
      label: "가져오기",
      title: "같은 앞부분이 오면 복사해 올립니다",
      subtitle: "1 GiB ÷ 25 GB/s ≈ 43 ms",
      diagram: {
        nodes: [REQ("같은 앞부분"), GPU("43 ms에 받음", "accent"), CPU("사본 있음", "store")],
        edges: [{ from: "req", to: "gpu", dashed: true }, { from: "cpu", to: "gpu" }],
        pulses: [
          { from: "req", to: "cpu", kind: "request" },
          { from: "cpu", to: "gpu", kind: "payload", delay: 0.8 },
        ],
        highlight: ["gpu"],
      },
      takeaway: "복사해 올리면 **43 ms**입니다",
      narration: "같은 앞부분이 다시 오면 CPU 메모리의 사본을 복사해 GPU로 올립니다. 1 GiB를 25 GB/s로 옮기면 약 43 ms가 걸립니다.",
      mentions: ["CPU 메모리", "43 ms", "GPU"],
    },
    {
      label: "계산",
      title: "다시 계산하면 328 ms가 걸립니다",
      subtitle: "8,192 token ÷ 25,000 token/s",
      diagram: {
        nodes: [REQ("같은 앞부분"), GPU("계산을 받음"), CPU("사본 있음", "muted"), CALC("328 ms", "accent")],
        edges: [{ from: "req", to: "calc", dir: "none" }, { from: "calc", to: "gpu", dashed: true }, { from: "cpu", to: "gpu", dashed: true }],
        pulses: [{ from: "calc", to: "gpu", kind: "payload" }],
        highlight: ["calc"],
      },
      takeaway: "다시 계산은 **328 ms**, 올리는 쪽이 빠릅니다",
      narration: "같은 앞부분을 GPU에서 다시 계산하면 8,192 token을 초당 25,000 token으로 처리해 약 328 ms입니다. 이 경우에는 CPU 메모리에서 올리는 쪽이 7배 이상 빠릅니다.",
      mentions: ["다시 계산", "328 ms", "CPU 메모리"],
    },
    {
      label: "먼 곳",
      title: "느린 망 건너편이면 계산이 이깁니다",
      subtitle: "1 GiB ÷ 1 GB/s ≈ 1,074 ms",
      diagram: {
        nodes: [REQ("같은 앞부분", "muted"), GPU("기다림"), CPU("받아 둠", "muted"), CALC("328 ms", "accent"), FAR("사본 있음", "store")],
        edges: [{ from: "far", to: "cpu", label: "1,074 ms", labelSide: "flip" }, { from: "cpu", to: "gpu", dashed: true }, { from: "calc", to: "gpu", dashed: true }],
        pulses: [{ from: "far", to: "cpu", kind: "payload" }],
        highlight: ["far"],
      },
      takeaway: "망이 느리면 **1,074 ms**라 계산이 빠릅니다",
      narration: "사본이 다른 서버에 있고 실효 대역폭이 1 GB/s라면 1 GiB를 받는 데 약 1,074 ms가 듭니다. 이때는 328 ms 계산이 더 빠릅니다.",
      mentions: ["다른 서버", "1,074 ms", "328 ms"],
    },
    {
      label: "압축",
      title: "4배 줄여 보내면 판단이 뒤집힙니다",
      subtitle: "1,074 ms ÷ 4 ≈ 268 ms",
      diagram: {
        nodes: [REQ("같은 앞부분", "muted"), GPU("기다림"), CPU("받아 둠", "muted"), CALC("328 ms", "muted"), FAR("268 ms에 도착", "accent")],
        edges: [{ from: "far", to: "cpu" }, { from: "cpu", to: "gpu", dashed: true }, { from: "calc", to: "gpu", dashed: true }],
        pulses: [{ from: "far", to: "cpu", kind: "payload" }],
        highlight: ["far"],
      },
      takeaway: "4배 압축하면 **268 ms**로 계산을 앞섭니다",
      narration: "같은 망에서 다른 서버가 KV를 4배 압축해 보내면 전송은 약 268 ms로 줄어 328 ms 계산보다 빨라집니다. 압축을 푸는 시간은 이 계산에 넣지 않았습니다.",
      mentions: ["다른 서버", "268 ms", "328 ms"],
    },
  ],
};
