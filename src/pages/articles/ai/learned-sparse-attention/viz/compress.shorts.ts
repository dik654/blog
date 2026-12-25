import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: compress(7절 먼저 묶고 나중에 고른다). 숫자는 ../../learned-sparse-attention.tsx 머리 주석의 공유 숫자다.
 *   맥락 1,048,576칸 → CSA(4칸을 1개) 262,144개 → 인덱서 읽기 32 MiB / HCA(128칸을 1개) 8,192개 → 전부 읽어도 됨.
 *   저장(항목 크기 576바이트 같다는 (가정)): CSA 262,144 × 576 B ≈ 144 MiB, HCA 8,192 × 576 B = 4.5 MiB, 번갈아 놓으면 층 평균 약 74 MiB(576 MiB의 13% 남짓).
 *   V4 보고서의 최근 128토큰 창은 압축하지 않는다. 정밀도가 4토큰 단위로 거칠어지는 영향의 크기는 보고서가 보이지 않아 그리지 않는다.
 */

const RAW = (tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "raw", label: "원본 칸", role: "1,048,576개", x: C[0], y: R[0], tone });
const CSA = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "csa", label: "CSA", role: "4칸 → 1개", x: C[1], y: R[0], tone });
const HCA = (tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "hca", label: "HCA", role: "128칸 → 1개", x: C[0], y: R[1], tone });

export const LEARNED_SPARSE_COMPRESS_SHORT: ShortExplainerSpec = {
  id: "learned-sparse-compress",
  tag: "긴 문맥 · 먼저 묶기",
  question: "칸을 4개, 128개씩 묶으면 후보와 저장이 얼마나 줄까?",
  scenes: [
    {
      label: "원본",
      title: "인덱서는 원본 칸을 전부 훑습니다",
      subtitle: "칸 하나가 토큰 하나입니다",
      diagram: {
        nodes: [RAW()],
        marks: [{ x: 144, y: R[1] + 24, text: "인덱서 키 128바이트 × 100만", tone: "muted", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "읽기 128 MiB가 병목", tone: "warn", anchor: "middle" }],
        highlight: ["raw"],
      },
      takeaway: "원본 칸이 많아서 **인덱서**가 병목입니다",
      narration: "원본 칸마다 키를 하나씩 읽어야 하니 칸이 1,048,576개면 인덱서가 128 MiB를 읽습니다. 후보 수를 줄이면 이 읽기가 같이 줄어듭니다.",
      mentions: ["원본 칸", "인덱서"],
    },
    {
      label: "CSA",
      title: "4칸을 1개로 묶어 놓고 고릅니다",
      subtitle: "압축 희소 어텐션",
      diagram: {
        nodes: [RAW("muted"), CSA()],
        edges: [{ from: "raw", to: "csa" }],
        marks: [{ x: 144, y: R[1] + 24, text: "후보 262,144개 · 읽기 32 MiB", tone: "accent", anchor: "middle" }, { x: 144, y: R[2] + 24, text: "고르는 정밀도는 4토큰 단위", tone: "warn", anchor: "middle" }],
        highlight: ["csa"],
      },
      takeaway: "**CSA**는 후보를 4분의 1로 줄입니다",
      narration: "연속한 4칸의 KV를 하나로 합쳐 두면 후보가 262,144개가 되어 인덱서 읽기가 32 MiB로 줄고, 대신 고를 수 있는 단위가 4토큰으로 거칠어집니다.",
      mentions: ["CSA", "4칸"],
    },
    {
      label: "HCA",
      title: "128칸을 1개로 묶으면 고를 필요가 없습니다",
      subtitle: "강한 압축 어텐션",
      diagram: {
        nodes: [RAW("muted"), CSA("muted"), HCA()],
        edges: [{ from: "raw", to: "hca" }],
        marks: [{ x: 144, y: R[2] + 24, text: "항목 8,192개", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "고르지 않고 전부 읽음", tone: "muted", anchor: "middle" }],
        highlight: ["hca"],
      },
      takeaway: "**HCA**는 8,192개만 남겨 전부 읽습니다",
      narration: "128칸을 하나로 묶으면 항목이 8,192개만 남아서, 점수를 매겨 고르는 과정 없이 전부 읽어도 됩니다.",
      mentions: ["HCA", "128칸"],
    },
    {
      label: "교대",
      title: "두 종류 층을 번갈아 놓습니다",
      subtitle: "처음 몇 층 뒤부터",
      diagram: {
        nodes: [CSA("muted"), HCA("muted"), { id: "alt", label: "번갈아", role: "CSA와 HCA 교대", x: C[1], y: R[1], tone: "accent" }, { id: "win", label: "창", role: "최근 128토큰", x: C[0], y: R[2], tone: "store" }],
        marks: [{ x: 144, y: R[3] + 24, text: "CSA HCA CSA HCA …", tone: "accent", anchor: "middle" }],
        highlight: ["alt", "win"],
      },
      takeaway: "층은 **번갈아** 놓고 최근 128토큰은 따로 봅니다",
      narration: "두 모델 모두 처음 몇 층 뒤로는 CSA와 HCA를 번갈아 놓고, 방금 쓴 최근 128토큰은 압축하지 않은 창으로 따로 읽습니다.",
      mentions: ["번갈아", "창"],
    },
    {
      label: "저장",
      title: "묶으면 저장도 줄어듭니다",
      subtitle: "항목 크기가 같다는 가정",
      diagram: {
        nodes: [
          { id: "csa", label: "CSA 층", role: "144 MiB", x: C[0], y: R[0], tone: "base" },
          { id: "hca", label: "HCA 층", role: "4.5 MiB", x: C[1], y: R[0], tone: "base" },
          { id: "avg", label: "층 평균", role: "약 74 MiB", x: C[0], y: R[1], tone: "accent" },
          { id: "orig", label: "전부 저장", role: "576 MiB", x: C[1], y: R[1], tone: "muted" },
        ],
        marks: [{ x: 144, y: R[2] + 24, text: "74 ÷ 576 = 13% 남짓", tone: "accent", anchor: "middle" }, { x: 144, y: R[3] + 24, text: "항목 크기는 (가정)", tone: "warn", anchor: "middle" }],
        highlight: ["avg"],
      },
      takeaway: "압축은 읽기와 **저장**을 함께 줄입니다",
      narration: "압축된 항목만 KV로 남으니 CSA 층은 144 MiB, HCA 층은 4.5 MiB이고, 둘을 섞으면 층 평균이 약 74 MiB로 576 MiB의 13% 남짓입니다.",
      mentions: ["CSA 층", "HCA 층", "층 평균"],
    },
  ],
};
