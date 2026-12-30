import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: cost(층 하나가 토큰 하나를 만들 때 읽는 바이트의 설명용 모델).
 * 가정: 맥락 1,048,576칸, 본 어텐션 칸당 576바이트(잠재 512 + 위치 64, 8비트), 인덱서 키 칸당 128바이트, k = 2,048.
 *   전부 576 MiB / 고르기 128 + 1.125 ≈ 129.1 MiB(4.46배) / 공유 1/4 32 + 1.125 ≈ 33.1 MiB(17.4배) / 압축 4 후보 262,144 → 32 + 1.125 ≈ 33.1 MiB(17.4배).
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
      title: "전부 읽으면 576 MiB다",
      subtitle: "1,048,576칸 × 576바이트(가정)",
      diagram: {
        nodes: [CASE("full", "전부 읽기", "1,048,576칸", R[0], "store"), VAL("v0", "576 MiB", "층 하나, 토큰 하나", R[0], "store")],
        edges: [{ from: "full", to: "v0", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "칸 수 × 칸당 576바이트", tone: "muted", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "1,048,576 × 576 = 576 MiB", tone: "accent", anchor: "middle" }],
        highlight: ["full"],
      },
      takeaway: "전부 읽기는 토큰 하나, 층 하나에 **576 MiB**다",
      narration: "과거가 1,048,576칸이고 칸마다 576바이트라고 가정하면, 전부 읽기는 층 하나가 토큰 하나를 만들 때 576 MiB를 읽는다.",
      mentions: ["전부 읽기", "576 MiB"],
    },
    {
      label: "고르기",
      title: "인덱서까지 합치면 약 129.1 MiB다",
      subtitle: "인덱서가 128 MiB를 먼저 읽는다",
      diagram: {
        nodes: [CASE("full", "전부 읽기", "576 MiB", R[0], "muted"), CASE("pick", "고르기", "인덱서+상위 k", R[1]), VAL("v1", "129.1 MiB", "4.46배 감소", R[1])],
        edges: [{ from: "pick", to: "v1", dir: "none" }],
        marks: [{ x: 144, y: R[2] + 24, text: "128 + 1.125 ≈ 129.1", tone: "accent", anchor: "middle" }],
        highlight: ["pick", "v1"],
      },
      takeaway: "전부 읽을 때는 고르기보다 약 **4.46배**를 읽는다",
      narration: "상위 2,048칸을 읽는 데 1.125 MiB가 든다. 고르기 단계에서 인덱서가 칸마다 128바이트씩 모든 키를 읽는 데 128 MiB가 더 든다. 합은 129.125 MiB로 약 129.1 MiB다.",
      mentions: ["고르기", "129.1 MiB"],
    },
    {
      label: "공유",
      title: "인덱서를 4층에 1번만 돌리면",
      subtitle: "층 평균 32 MiB + 1.125 MiB",
      diagram: {
        nodes: [CASE("full", "전부 읽기", "576 MiB", R[0], "muted"), CASE("pick", "고르기", "129.1 MiB", R[1], "muted"), CASE("share", "공유", "4층에 1번", R[2]), VAL("v2", "33.1 MiB", "17.4배 감소", R[2])],
        edges: [{ from: "share", to: "v2", dir: "none" }],
        marks: [{ x: 144, y: R[3] + 24, text: "32 + 1.125 ≈ 33.1", tone: "accent", anchor: "middle" }],
        highlight: ["share", "v2"],
      },
      takeaway: "인덱서가 병목이라 공유는 **17.4배**까지 줄인다",
      narration: "4층 가운데 1층에서만 인덱서를 돌리면 층 평균 인덱서 읽기가 128 MiB에서 32 MiB로 줄고 공유 합계는 33.1 MiB가 된다.",
      mentions: ["공유", "33.1 MiB"],
    },
    {
      label: "압축",
      title: "공유 없이 네 칸씩 묶어도 같은 값이다",
      subtitle: "후보 262,144개 × 128바이트",
      diagram: {
        nodes: [CASE("full", "전부 읽기", "576 MiB", R[0], "muted"), CASE("pick", "고르기", "129.1 MiB", R[1], "muted"), CASE("share", "공유", "33.1 MiB", R[2], "muted"), CASE("comp", "압축", "후보 1/4", R[3]), VAL("v3", "33.1 MiB", "17.4배 감소", R[3])],
        edges: [{ from: "comp", to: "v3", dir: "none" }],
        highlight: ["comp", "v3"],
      },
      takeaway: "후보를 줄이는 **압축**도 공유와 같은 **17.4배**를 만든다",
      narration: "압축만 해도 후보가 262,144개가 되어 인덱서는 32 MiB를 읽는다. 전부 읽을 때의 양은 압축만 하거나 공유만 할 때의 약 17.4배다. 둘을 함께 쓰면 인덱서는 층당 평균 8 MiB를 읽고, 고른 칸까지 합하면 9.125 MiB다.",
      mentions: ["압축", "공유", "17.4배"],
    },
    {
      label: "저장",
      title: "칸을 고르기만 하면 저장 공간은 줄지 않는다",
      subtitle: "고르지 않은 칸도 메모리에 남는다",
      diagram: {
        nodes: [
          { id: "read", label: "읽는 양", role: "크게 줄어듦", x: C[0], y: R[0], tone: "accent" },
          { id: "keep", label: "저장 공간", role: "그대로 576 MiB", x: C[1], y: R[0], tone: "warn" },
        ],
        edges: [{ from: "read", to: "keep", dir: "none" }],
        marks: [{ x: 144, y: R[1] + 24, text: "다음 토큰이 고를 칸을 모름", tone: "warn", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "고르지 않은 칸도 못 지움", tone: "warn", anchor: "middle" }],
        highlight: ["keep"],
      },
      takeaway: "칸을 고르면 **읽는 양**이 줄어도 원래 기록을 담을 공간이 필요하다",
      narration: "이번에는 원래 칸에서 일부만 골라 읽는다. 다음 토큰이 어느 칸을 고를지 모르니 이번에 읽지 않은 칸도 남겨 둬야 한다. 원래 기록을 담는 저장 공간은 그대로 576 MiB다.",
      mentions: ["읽는 양", "저장 공간"],
    },
  ],
};
