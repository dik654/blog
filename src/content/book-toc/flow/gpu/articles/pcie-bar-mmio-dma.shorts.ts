// 장면 1 overview, 장면 2 config-space, 장면 3 sizing, 장면 4 mmio, 장면 5 gpu-window,
// 장면 6 resizable, 장면 7 dma-direction, 장면 8 interrupts, 장면 9 polling, 장면 10 verify
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/pcie-bar-mmio-dma. 장 층(device-memory-path)의 "BAR·DMA" 칸(C0·R1)을 확대한 그림이다.
 * 주인공 "버퍼 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있다. 숫자는 모두 본문의 값이며 설명용 가정과 그 계산을 포함한다.
 */
const ZOOM = { path: ["2권 추론", "장치 길", "BAR·DMA"], origin: { x: 66, y: 99 } } as const;

type Tone = ShortNode["tone"];
const at = (id: string, label: string, x: number, y: number, tone0: Tone) =>
  (role: string, tone: Tone = tone0): ShortNode => ({ id, label, role, x, y, tone });
const BUF = at("req", "버퍼 하나", C[0], R[0], "accent");
const DEV = at("dev", "장치", C[1], R[0], "base");
const CPU = at("cpu", "CPU", C[0], R[1], "base");
const WIN = at("win", "주소 창", C[1], R[1], "store");
const CALC = at("calc", "크기 계산", C[0], R[2], "base");
const BAR = at("bar", "BAR 칸", C[1], R[2], "store");
const PART = at("part", "나눠 등록", C[0], R[1], "accent");
const LIST = at("list", "크기 목록", C[1], R[2], "base");
const MST = at("mst", "버스 마스터", C[1], R[1], "base");
const DRV = at("drv", "드라이버", C[0], R[1], "base");
const MSIX = at("msix", "MSI-X", C[1], R[1], "base");
const IRQ = at("irq", "인터럽트", C[1], R[1], "base");
const LSP = at("lsp", "lspci -vv", C[0], R[1], "base");
const SYS = at("sys", "sysfs", C[1], R[1], "base");

