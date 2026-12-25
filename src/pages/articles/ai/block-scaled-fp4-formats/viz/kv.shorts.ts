import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: kv(토큰·층당 KV 576바이트가 352바이트가 되는 계산).
 * 숫자: vLLM 문서의 잠재 512값 NVFP4 + 위치 64값 FP8 = 352바이트(FP8 576바이트 대비). 512 × 4.5 ÷ 8 = 288, + 64 = 352.
 */

export const FP4_KV_SHORT: ShortExplainerSpec = {
  id: "fp4-kv-byte-cut",
  tag: "4비트 부동소수 · KV 저장",
  question: "KV 한 칸을 4비트로 낮추면 몇 바이트가 될까?",
  scenes: [
    {
      label: "576",
      title: "8비트로 저장하면 칸당 576바이트입니다",
      subtitle: "잠재 512값 + 위치 64값",
      diagram: {
        nodes: [
          { id: "lat", label: "잠재 512", role: "512바이트", x: C[0], y: R[0], tone: "store" },
          { id: "rope", label: "위치 64", role: "64바이트", x: C[1], y: R[0], tone: "store" },
        ],
        edges: [{ from: "lat", to: "rope", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "512 + 64 = 576바이트", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "토큰·층 하나, 8비트 저장", tone: "muted", anchor: "middle" }],
        highlight: ["lat"],
      },
      takeaway: "8비트면 칸당 **576바이트**입니다",
      narration: "잠재 압축 어텐션은 칸마다 잠재 512값과 위치 64값을 저장합니다. 값 하나가 8비트면 512 + 64로 칸당 576바이트입니다.",
      mentions: ["잠재 512", "위치 64"],
    },
    {
      label: "잠재 4.5",
      title: "잠재 512값만 4.5비트로 내립니다",
      subtitle: "4비트 + 16개마다 배율 1바이트",
      diagram: {
        nodes: [
          { id: "lat", label: "잠재 512", role: "4.5비트로", x: C[0], y: R[0], tone: "accent" },
          { id: "rope", label: "위치 64", role: "64바이트", x: C[1], y: R[0], tone: "muted" },
        ],
        edges: [{ from: "lat", to: "rope", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "값 256바이트 + 배율 32바이트", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "512 × 4.5 ÷ 8 = 288바이트", tone: "accent", anchor: "middle" }],
        highlight: ["lat"],
      },
      takeaway: "잠재 512값은 **288바이트**가 됩니다",
      narration: "값 512개를 4비트로 담으면 256바이트이고, 16개마다 배율 1바이트가 붙으니 32개의 배율이 32바이트입니다. 합쳐 288바이트입니다.",
      mentions: ["잠재 512", "288바이트"],
    },
    {
      label: "위치 8비트",
      title: "위치 64값은 8비트로 남깁니다",
      subtitle: "회전에 쓰는 값이라 작게 둡니다",
      diagram: {
        nodes: [
          { id: "lat", label: "잠재 512", role: "288바이트", x: C[0], y: R[0], tone: "muted" },
          { id: "rope", label: "위치 64", role: "8비트 그대로", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "lat", to: "rope", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "위치 64값은 64바이트", tone: "accent", anchor: "middle" }],
        highlight: ["rope"],
      },
      takeaway: "위치 64값은 **64바이트** 그대로입니다",
      narration: "vLLM 문서는 위치 64값을 8비트 그대로 둔다고 적습니다. 이 64바이트가 전체에서 차지하는 몫은 18%쯤이라 4비트로 내려도 얻는 것이 작습니다.",
      mentions: ["위치 64", "64바이트"],
    },
    {
      label: "352",
      title: "합쳐서 352바이트, 39% 줄었습니다",
      subtitle: "576 → 352",
      diagram: {
        nodes: [
          { id: "lat", label: "잠재 512", role: "288바이트", x: C[0], y: R[0], tone: "base" },
          { id: "rope", label: "위치 64", role: "64바이트", x: C[1], y: R[0], tone: "base" },
          { id: "sum", label: "합계", role: "352바이트", x: C[0], y: R[1], tone: "accent" },
          { id: "cut", label: "39% 감소", role: "576 대비", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "lat", to: "sum", dir: "none" }, { from: "sum", to: "cut", dir: "none" }],
        marks: [{ x: 144, y: R[2] + 24, text: "61층 × 100만 토큰: 35.1 → 21.5 GB", tone: "accent", anchor: "middle" }],
        highlight: ["sum", "cut"],
      },
      takeaway: "576이 **352바이트**로, 절반이 아니라 39% 줄어듭니다",
      narration: "288 + 64로 합계가 352바이트이고 576과 견주면 39% 적습니다. 61층에 100만 토큰이면 약 35.1GB가 21.5GB가 됩니다.",
      mentions: ["합계", "352바이트"],
    },
  ],
};
