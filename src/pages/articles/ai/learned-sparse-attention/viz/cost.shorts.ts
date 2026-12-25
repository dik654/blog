import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: cost(층 하나가 토큰 하나를 만들 때 읽는 바이트의 설명용 모델).
 * 가정: 맥락 1,048,576칸, 본 어텐션 칸당 576바이트(잠재 512 + 위치 64, 8비트), 인덱서 키 칸당 128바이트, k = 2,048.
 *   전부 576 MiB / 고르기 128 + 1.125 = 129.1 MiB(4.46배) / 공유 1/4 32 + 1.125 = 33.1 MiB(17.4배) / 압축 4 후보 262,144 → 32 + 1.125 = 33.1 MiB(17.4배).
 * 실측이 아니라 읽는 바이트만 센 모델이다.
 */

const CASE = (id: string, label: string, role: string, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[0], y, tone });
const VAL = (id: string, label: string, role: string, y: number, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id, label, role, x: C[1], y, tone });

export const LEARNED_SPARSE_COST_SHORT: ShortExplainerSpec = {
  id: "learned-sparse-cost",
  tag: "긴 문맥 · 읽는 양 계산",
  question: "상위 2,048칸만 읽으면 층 하나가 읽는 양은 정말 0.2%일까?",
  scenes: [
    {
      label: "전부",
      title: "전부 읽으면 576 MiB입니다",
      subtitle: "1,048,576칸 × 576바이트(가정)",
      diagram: {
        nodes: [CASE("full", "전부 읽기", "1,048,576칸", R[0], "store"), VAL("v0", "576 MiB", "층 하나, 토큰 하나", R[0], "store")],
        edges: [{ from: "full", to: "v0", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "칸 수 × 칸당 576바이트", tone: "muted", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "1,048,576 × 576 = 576 MiB", tone: "accent", anchor: "middle" }],
        highlight: ["full"],
      },
      takeaway: "전부 읽기는 토큰 하나, 층 하나에 **576 MiB**입니다",
      narration: "과거가 1,048,576칸이고 칸마다 576바이트라고 가정하면 전부 읽기는 층 하나가 토큰 하나를 만들 때 576 MiB를 읽습니다.",
      mentions: ["전부 읽기", "576 MiB"],
    },
    {
      label: "고르기",
      title: "고르면 129 MiB가 남습니다",
      subtitle: "인덱서가 128 MiB를 먼저 읽습니다",
      diagram: {
        nodes: [CASE("full", "전부 읽기", "576 MiB", R[0], "muted"), CASE("pick", "고르기", "인덱서+상위 k", R[1]), VAL("v1", "129.1 MiB", "4.46배 감소", R[1])],
        edges: [{ from: "pick", to: "v1", dir: "none" }],
        marks: [{ x: 144, y: R[2] + 24, text: "128 + 1.125 = 129.1", tone: "accent", anchor: "middle" }],
        highlight: ["pick", "v1"],
      },
      takeaway: "고르기는 0.2%가 아니라 **4.46배**만 줄입니다",
      narration: "상위 2,048칸의 본 읽기는 1.125 MiB뿐이지만 인덱서가 칸마다 128바이트 키를 전부 훑어 128 MiB를 읽습니다. 합이 129.1 MiB입니다.",
      mentions: ["고르기", "129.1 MiB"],
    },
    {
      label: "공유",
      title: "인덱서를 4층에 1번만 돌리면",
      subtitle: "층 평균 32 MiB + 1.125 MiB",
      diagram: {
        nodes: [CASE("full", "전부 읽기", "576 MiB", R[0], "muted"), CASE("pick", "고르기", "129.1 MiB", R[1], "muted"), CASE("share", "공유", "4층에 1번", R[2]), VAL("v2", "33.1 MiB", "17.4배 감소", R[2])],
        edges: [{ from: "share", to: "v2", dir: "none" }],
        marks: [{ x: 144, y: R[3] + 24, text: "32 + 1.125 = 33.1", tone: "accent", anchor: "middle" }],
        highlight: ["share", "v2"],
      },
      takeaway: "인덱서가 병목이라 공유는 **17.4배**까지 줄입니다",
      narration: "4층 가운데 1층에서만 인덱서를 돌리면 층 평균 인덱서 읽기가 128 MiB에서 32 MiB로 줄고 공유 합계는 33.1 MiB가 됩니다.",
      mentions: ["공유", "33.1 MiB"],
    },
    {
      label: "압축",
      title: "4칸을 1개로 묶어도 같은 값입니다",
      subtitle: "후보 262,144개 × 128바이트",
      diagram: {
        nodes: [CASE("full", "전부 읽기", "576 MiB", R[0], "muted"), CASE("pick", "고르기", "129.1 MiB", R[1], "muted"), CASE("share", "공유", "33.1 MiB", R[2], "muted"), CASE("comp", "압축", "후보 1/4", R[3]), VAL("v3", "33.1 MiB", "17.4배 감소", R[3])],
        edges: [{ from: "comp", to: "v3", dir: "none" }],
        highlight: ["comp", "v3"],
      },
      takeaway: "후보를 줄이는 **압축**도 공유와 같은 **17.4배**를 만듭니다",
      narration: "압축 비율 4로 후보가 262,144개가 되면 인덱서 읽기가 32 MiB로 줄어 공유와 같은 17.4배입니다. 둘을 함께 쓰면 인덱서 항이 곱으로 줄어듭니다.",
      mentions: ["압축", "공유", "17.4배"],
    },
    {
      label: "저장",
      title: "읽는 양은 줄어도 저장은 그대로입니다",
      subtitle: "고르지 않은 칸도 메모리에 남습니다",
      diagram: {
        nodes: [
          { id: "read", label: "읽는 양", role: "크게 줄어듦", x: C[0], y: R[0], tone: "accent" },
          { id: "keep", label: "저장 공간", role: "그대로 576 MiB", x: C[1], y: R[0], tone: "warn" },
        ],
        edges: [{ from: "read", to: "keep", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "다음 토큰이 고를 칸을 모름", tone: "warn", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "고르지 않은 칸도 못 지움", tone: "warn", anchor: "middle" }],
        highlight: ["keep"],
      },
      takeaway: "**읽는 양**은 줄어도 저장 공간은 줄지 않습니다",
      narration: "다음 토큰이 어느 칸을 고를지 모르니 고르지 않은 칸도 지울 수 없습니다. 저장 공간을 줄이려면 KV 자체를 작게 만드는 다른 방법이 따로 필요합니다.",
      mentions: ["읽는 양", "저장 공간"],
    },
  ],
};
