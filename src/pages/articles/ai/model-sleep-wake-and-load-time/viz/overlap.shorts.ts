import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: path(올리는 길은 네 구간이고 가장 느린 구간이 시간을 정한다). 숫자는 ../../model-sleep-wake-and-load-time.tsx 머리 주석의 공유 숫자:
 * 16 GB를 원격 1 GB/s 16초, NVMe 6 GB/s 2.67초, 고정 메모리→GPU 25 GB/s 0.64초. 순서대로 19.3초(디스크에서 시작하면 3.31초), 겹치면 16초(2.67초). 모두 설명용 가정이다.
 */
export const MODEL_LOAD_OVERLAP_SHORT: ShortExplainerSpec = {
  id: "model-load-overlap",
  tag: "모델 올리기 · 구간 겹침",
  question: "16 GB를 올리는 세 구간을 겹치면 시간이 왜 가장 느린 구간으로 모일까?",
  scenes: [
    {
      label: "세 구간",
      title: "구간마다 걸리는 시간이 다릅니다",
      subtitle: "16 GB 가중치",
      diagram: {
        nodes: [row("far", "원격 구간", "원격 → 로컬 디스크: 16초", 0), row("disk", "디스크 구간", "디스크 → 호스트 메모리: 2.67초", 1), row("gpu", "GPU 구간", "호스트 메모리 → GPU: 0.64초", 2)],
        edges: [{ from: "far", to: "disk" }, { from: "disk", to: "gpu" }],
        highlight: ["far"],
      },
      takeaway: "원격 구간이 **16초**로 가장 깁니다",
      narration: "가중치 16 GB는 원격 구간에 16초, 디스크 구간에 2.67초, GPU 구간에 0.64초씩 걸립니다.",
      mentions: ["원격 구간", "디스크 구간", "GPU 구간"],
    },
    {
      label: "순서대로",
      title: "앞 구간이 끝나야 다음을 시작하면 합이 됩니다",
      subtitle: "0~16초, 16~18.67초, 18.67~19.3초",
      diagram: {
        nodes: [row("far", "원격 구간", "0 ~ 16초", 0), row("disk", "디스크 구간", "16 ~ 18.67초", 1), row("gpu", "GPU 구간", "18.67 ~ 19.3초", 2), row("sum", "전체 시간", "16 + 2.67 + 0.64 = 19.3초", 3, "warn")],
        edges: [{ from: "far", to: "disk" }, { from: "disk", to: "gpu" }, { from: "gpu", to: "sum", dir: "none" }],
        highlight: ["sum"],
      },
      takeaway: "구간이 이어지면 **전체 시간**이 19.3초입니다",
      narration: "다 받은 뒤에 읽고 다 읽은 뒤에 올리면 원격 구간 16초 뒤에 디스크 구간과 GPU 구간이 붙어 전체 시간이 19.3초가 됩니다.",
      mentions: ["전체 시간", "원격 구간", "디스크 구간", "GPU 구간"],
    },
    {
      label: "겹침",
      title: "조각이 오는 대로 다음 구간으로 흘려보냅니다",
      subtitle: "세 구간이 같은 시간에 돌아갑니다",
      diagram: {
        nodes: [row("far", "원격 구간", "0 ~ 16초: 계속 받음", 0, "accent"), row("disk", "디스크 구간", "0 ~ 16초: 받은 만큼 읽음", 1, "accent"), row("gpu", "GPU 구간", "0 ~ 16초: 읽은 만큼 올림", 2, "accent"), row("sum", "전체 시간", "가장 느린 구간: 16초", 3, "accent")],
        edges: [{ from: "far", to: "disk" }, { from: "disk", to: "gpu" }, { from: "gpu", to: "sum", dir: "none" }],
        pulses: [{ from: "far", to: "disk", kind: "payload" }, { from: "disk", to: "gpu", kind: "payload", delay: 0.6 }],
        highlight: ["sum"],
      },
      takeaway: "겹치면 **가장 느린 구간**의 16초로 모입니다",
      narration: "가중치를 조각으로 나눠 오는 대로 다음 구간에 넘기면 원격 구간과 디스크 구간, GPU 구간이 함께 돌아 전체 시간은 가장 느린 원격 구간의 16초입니다.",
      mentions: ["전체 시간", "원격 구간", "디스크 구간", "GPU 구간"],
    },
    {
      label: "디스크에서",
      title: "서버 디스크에 미리 있으면 2.67초입니다",
      subtitle: "원격 구간을 건너뜁니다",
      diagram: {
        nodes: [row("far", "원격 구간", "건너뜀: 이미 디스크에 있음", 0, "muted"), row("disk", "디스크 구간", "0 ~ 2.67초: 가장 느림", 1, "accent"), row("gpu", "GPU 구간", "받는 대로 올림", 2), row("sum", "전체 시간", "겹치면 2.67초 · 순서대로 3.31초", 3, "accent")],
        edges: [{ from: "disk", to: "gpu" }, { from: "gpu", to: "sum", dir: "none" }],
        highlight: ["disk"],
      },
      takeaway: "**디스크 구간**이 느린 쪽이라 2.67초입니다",
      narration: "원격 구간을 건너뛰면 가장 느린 곳이 디스크 구간이라 전체 시간이 2.67초이고, 순서대로 하면 0.64초가 더해져 3.31초입니다.",
      mentions: ["디스크 구간", "원격 구간", "전체 시간"],
    },
    {
      label: "메모리에서",
      title: "호스트 메모리에 있으면 마지막 구간만 남습니다",
      subtitle: "16 GB ÷ 25 GB/s",
      diagram: {
        nodes: [row("far", "원격 구간", "건너뜀", 0, "muted"), row("disk", "디스크 구간", "건너뜀: 이미 메모리에 있음", 1, "muted"), row("gpu", "GPU 구간", "0 ~ 0.64초", 2, "accent"), row("sum", "전체 시간", "0.64초", 3, "accent")],
        edges: [{ from: "gpu", to: "sum", dir: "none" }],
        highlight: ["gpu"],
      },
      takeaway: "**GPU 구간**의 0.64초만 듭니다",
      narration: "가중치가 이미 호스트 메모리에 있으면 원격 구간과 디스크 구간이 사라지고, GPU 구간의 0.64초가 전체 시간입니다.",
      mentions: ["GPU 구간", "전체 시간"],
    },
  ],
};
