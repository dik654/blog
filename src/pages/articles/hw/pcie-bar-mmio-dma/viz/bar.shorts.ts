import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: bar-sizing(창 크기 알아내기). 리눅스 drivers/pci/probe.c의 __pci_size_bars·pci_size 순서와 같다(2026-12-25 확인).
 * 값은 본문 3절 계산 장부와 같다: 위 칸 0xFFFFFFFC, 아래 칸 0x0000000C → 2의 34제곱 = 16GiB(설명용 값).
 */
const DRV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "drv", label: "드라이버", role, x: C[0], y: R[0], tone });
const BAR = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "bar", label: "BAR 칸", role, x: C[0], y: R[2], tone: tone ?? "store" });
const SAVE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "save", label: "원래 값", role, x: C[1], y: R[2], tone: tone ?? "muted" });
const RES = (role: string): ShortNode => ({ id: "res", label: "계산 결과", role, x: C[1], y: R[0], tone: "accent" });

export const BAR_SIZING_SHORT: ShortExplainerSpec = {
  id: "pcie-bar-sizing",
  tag: "BAR와 MMIO",
  question: "장치는 자기 창이 얼마나 큰지 어떻게 알려 줄까?",
  scenes: [
    {
      label: "읽기",
      title: "먼저 지금 적힌 값을 읽어 둡니다",
      subtitle: "나중에 되돌려 놓기 위해서입니다",
      diagram: {
        nodes: [DRV("설정 공간", "accent"), BAR("지금 값"), SAVE("적어 둠")],
        edges: [{ from: "drv", to: "bar", label: "읽기", dir: "both" }, { from: "bar", to: "save", dir: "forward", dashed: true }],
        pulses: [{ from: "drv", to: "bar", kind: "request" }, { from: "bar", to: "save", kind: "payload", delay: 0.8 }],
        highlight: ["save"],
      },
      takeaway: "크기를 재기 전에 **원래 값**부터 적어 둡니다",
      narration: "드라이버가 BAR 칸의 지금 값을 읽기로 가져와 원래 값으로 적어 둡니다. 재는 동안 칸을 잠깐 망가뜨리기 때문입니다.",
      mentions: ["BAR 칸", "원래 값", "읽기"],
    },
    {
      label: "전부 1",
      title: "칸에 전부 1을 씁니다",
      subtitle: "모든 비트를 켜 보는 시험입니다",
      diagram: {
        nodes: [DRV("전부 1", "accent"), BAR("시험 중", "accent"), SAVE("적어 둠")],
        edges: [{ from: "drv", to: "bar", label: "쓰기" }],
        pulses: [{ from: "drv", to: "bar", kind: "payload" }],
        highlight: ["bar"],
      },
      takeaway: "칸에 **전부 1**을 써서 시험합니다",
      narration: "드라이버가 BAR 칸에 전부 1을 쓰기로 보냅니다. 장치가 창 용량만큼의 아래 비트를 쓸 수 없게 붙잡아 두었다면 그 비트는 켜지지 않습니다.",
      mentions: ["전부 1", "BAR 칸", "쓰기"],
    },
    {
      label: "되읽기",
      title: "되읽으면 아래 비트가 0입니다",
      subtitle: "쓸 수 없는 비트가 용량을 드러냅니다",
      diagram: {
        nodes: [DRV("값을 받음", "accent"), BAR("아래 비트 0"), SAVE("적어 둠")],
        edges: [{ from: "bar", to: "drv", label: "되읽기" }],
        pulses: [{ from: "bar", to: "drv", kind: "payload" }],
        highlight: ["drv"],
      },
      takeaway: "**되읽기**로 0에 붙잡힌 비트가 드러납니다",
      narration: "BAR 칸을 되읽으면 위 칸이 0xFFFFFFFC, 아래 칸이 0x0000000C입니다. 위 칸 아래쪽 두 비트가 0으로 붙잡혀 있고, 맨 아래 0xC는 종류 표시일 뿐입니다.",
      mentions: ["되읽기", "BAR 칸"],
    },
    {
      label: "계산",
      title: "종류 표시를 지우고 가장 낮은 1을 찾습니다",
      subtitle: "그 자리의 값이 곧 용량입니다",
      diagram: {
        nodes: [DRV("값을 받음", "muted"), BAR("아래 비트 0", "muted"), SAVE("적어 둠"), RES("16GiB")],
        edges: [{ from: "drv", to: "res", dir: "forward" }],
        pulses: [{ from: "drv", to: "res", kind: "payload" }],
        highlight: ["res"],
      },
      takeaway: "가장 낮은 1의 자리가 곧 **16GiB**입니다",
      narration: "아래 4비트 종류 표시를 지우면 0xFFFFFFFC_00000000이고, 켜진 비트 가운데 가장 낮은 것이 34번 비트라 창은 2의 34제곱, 16GiB입니다.",
      mentions: ["16GiB"],
    },
    {
      label: "되돌림",
      title: "원래 값을 되돌려 씁니다",
      subtitle: "그 뒤에야 주소를 배정합니다",
      diagram: {
        nodes: [DRV("값을 받음", "muted"), BAR("복구됨"), SAVE("되돌림", "accent"), RES("16GiB")],
        edges: [{ from: "save", to: "bar", dir: "forward" }],
        pulses: [{ from: "save", to: "bar", kind: "payload" }],
        highlight: ["save"],
      },
      takeaway: "**원래 값**을 되돌려야 칸이 온전합니다",
      narration: "용량을 알았으니 원래 값을 BAR 칸에 되돌려 씁니다. 이어서 운영체제가 16GiB가 들어갈 빈 주소 범위를 찾아 이 칸에 배정합니다.",
      mentions: ["원래 값", "BAR 칸"],
    },
  ],
};
