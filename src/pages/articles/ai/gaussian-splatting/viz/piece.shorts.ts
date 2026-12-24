import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: #piece — 가우시안 조각 하나의 값 59개와 300만 개의 크기.
 * 숫자: 위치 3 + 크기 3 + 회전 4 + 불투명도 1 + 색 계수 48 = 59, 59 × 4바이트 = 236바이트, 236 × 3,000,000 = 708,000,000 ≈ 700MB(원 논문 보고 734MB와 같은 자릿수).
 * 색 계수 비중 48/59 = 81%. 합계 상자는 숫자가 쌓이는 중간 값 3, 10, 11, 59를 차례로 보인다.
 */
const POS: ShortNode = { id: "pos", label: "위치", role: "중심 3개", x: C[0], y: R[0], tone: "accent" };
const SHAPE: ShortNode = { id: "shape", label: "크기·회전", role: "3개 + 4개", x: C[1], y: R[0], tone: "accent" };
const OPA: ShortNode = { id: "opa", label: "불투명도", role: "1개", x: C[0], y: R[1], tone: "accent" };
const COLOR = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "color", label: "색 계수", role: "48개(81%)", x: C[1], y: R[1], tone });
const TOTAL = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "total", label: "한 조각", role, x: C[1], y: R[2], tone });
const ALL: ShortNode = { id: "all", label: "300만 조각", role: "약 700MB", x: C[1], y: R[3], tone: "warn" };

export const GAUSSIAN_PIECE_SHORT: ShortExplainerSpec = {
  id: "gaussian-piece",
  tag: "가우시안 스플래팅",
  question: "조각 하나에는 숫자가 몇 개 들어 있을까?",
  scenes: [
    {
      label: "위치",
      title: "조각의 중심은 숫자 3개입니다",
      subtitle: "x, y, z",
      diagram: { nodes: [POS, TOTAL("합계 3개", "muted")], highlight: ["pos"] },
      takeaway: "**위치** 3개가 타원체의 중심을 정합니다",
      narration: "가우시안 조각 하나는 반투명 타원체이고, 먼저 공간 어디에 있는지 중심 좌표 숫자 3개로 적습니다.",
      mentions: ["위치"],
    },
    {
      label: "모양",
      title: "모양은 크기 3개와 회전 4개로 적습니다",
      subtitle: "공, 원반, 막대를 한 식으로",
      diagram: { nodes: [POS, SHAPE, TOTAL("합계 10개", "muted")], highlight: ["shape"] },
      takeaway: "**크기·회전** 7개로 어느 방향으로 얼마나 퍼질지 정합니다",
      narration: "세 축의 퍼짐 3개와 방향을 적는 회전 4개를 따로 두면 공 모양에서 얇은 원반까지 하나의 식으로 적을 수 있습니다.",
      mentions: ["크기·회전"],
    },
    {
      label: "농도",
      title: "불투명도는 숫자 1개입니다",
      subtitle: "가운데에서 빛을 막는 정도",
      diagram: { nodes: [POS, SHAPE, OPA, TOTAL("합계 11개", "muted")], highlight: ["opa"] },
      takeaway: "**불투명도** 하나가 가운데의 진하기를 정합니다",
      narration: "불투명도 숫자 하나가 타원체 가운데에서 빛을 얼마나 막는지를 정하고, 가장자리로 갈수록 옅어지는 모양은 가우시안 식이 만듭니다.",
      mentions: ["불투명도"],
    },
    {
      label: "색",
      title: "색은 방향마다 달라서 계수 48개입니다",
      subtitle: "16개 × 빨강·초록·파랑",
      diagram: { nodes: [POS, SHAPE, OPA, COLOR(), TOTAL("합계 59개")], edges: [{ from: "color", to: "total", label: "더하면" }], highlight: ["color"] },
      takeaway: "**색 계수**가 조각 숫자의 81%를 차지합니다",
      narration: "보는 방향에 따라 달라지는 색을 구면 조화 계수 16개씩 세 채널로 적어 48개이고, 이것이 조각 하나 59개 숫자의 대부분입니다.",
      mentions: ["색 계수"],
    },
    {
      label: "합계",
      title: "한 조각 236바이트, 300만 조각이면 약 700MB",
      subtitle: "파일이 큰 이유",
      diagram: {
        nodes: [POS, SHAPE, OPA, COLOR("muted"), TOTAL("59개 · 236B"), ALL],
        edges: [{ from: "total", to: "all", label: "×300만" }],
        pulses: [{ from: "total", to: "all", kind: "payload" }],
        highlight: ["total", "all"],
      },
      takeaway: "**300만 조각**이면 파일이 약 700MB입니다",
      narration: "59개 숫자를 4바이트씩 쓰면 한 조각 236바이트이고 300만 조각이면 약 700MB라서, 화질이 좋은 만큼 저장 크기가 NeRF보다 크게 늘어납니다.",
      mentions: ["300만 조각"],
    },
  ],
};
