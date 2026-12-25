import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: scheduler(어느 서버에 올릴지는 시작이 가장 빠른 곳을 어림해서 고른다). 숫자는 ../../model-sleep-wake-and-load-time.tsx 머리 주석의 공유 숫자:
 * 시작 시간 = 대기 + 로딩. A 5 + 0.64 = 5.64초, B 0 + 2.67 = 2.67초, C 0 + 16 = 16초, A에서 돌던 요청을 옮기면 0.348 + 0.64 ≈ 0.99초. 모두 설명용 가정이다.
 */
export const MODEL_WAKE_PICK_SHORT: ShortExplainerSpec = {
  id: "model-wake-server-pick",
  tag: "모델 올리기 · 서버 고르기",
  question: "같은 모델 요청이 왔을 때 세 서버 중 어디서 시작하면 가장 빠를까?",
  scenes: [
    {
      label: "세 서버",
      title: "모델이 놓인 계층과 바쁜 정도가 서버마다 다릅니다",
      subtitle: "8B 모델 16 GB",
      diagram: {
        nodes: [row("a", "서버 A", "CPU 메모리에 있음 · 다른 요청 5초 대기", 0), row("b", "서버 B", "디스크에 있음 · 한가함", 1), row("c", "서버 C", "원격에서 받아야 함 · 한가함", 2)],
        edges: [],
        highlight: ["a", "b", "c"],
      },
      takeaway: "시작 시간은 **대기와 로딩**의 합입니다",
      narration: "서버 A는 모델이 CPU 메모리에 있지만 5초를 기다려야 하고, 서버 B는 디스크에 있고 한가하며, 서버 C는 원격에서 받아야 합니다.",
      mentions: ["서버 A", "서버 B", "서버 C"],
    },
    {
      label: "A",
      title: "A는 로딩이 짧아도 대기가 깁니다",
      subtitle: "5 + 0.64",
      diagram: {
        nodes: [row("a", "서버 A", "5 + 0.64 = 5.64초", 0, "accent"), row("b", "서버 B", "디스크에 있음 · 한가함", 1, "muted"), row("c", "서버 C", "원격에서 받아야 함 · 한가함", 2, "muted")],
        edges: [],
        highlight: ["a"],
      },
      takeaway: "**서버 A**는 5.64초 뒤에 시작합니다",
      narration: "서버 A는 대기 5초에 CPU 메모리에서 올리는 0.64초를 더해 5.64초 뒤에 시작합니다.",
      mentions: ["서버 A"],
    },
    {
      label: "B",
      title: "B는 대기가 없고 디스크 속도가 로딩을 정합니다",
      subtitle: "0 + 2.67",
      diagram: {
        nodes: [row("a", "서버 A", "5 + 0.64 = 5.64초", 0, "muted"), row("b", "서버 B", "0 + 2.67 = 2.67초", 1, "accent"), row("c", "서버 C", "원격에서 받아야 함 · 한가함", 2, "muted")],
        edges: [],
        highlight: ["b"],
      },
      takeaway: "**서버 B**는 2.67초 뒤에 시작합니다",
      narration: "서버 B는 한가해서 대기가 없고 디스크에서 올리는 2.67초만 걸립니다.",
      mentions: ["서버 B"],
    },
    {
      label: "C",
      title: "C는 한가해도 원격에서 받는 16초가 듭니다",
      subtitle: "0 + 16",
      diagram: {
        nodes: [row("a", "서버 A", "5 + 0.64 = 5.64초", 0, "muted"), row("b", "서버 B", "0 + 2.67 = 2.67초", 1, "muted"), row("c", "서버 C", "0 + 16 = 16초", 2, "warn")],
        edges: [],
        highlight: ["c"],
      },
      takeaway: "**서버 C**는 16초로 가장 늦습니다",
      narration: "서버 C는 대기가 없어도 원격에서 받는 16초가 그대로 시작 시간이 됩니다.",
      mentions: ["서버 C"],
    },
    {
      label: "옮기기",
      title: "A의 돌던 요청을 옮기면 대기가 사라집니다",
      subtitle: "토큰만 보내 다시 계산: 0.348 + 0.64",
      diagram: {
        nodes: [row("a", "서버 A", "요청을 옮김 → 0.348 + 0.64 ≈ 0.99초", 0, "accent"), row("b", "서버 B", "0 + 2.67 = 2.67초", 1, "muted"), row("c", "서버 C", "0 + 16 = 16초", 2, "muted"), row("pick", "선택", "서버 A, 약 0.99초", 3, "accent")],
        edges: [],
        highlight: ["pick"],
      },
      takeaway: "**서버 A**에서 요청을 옮기면 가장 빠릅니다",
      narration: "서버 A에서 돌던 요청을 다른 곳으로 옮기고 다시 계산하는 0.348초와 올리는 0.64초를 더하면 약 0.99초로 서버 B의 2.67초보다 빨라 선택은 서버 A입니다.",
      mentions: ["서버 A", "서버 B", "선택"],
    },
  ],
};
