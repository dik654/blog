import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/** 본문 대응: sleep(레벨 1·2와 프로세스 종료). 근거는 vLLM 문서 Sleep Mode, 16 GB는 설명용 가정이다. */
export const MODEL_SLEEP_LEVELS_SHORT: ShortExplainerSpec = {
  id: "model-sleep-levels",
  tag: "재우기 레벨",
  question: "재우면 무엇이 남나?",
  scenes: [
    {
      label: "재우기 전",
      title: "프로세스가 GPU에 가중치와 KV를 들고 있다",
      subtitle: "8B 모델 16 GB",
      diagram: {
        nodes: [row("proc", "서버 프로세스", "켜져 있음", 0), row("gpu", "GPU 메모리", "가중치 16 GB + KV 캐시", 1, "accent")],
        edges: [{ from: "proc", to: "gpu" }],
        highlight: ["gpu"],
      },
      takeaway: "**GPU 메모리**를 비워야 다른 모델이 들어온다",
      narration: "서버 프로세스가 GPU 메모리에 가중치와 KV 캐시를 올려 둔 상태에서 시작한다.",
      mentions: ["서버 프로세스", "GPU 메모리"],
    },
    {
      label: "레벨 1",
      title: "가중치는 CPU 메모리로, KV는 버린다",
      subtitle: "같은 모델을 다시 깨울 때",
      diagram: {
        nodes: [row("proc", "서버 프로세스", "켜져 있음", 0), row("gpu", "GPU 메모리", "비움 · KV 캐시는 버림", 1), row("cpu", "CPU 메모리", "가중치 16 GB 보관", 2, "store")],
        edges: [{ from: "proc", to: "gpu" }, { from: "gpu", to: "cpu" }],
        pulses: [{ from: "gpu", to: "cpu", kind: "payload" }],
        highlight: ["cpu"],
      },
      takeaway: "레벨 1은 가중치를 **CPU 메모리**에 둔다",
      narration: "레벨 1은 GPU 메모리의 가중치를 CPU 메모리로 옮기고 KV 캐시를 버린다. 서버 프로세스는 그대로 켜져 있다.",
      mentions: ["CPU 메모리", "GPU 메모리", "서버 프로세스"],
    },
    {
      label: "레벨 2",
      title: "가중치도 버리고 일부 상태만 남긴다",
      subtitle: "CPU 메모리가 빠듯할 때",
      diagram: {
        nodes: [row("proc", "서버 프로세스", "켜져 있음", 0), row("gpu", "GPU 메모리", "비움 · 가중치와 KV 버림", 1), row("cpu", "CPU 메모리", "일부 상태만 백업", 2, "accent")],
        edges: [{ from: "proc", to: "gpu" }, { from: "gpu", to: "cpu" }],
        highlight: ["cpu"],
      },
      takeaway: "레벨 2는 깨운 뒤 **가중치를 다시 올려야** 한다",
      narration: "레벨 2는 가중치와 KV 캐시를 모두 버리고 위치 인코딩 텐서 같은 일부 상태만 CPU 메모리에 백업한다. 깨운 뒤에는 가중치를 다시 올려야 한다.",
      mentions: ["CPU 메모리", "가중치"],
    },
    {
      label: "종료와 비교",
      title: "프로세스를 끄면 처음부터 띄워야 한다",
      subtitle: "남는 것이 없다",
      diagram: {
        nodes: [row("proc", "서버 프로세스", "종료 → 처음부터 띄움", 0, "warn"), row("gpu", "GPU 메모리", "비움", 1), row("cpu", "CPU 메모리", "남는 것 없음", 2, "muted")],
        edges: [],
        highlight: ["proc"],
      },
      takeaway: "**서버 프로세스**를 끄면 런타임 준비를 되풀이한다",
      narration: "모델을 아예 내리면 서버 프로세스가 사라져 GPU 메모리도 CPU 메모리도 비고, 다음 요청 때는 런타임 준비까지 다시 한다.",
      mentions: ["서버 프로세스", "GPU 메모리", "CPU 메모리"],
    },
  ],
};
