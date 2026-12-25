import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: resizable(6절). sysfs ABI 문서의 예: resource1_resize를 읽으면 0x1c0, 비트 n은 1MB × 2의 n제곱.
 * 0x1c0 = 1 1100 0000 → 켜진 비트 6·7·8 → 64·128·256MB (본문 6절 손계산과 같다).
 */
const FILE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "file", label: "resize 파일", role, x: C[0], y: R[0], tone: tone ?? "base" });
const LIST: ShortNode = { id: "list", label: "크기 목록", role: "장치가 내놓음", x: C[1], y: R[0], tone: "store" };
const OS = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "os", label: "운영체제", role, x: C[0], y: R[2], tone: tone ?? "base" });
const BIN: ShortNode = { id: "bin", label: "이진수", role: "1 1100 0000", x: C[1], y: R[1], tone: "base" };
const ON: ShortNode = { id: "on", label: "켜진 비트", role: "6, 7, 8번", x: C[1], y: R[2], tone: "accent" };
const RULE: ShortNode = { id: "rule", label: "비트 n", role: "1MB × 2의 n제곱", x: C[1], y: R[3], tone: "base" };
const SIZE: ShortNode = { id: "size", label: "지원 크기", role: "64 · 128 · 256MB", x: C[0], y: R[3], tone: "accent" };

export const RESIZABLE_BITMAP_SHORT: ShortExplainerSpec = {
  id: "pcie-resizable-bar-bitmap",
  tag: "BAR와 MMIO",
  question: "resource1_resize가 돌려준 0x1c0은 어떤 크기들을 뜻할까?",
  scenes: [
    {
      label: "읽기",
      title: "파일을 읽으면 0x1c0이 나옵니다",
      subtitle: "지원하는 크기 목록이 한 숫자에 담겨 있습니다",
      diagram: {
        nodes: [FILE("읽으면 0x1c0"), LIST, OS("파일을 읽음")],
        edges: [{ from: "list", to: "file", dir: "forward" }, { from: "os", to: "file", label: "읽기" }],
        pulses: [{ from: "list", to: "file", kind: "payload" }],
        highlight: ["file"],
      },
      takeaway: "숫자 하나가 **크기 목록**입니다",
      narration: "Resizable BAR 기능이 있는 장치는 지원하는 크기 목록을 내놓고, 운영체제가 resize 파일을 읽으면 그 목록이 비트맵 숫자 0x1c0으로 나옵니다.",
      mentions: ["크기 목록", "resize 파일", "운영체제"],
    },
    {
      label: "이진수",
      title: "0x1c0을 이진수로 풀어 씁니다",
      subtitle: "한 비트가 크기 하나에 대응합니다",
      diagram: {
        nodes: [FILE("읽으면 0x1c0"), LIST, OS("파일을 읽음", "muted"), BIN],
        edges: [{ from: "file", to: "bin" }],
        highlight: ["bin"],
      },
      takeaway: "0x1c0은 이진수로 **1 1100 0000**입니다",
      narration: "resize 파일에서 읽은 0x1c0을 이진수로 풀면 1 1100 0000이 되고, 이 열의 비트마다 크기 하나가 켜졌는지 꺼졌는지를 나타냅니다.",
      mentions: ["이진수", "resize 파일"],
    },
    {
      label: "켜진 비트",
      title: "켜진 비트는 6, 7, 8번입니다",
      subtitle: "맨 아래가 0번입니다",
      diagram: {
        nodes: [FILE("읽으면 0x1c0", "muted"), LIST, OS("파일을 읽음", "muted"), BIN, ON],
        edges: [{ from: "bin", to: "on", label: "세기" }],
        highlight: ["on"],
      },
      takeaway: "아래에서부터 세면 **6, 7, 8번**이 켜져 있습니다",
      narration: "이진수의 맨 아래를 0번으로 세어 올라가면 6번과 7번과 8번만 1이라서, 켜진 비트는 그 셋이고 나머지는 모두 0입니다.",
      mentions: ["켜진 비트", "이진수"],
    },
    {
      label: "크기로",
      title: "비트 번호가 크기를 정합니다",
      subtitle: "비트 0이 1MB, 한 칸 올라갈 때마다 두 배입니다",
      diagram: {
        nodes: [FILE("읽으면 0x1c0", "muted"), LIST, OS("파일을 읽음", "muted"), BIN, ON, RULE],
        edges: [{ from: "on", to: "rule", label: "대입" }],
        highlight: ["rule"],
      },
      takeaway: "비트 n은 **1MB × 2의 n제곱**입니다",
      narration: "비트 0이 1MB이고 번호가 하나 오를 때마다 크기가 두 배가 되므로, 켜진 비트 n은 1MB에 2의 n제곱을 곱한 크기를 뜻합니다.",
      mentions: ["비트 n", "켜진 비트"],
    },
    {
      label: "결과",
      title: "64, 128, 256MB를 지원합니다",
      subtitle: "문서의 예와 같은 결과입니다",
      diagram: {
        nodes: [FILE("읽으면 0x1c0", "muted"), LIST, OS("파일을 읽음", "muted"), BIN, ON, RULE, SIZE],
        edges: [{ from: "rule", to: "size" }],
        highlight: ["size"],
      },
      takeaway: "6, 7, 8번은 **64 · 128 · 256MB**입니다",
      narration: "비트 n에 6을 넣으면 1MB × 64로 64MB이고 7과 8을 넣으면 128MB와 256MB라서, 이 장치의 지원 크기는 셋이며 sysfs 문서의 예와 같습니다.",
      mentions: ["지원 크기", "비트 n"],
    },
    {
      label: "고르기",
      title: "운영체제가 그 가운데 하나를 골라 키웁니다",
      subtitle: "목록에 없는 크기는 고를 수 없습니다",
      diagram: {
        nodes: [FILE("읽으면 0x1c0", "muted"), LIST, OS("하나를 골라 키움", "accent"), BIN, ON, RULE, SIZE],
        edges: [{ from: "size", to: "os", label: "선택" }],
        pulses: [{ from: "size", to: "os", kind: "request" }],
        highlight: ["os"],
      },
      takeaway: "목록 안에서 **하나만** 고릅니다",
      narration: "운영체제는 지원 크기 가운데 하나를 골라 창을 키우고, 목록에 없는 크기는 고를 수 없습니다.",
      mentions: ["운영체제", "지원 크기"],
    },
  ],
};