function scene(
  label: string,
  title: string,
  subtitle: string,
  diagram: Omit<ShortScene["diagram"], "zoom">,
  takeaway: string,
  narration: string,
  mentions: readonly string[],
): ShortScene {
  return { label, title, subtitle, diagram: { ...diagram, zoom: ZOOM }, takeaway, narration, mentions };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-pcie-bar",
  tag: "BAR·DMA",
  question: "장치는 버퍼를 어떻게 옮길까?",
  scenes: [
    scene(
      "창",
      "lspci의 size=32G는 장치를 부르는 창의 크기다",
      "1절 · 메모리 용량이 아니다",
      {
        nodes: [BUF("옮길 데이터"), DEV("GPU·NIC 같은"), WIN("size=32G", "accent")],
        edges: [{ from: "win", to: "dev" }],
        pulses: [{ from: "win", to: "dev", kind: "request" }],
        highlight: ["win"],
      },
      "size=32G는 **주소 창**의 크기다",
      "버퍼 하나를 옮기려면 먼저 장치를 부를 수 있어야 한다. lspci에 size=32G로 찍히는 것은 장치의 메모리 용량이 아니라 주소 창의 크기이고, 창 안 주소로 가는 읽기와 쓰기는 장치로 배달된다.",
      ["버퍼 하나", "주소 창", "size=32G"],
    ),
    scene(
      "여섯 칸",
      "창은 설정 공간의 BAR 칸에 적힌다",
      "2절 · 칸은 최대 여섯 개",
      {
        nodes: [BUF("옮길 데이터"), DEV("GPU·NIC 같은"), WIN("범위가 정해짐"), BAR("최대 여섯 칸", "accent")],
        edges: [{ from: "bar", to: "win", label: "주소" }],
        pulses: [{ from: "bar", to: "win", kind: "payload" }],
        highlight: ["bar"],
      },
      "**BAR 칸**에 시작 주소가 적혀 창이 놓인다",
      "장치는 설정 공간의 BAR 칸에 필요한 창을 적고, 운영체제는 창들을 겹치지 않게 놓은 뒤 시작 주소를 BAR 칸에 써 준다. 칸은 최대 여섯 개이고 64비트 창은 두 칸을 쓴다.",
      ["BAR 칸", "주소"],
    ),
    scene(
      "크기",
      "전부 1을 쓰고 되읽으면 크기가 나온다",
      "3절 · 되읽기와 계산",
      {
        nodes: [BUF("옮길 데이터"), DEV("GPU·NIC 같은"), WIN("16GiB (예시)"), CALC("2의 34제곱", "accent"), BAR("전부 1 되읽기")],
        edges: [{ from: "bar", to: "calc" }],
        pulses: [{ from: "bar", to: "calc", kind: "payload" }],
        highlight: ["calc"],
      },
      "종류 표시를 지우면 가장 낮은 1이 34번이라 **16GiB**다",
      "칸에 전부 1을 쓰고 되읽은 값이 위 칸 0xFFFFFFFC, 아래 칸 0x0000000C라고 하자. 크기 계산에서는 아래 4비트의 종류 표시를 지운다. 처음으로 1이 나오는 자리가 34번이므로 창 크기는 2의 34제곱 바이트, 16GiB다(설명용 값).",
      ["크기 계산", "16GiB", "전부 1"],
    ),
    scene(
      "MMIO",
      "CPU는 창을 MMIO로 읽고 쓴다",
      "4절 · 쓰기는 답이 없다",
      {
        nodes: [BUF("옮길 데이터"), DEV("레지스터가 있음"), CPU("writel 쓰기", "accent"), WIN("16GiB (예시)")],
        edges: [{ from: "cpu", to: "win" }, { from: "win", to: "dev" }],
        pulses: [{ from: "cpu", to: "win", kind: "request" }, { from: "win", to: "dev", kind: "request", delay: 0.8 }],
        highlight: ["cpu"],
      },
      "MMIO 쓰기는 **답이 없어** 읽기로 확인한다",
      "CPU는 readl·writel로 창 안의 주소를 읽고 쓰는데, 이것이 MMIO다. 쓰기는 게시되어 완료 응답이 없으므로, 반영됐는지 알려면 같은 장치에서 읽기를 한 번 한다.",
      ["CPU", "writel", "장치"],
    ),
    scene(
      "GPU 창",
      "GPU 창이 작으면 1GiB를 나눠 붙인다",
      "5절 · 창 256MiB는 가정",
      {
        nodes: [BUF("1GiB, GPU 안"), DEV("GPU"), PART("5조각"), WIN("224MiB 가용", "warn")],
        edges: [{ from: "req", to: "part" }, { from: "part", to: "win" }],
        pulses: [{ from: "req", to: "part", kind: "payload" }, { from: "part", to: "win", kind: "payload", delay: 0.8 }],
        highlight: ["part", "win"],
      },
      "창이 224MiB면 1GiB는 **5조각**이다",
      "버퍼 하나가 GPU 메모리의 1GiB라고 하자. 창 256MiB에서 예약 32MiB를 빼면 224MiB라 한 번에 못 붙이고 5조각으로 나눠 등록한다. 모두 설명용 가정이다.",
      ["버퍼 하나", "224MiB", "5조각"],
    ),
    scene(
      "키우기",
      "지원하는 장치는 창을 키울 수 있다",
      "6절 · Resizable BAR",
      {
        nodes: [BUF("1GiB, GPU 안"), DEV("문서의 예 장치"), WIN("하나를 골라 키움", "accent"), LIST("64·128·256MB")],
        edges: [{ from: "list", to: "win", label: "선택" }],
        pulses: [{ from: "list", to: "win", kind: "request" }],
        highlight: ["list"],
      },
      "지원 목록 안에서 **하나**를 골라 키운다",
      "커널 문서의 예에서 resize 파일의 0x1c0은 크기 목록 64·128·256MB를 뜻하고, 운영체제는 그 안에서만 골라 창을 키운다. 위 GPU의 값이 아니라 문서의 예다.",
      ["크기 목록", "64·128·256MB"],
    ),
    scene(
      "DMA",
      "요청을 내는 쪽이 장치로 바뀌면 DMA다",
      "7절 · 장치가 직접 읽고 쓴다",
      {
        nodes: [BUF("RAM의 버퍼"), DEV("요청자", "accent"), DRV("주소 목록"), MST("0x4가 켜짐")],
        edges: [{ from: "dev", to: "req" }, { from: "drv", to: "req" }, { from: "mst", to: "dev", dir: "none" }],
        pulses: [{ from: "dev", to: "req", kind: "payload" }],
        highlight: ["dev"],
      },
      "**DMA**는 장치가 요청자인 읽기·쓰기다",
      "드라이버는 버퍼 하나를 고정·매핑해 주소 목록만 건넨다. 버스 마스터 0x4가 켜진 장치는 스스로 메모리 패킷을 내서 버퍼를 읽고 쓰며, 이 길이 DMA다.",
      ["버퍼 하나", "드라이버", "버스 마스터", "장치"],
    ),
    scene(
      "인터럽트",
      "끝은 장치가 특별한 주소에 써서 알린다",
      "8절 · 벡터 수가 큐 수를 정한다",
      {
        nodes: [BUF("데이터가 도착"), DEV("끝을 알림", "accent"), CPU("인터럽트 받음", "accent"), MSIX("1~2048개")],
        edges: [{ from: "dev", to: "msix" }, { from: "msix", to: "cpu" }],
        pulses: [{ from: "dev", to: "msix", kind: "request" }, { from: "msix", to: "cpu", kind: "request", delay: 0.8 }],
        highlight: ["msix"],
      },
      "인터럽트도 **쓰기 패킷**이고 MSI-X는 2048개까지다",
      "버퍼 하나를 다 쓴 장치는 특별한 주소에 써서 CPU를 깨운다. MSI는 최대 32개, MSI-X는 1에서 2048개까지라 코어마다 큐를 두려면 MSI-X에 기댄다.",
      ["버퍼 하나", "장치", "CPU", "MSI-X"],
    ),
    scene(
      "폴링",
      "완료가 잦으면 CPU가 들여다본다",
      "9절 · 100만 건과 2µs는 가정",
      {
        nodes: [BUF("완료 칸 있음"), DEV("완료를 씀"), CPU("폴링 코어 1개", "accent"), IRQ("코어 2개어치", "warn")],
        edges: [{ from: "cpu", to: "req", label: "폴링" }],
        pulses: [{ from: "cpu", to: "req", kind: "request" }],
        highlight: ["cpu"],
      },
      "100만 건이면 **폴링 코어 1개**가 더 싸다",
      "완료가 초당 100만 건이고 건당 2µs라면 인터럽트는 코어 2개어치이고, 완료 칸을 계속 읽는 폴링은 코어 1개다. 1,000건이면 인터럽트가 0.2%라 이긴다(가정).",
      ["폴링", "코어 2개", "인터럽트"],
    ),
    scene(
      "확인",
      "내 서버에서는 창과 벡터를 읽어 본다",
      "10절 · 실행하지 않은 예상 형태",
      {
        nodes: [BUF("옮길 데이터"), DEV("내 서버의 장치"), LSP("창 크기", "accent"), SYS("resize·msi_irqs", "accent")],
        edges: [{ from: "lsp", to: "dev" }, { from: "sys", to: "dev" }],
        pulses: [{ from: "lsp", to: "dev", kind: "request" }],
        highlight: ["lsp", "sys"],
      },
      "**lspci -vv**의 크기는 용량이 아니라 창이다",
      "lspci -vv의 Region 줄에서 창 크기를, sysfs의 resize·msi_irqs에서 키울 수 있는 크기와 벡터를 본다. 이 서버에는 GPU가 없어 실행하지 않았다.",
      ["lspci -vv", "sysfs", "창 크기"],
    ),
  ],
};
