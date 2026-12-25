import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: names(5절 표준 MX와 NVFP4). 숫자는 ../../block-scaled-fp4-formats.tsx 머리 주석의 공유 숫자다.
 *   MXFP4: 원소 E2M1(4비트), 블록 32개, 블록 배율 E8M0(2의 거듭제곱만) → 4 + 8/32 = 4.25비트. 출처: OCP 사양, 마이크로스케일링 논문 표 1.
 *   NVFP4: 원소 E2M1, 블록 16개, 블록 배율 E4M3(소수 가능), 텐서 배율 FP32 하나 → 4 + 8/16 = 4.5비트. 출처: NVIDIA 소개 글.
 *   텐서 배율이 필요한 이유(E4M3의 크기 범위가 448 근처에서 끝난다)는 소개 글이 두 겹이라고만 적은 것을 읽어 낸 해석이다.
 */

export const FP4_FORMAT_PARTS_SHORT: ShortExplainerSpec = {
  id: "fp4-format-parts",
  tag: "4비트 · 두 형식의 구성",
  question: "표준 MX 4비트와 NVFP4는 같은 부품을 어떻게 다르게 조립했나?",
  scenes: [
    {
      label: "공통",
      title: "값 4비트에 블록 배율이 붙습니다",
      subtitle: "두 형식이 함께 쓰는 틀",
      diagram: {
        nodes: [
          { id: "val", label: "값", role: "E2M1 4비트", x: C[0], y: R[0], tone: "store" },
          { id: "scale", label: "배율", role: "블록마다 하나", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "val", to: "scale", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "블록 크기와 배율 형식이 갈림길", tone: "muted", anchor: "middle" }],
        highlight: ["val", "scale"],
      },
      takeaway: "값은 같고 **배율**의 정의가 갈립니다",
      narration: "두 형식 모두 값은 E2M1 4비트이고 블록마다 배율 하나가 붙습니다. 갈리는 곳은 블록 크기와 배율을 담는 형식입니다.",
      mentions: ["값", "배율"],
    },
    {
      label: "MXFP4",
      title: "표준은 블록 32개에 2의 거듭제곱 배율",
      subtitle: "여러 제조사의 공동 사양",
      diagram: {
        nodes: [
          { id: "val", label: "값", role: "E2M1 4비트", x: C[0], y: R[0], tone: "muted" },
          { id: "scale", label: "배율", role: "블록마다 하나", x: C[1], y: R[0], tone: "muted" },
          { id: "mx", label: "MXFP4", role: "블록 32 · E8M0", x: C[0], y: R[1], tone: "accent" },
        ],
        marks: [{ x: 144, y: R[2] + 24, text: "배율은 2의 거듭제곱만", tone: "warn", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "4 + 8/32 = 4.25비트", tone: "accent", anchor: "middle" }],
        highlight: ["mx"],
      },
      takeaway: "**MXFP4**는 값당 4.25비트입니다",
      narration: "MXFP4는 블록 32개, 곧 값 32개가 8비트 배율 하나를 나눠 쓰고, 배율은 2의 거듭제곱만 담는 E8M0입니다. 그래서 값당 4.25비트입니다.",
      mentions: ["MXFP4", "블록 32"],
    },
    {
      label: "NVFP4",
      title: "NVFP4는 블록을 절반으로, 배율은 소수까지",
      subtitle: "한 제조사의 형식",
      diagram: {
        nodes: [
          { id: "mx", label: "MXFP4", role: "블록 32 · E8M0", x: C[0], y: R[0], tone: "muted" },
          { id: "nv", label: "NVFP4", role: "블록 16 · E4M3", x: C[1], y: R[0], tone: "accent" },
        ],
        marks: [{ x: 144, y: R[1] + 24, text: "소수 배율도 가능", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "4 + 8/16 = 4.5비트", tone: "accent", anchor: "middle" }],
        highlight: ["nv"],
      },
      takeaway: "**NVFP4**는 값당 4.5비트입니다",
      narration: "NVFP4는 블록 16개가 E4M3 배율 하나를 나눠 쓰니 배율이 소수일 수 있고, 값당 4.5비트가 듭니다. 블록을 절반으로 줄인 값이 0.25비트입니다.",
      mentions: ["NVFP4", "블록 16"],
    },
    {
      label: "텐서 배율",
      title: "한 겹 더, 텐서 전체의 배율",
      subtitle: "NVFP4에만 있습니다",
      diagram: {
        nodes: [
          { id: "nv", label: "NVFP4", role: "블록 16 · E4M3", x: C[0], y: R[0], tone: "muted" },
          { id: "tensor", label: "텐서 배율", role: "FP32 하나", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "tensor", to: "nv" }],
        marks: [{ x: 144, y: R[1] + 24, text: "E4M3는 담는 크기 범위가 좁음", tone: "warn", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "4096² 행렬이면 값 1,677만 대 배율 1", tone: "muted", anchor: "middle" }],
        highlight: ["tensor"],
      },
      takeaway: "**텐서 배율**이 좁은 범위를 메웁니다",
      narration: "NVFP4의 E4M3 배율은 담을 수 있는 크기 범위가 좁아서 텐서마다 FP32 배율을 하나 더 둡니다. 값이 천만 개가 넘는 행렬에서는 이 비용이 비트 수에 잡히지 않습니다.",
      mentions: ["텐서 배율", "NVFP4"],
    },
  ],
};
