import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: virtual-physical ~ misconceptions 8개 절마다 하나(절 h2 바로 아래). overview는 address.shorts.ts.
 * 숫자는 모두 본문에 있는 값이며 칸 수는 설명용 가정이다.
 */
const node = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  tone,
});

/* 2절 virtual-physical */
const prog = node("prog", "프로그램", "buf = X", 0, 0);
const table = node("table", "변환표", "X를 Y로", 0, 1, "accent");
const page = node("page", "물리 메모리", "페이지 Y", 1, 1, "store");

export const VA_PA_SHORT: ShortExplainerSpec = {
  id: "dev-virtual-phys",
  tag: "가상과 물리",
  question: "X는 어디를 가리킬까?",
  scenes: [
    {
      label: "가상",
      title: "프로그램의 X는 프로세스 안의 번호다",
      subtitle: "두 프로세스의 같은 X는 다른 곳",
      diagram: { nodes: [prog, node("other", "다른 프로그램", "buf = X", 1, 1, "muted")], highlight: ["prog"] },
      takeaway: "같은 **X**라도 프로세스가 다르면 다른 메모리다",
      narration: "프로그램이 포인터로 든 X는 가상 주소다. 다른 프로그램이 같은 X를 써도 서로 다른 곳을 가리킨다.",
      mentions: ["프로그램", "다른 프로그램"],
    },
    {
      label: "변환",
      title: "CPU가 변환표를 보고 X를 Y로 바꾼다",
      subtitle: "변환은 페이지 단위",
      diagram: {
        nodes: [prog, table, page],
        edges: [{ from: "prog", to: "table" }, { from: "table", to: "page" }],
        pulses: [{ from: "prog", to: "table", kind: "request" }, { from: "table", to: "page", kind: "request", delay: 0.8 }],
        highlight: ["table"],
      },
      takeaway: "**변환표**가 X를 **물리 메모리**의 Y로 바꾼다",
      narration: "CPU는 변환표를 보고 X를 Y로 바꾼다. Y는 물리 메모리 칩 위의 자리이고, 프로그램은 이 Y를 직접 보지 않는다.",
      mentions: ["변환표", "물리 메모리", "프로그램"],
    },
    {
      label: "페이지",
      title: "흔한 페이지는 4KiB·2MiB·1GiB다",
      subtitle: "CPU 구조에 따라 다른 크기도 있다",
      diagram: {
        nodes: [prog, table, page, node("size", "페이지 크기", "4KiB·2MiB·1GiB", 1, 2)],
        edges: [{ from: "prog", to: "table" }, { from: "table", to: "page" }, { from: "size", to: "page", dir: "none" }],
        highlight: ["size"],
      },
      takeaway: "변환은 **페이지 크기**만 한 조각마다 한 항목이다",
      narration: "x86-64에서 흔한 페이지 크기는 4KiB, 2MiB, 1GiB다. 변환표는 조각마다 X와 Y의 짝을 둔다.",
      mentions: ["페이지 크기", "변환표"],
    },
    {
      label: "이동",
      title: "커널이 Y를 바꿔도 X는 그대로다",
      subtitle: "표만 고치면 프로그램은 모른다",
      diagram: {
        nodes: [prog, table, node("page", "물리 메모리", "페이지 Y′", 1, 1, "warn"), node("kern", "커널", "이주·압축·스왑", 1, 2, "accent")],
        edges: [{ from: "prog", to: "table" }, { from: "table", to: "page" }, { from: "kern", to: "page", label: "옮김" }],
        pulses: [{ from: "kern", to: "page", kind: "payload" }],
        highlight: ["kern"],
      },
      takeaway: "**커널**이 옮겨도 **프로그램**은 눈치채지 못한다",
      narration: "메모리가 모자라거나 빈 공간을 모을 때 커널은 페이지를 옮긴다. 변환표만 고치면 프로그램의 X는 그대로다.",
      mentions: ["커널", "프로그램", "변환표"],
    },
  ],
};

/* 3절 bus-address */
const dev = node("dev", "NIC·GPU", "요청을 보냄", 0, 0);
const bus = node("bus", "버스", "PCIe", 1, 0);
const iommu = node("iommu", "IOMMU", "Z를 Y로", 1, 1, "accent");
const mem = node("mem", "메모리", "페이지 Y", 1, 2, "store");

export const BUS_ADDRESS_SHORT: ShortExplainerSpec = {
  id: "dev-bus-address",
  tag: "버스 주소",
  question: "장치는 무슨 주소를 쓸까?",
  scenes: [
    {
      label: "요청",
      title: "장치는 버스에 주소를 실어 보낸다",
      subtitle: "그 값이 버스 주소(DMA 주소)",
      diagram: {
        nodes: [dev, bus, node("mem", "메모리", "페이지 Y", 1, 2, "muted")],
        edges: [{ from: "dev", to: "bus", label: "Z" }],
        pulses: [{ from: "dev", to: "bus", kind: "request" }],
        highlight: ["bus"],
      },
      takeaway: "**NIC·GPU**는 **버스**에 Z를 적어 요청한다",
      narration: "NIC·GPU는 PCIe 같은 버스로 읽기·쓰기 요청을 보낸다. 요청에 적힌 Z가 버스 주소다.",
      mentions: ["NIC·GPU", "버스", "Z"],
    },
    {
      label: "변환",
      title: "Z는 IOMMU를 지나 Y가 된다",
      subtitle: "일반적으로 Z와 Y는 다르다",
      diagram: {
        nodes: [dev, bus, iommu, mem],
        edges: [{ from: "dev", to: "bus", label: "Z" }, { from: "bus", to: "iommu" }, { from: "iommu", to: "mem", label: "Y" }],
        pulses: [{ from: "bus", to: "iommu", kind: "payload" }, { from: "iommu", to: "mem", kind: "payload", delay: 0.8 }],
        highlight: ["iommu"],
      },
      takeaway: "**IOMMU**가 있으면 Z를 Y로 바꿔 메모리에 닿는다",
      narration: "IOMMU와 호스트 브리지는 버스 주소와 물리 주소 사이에 임의의 대응을 만들 수 있다. 장치의 Z는 IOMMU를 지나 메모리의 Y가 된다.",
      mentions: ["IOMMU", "메모리", "Z", "Y"],
    },
    {
      label: "창",
      title: "CPU가 장치 레지스터를 만지는 길은 반대다",
      subtitle: "장치의 창을 물리 주소로 본다",
      diagram: {
        nodes: [dev, bus, iommu, mem, node("cpu", "CPU", "가상 주소로", 0, 1), node("win", "장치 창", "BAR·MMIO", 0, 2)],
        edges: [{ from: "cpu", to: "win", label: "읽기·쓰기" }, { from: "dev", to: "bus" }, { from: "bus", to: "iommu" }, { from: "iommu", to: "mem" }],
        pulses: [{ from: "cpu", to: "win", kind: "request" }],
        highlight: ["win"],
      },
      takeaway: "**CPU**는 **장치 창**을 가상 주소로 매핑해 쓴다",
      narration: "CPU가 레지스터를 만질 때는 장치가 버스에 내놓은 장치 창이 호스트 브리지를 지나 물리 주소로 보이고, 그 창을 가상 주소로 다시 매핑해서 쓴다.",
      mentions: ["CPU", "장치 창", "버스"],
    },
    {
      label: "매핑",
      title: "드라이버는 DMA API로 Z를 받는다",
      subtitle: "실패할 수 있어 꼭 확인한다",
      diagram: {
        nodes: [node("drv", "드라이버", "가상 주소 X", 0, 0), node("api", "dma_map", "Z를 돌려줌", 0, 1, "accent"), iommu, mem],
        edges: [{ from: "drv", to: "api", label: "X" }, { from: "api", to: "iommu", label: "매핑" }, { from: "iommu", to: "mem" }],
        pulses: [{ from: "drv", to: "api", kind: "request" }],
        highlight: ["api"],
      },
      takeaway: "**dma_map**이 매핑을 만들고 **드라이버**에 Z를 준다",
      narration: "dma_map_single()에 가상 주소를 넘기면 필요한 매핑을 만들고 Z를 돌려준다. 드라이버는 dma_mapping_error()로 실패를 확인한 뒤에야 Z를 쓴다.",
      mentions: ["dma_map", "드라이버", "Z"],
    },
  ],
};

/* 4절 movement */
const nicZ = node("nic", "NIC", "Z를 저장", 0, 0);
const oldY = node("old", "옛 자리 Y", "버퍼", 0, 1, "store");

export const MOVEMENT_SHORT: ShortExplainerSpec = {
  id: "dev-movement",
  tag: "옮겨지는 페이지",
  question: "옮긴 걸 장치가 알까?",
  scenes: [
    {
      label: "저장",
      title: "NIC는 Z를 받아 두고 계속 쓴다",
      subtitle: "수신 큐라면 몇 시간이고",
      diagram: {
        nodes: [nicZ, oldY],
        edges: [{ from: "nic", to: "old" }],
        pulses: [{ from: "nic", to: "old", kind: "payload" }],
        highlight: ["nic"],
      },
      takeaway: "**NIC**는 받은 Z로 **옛 자리 Y**에 계속 쓴다",
      narration: "NIC는 드라이버가 알려 준 Z를 받아 두었다가 데이터가 올 때마다 거기에 쓴다. 지금 Z가 가리키는 곳은 옛 자리 Y다.",
      mentions: ["NIC", "옛 자리 Y", "Z"],
    },
    {
      label: "이동",
      title: "커널이 페이지를 새 자리로 옮긴다",
      subtitle: "스왑·이주·큰 페이지로 합치기",
      diagram: {
        nodes: [nicZ, node("old", "옛 자리 Y", "비워짐", 0, 1, "warn"), node("kern", "커널", "표만 고침", 1, 0), node("new", "새 자리 Y′", "데이터 이동", 1, 1, "accent")],
        edges: [{ from: "nic", to: "old" }, { from: "kern", to: "new", label: "옮김" }],
        pulses: [{ from: "kern", to: "new", kind: "payload" }],
        highlight: ["new"],
      },
      takeaway: "**커널**이 옮겨도 **NIC**에는 알려 주지 않는다",
      narration: "커널은 메모리를 정리하며 데이터를 새 자리 Y′로 옮기고 표를 고친다. 프로그램에게는 보이지 않고 NIC에게 알려 주는 사람도 없다.",
      mentions: ["커널", "NIC", "새 자리 Y′"],
    },
    {
      label: "손상",
      title: "NIC는 옛 자리에 쓰고 성공을 보고한다",
      subtitle: "그 자리는 이미 남의 것일 수 있다",
      diagram: {
        nodes: [nicZ, node("old", "옛 자리 Y", "남의 데이터", 0, 1, "warn"), node("kern", "커널", "표만 고침", 1, 0, "muted"), node("new", "새 자리 Y′", "데이터 이동", 1, 1)],
        edges: [{ from: "nic", to: "old", label: "Z" }],
        pulses: [{ from: "nic", to: "old", kind: "payload" }],
        highlight: ["old"],
      },
      takeaway: "오류 없이 **옛 자리 Y**의 다른 데이터가 깨진다",
      narration: "옛 자리 Y를 다른 프로세스나 커널이 쓰고 있으면 조용한 데이터 손상이 된다. 오류 메시지 없이 장치는 성공했다고 보고한다.",
      mentions: ["옛 자리 Y", "커널"],
    },
    {
      label: "해법",
      title: "통지를 받아 고치거나 처음부터 묶는다",
      subtitle: "일반적인 등록은 뒤쪽이다",
      diagram: {
        nodes: [nicZ, oldY, node("odp", "통지 받기", "온디맨드 페이징", 0, 2), node("pin", "묶어 두기", "장치용 고정", 1, 2, "accent")],
        edges: [{ from: "nic", to: "old" }, { from: "pin", to: "old" }],
        pulses: [{ from: "nic", to: "old", kind: "payload" }],
        highlight: ["pin", "odp"],
      },
      takeaway: "**통지 받기**와 **묶어 두기** 두 길이 있다",
      narration: "하나는 NIC가 커널의 통지를 받아 변환을 고치는 통지 받기 방식이고, 다른 하나는 처음부터 옮기지 못하게 묶어 두기 방식이다.",
      mentions: ["통지 받기", "묶어 두기", "NIC"],
      // 커널은 통지를 보내는 쪽이라 상자 없이 narration에만 둔다.
      textOnly: ["커널"],
    },
  ],
};

/* 5절 pinning */
const call = node("call", "고정 함수", "pin_user_pages", 0, 0, "accent");
const ppage = node("page", "페이지", "참조 수에 표시", 0, 1, "store");

export const PINNING_SHORT: ShortExplainerSpec = {
  id: "dev-pinning",
  tag: "고정의 값",
  question: "묶으면 무엇이 들까?",
  scenes: [
    {
      label: "표시",
      title: "전용 함수가 페이지에 고정 표시를 남긴다",
      subtitle: "커널이 묶인 페이지를 알아본다",
      diagram: {
        nodes: [call, ppage],
        edges: [{ from: "call", to: "page" }],
        pulses: [{ from: "call", to: "page", kind: "request" }],
        highlight: ["call"],
      },
      takeaway: "**고정 함수**가 **페이지**에 표시를 남긴다",
      narration: "pin_user_pages 계열은 페이지의 참조 수에 특별한 값을 더한다. RDMA처럼 오래 쥐는 고정은 FOLL_PIN과 FOLL_LONGTERM을 함께 쓰는 것이 예다.",
      mentions: ["고정 함수", "pin_user_pages", "페이지"],
    },
    {
      label: "mlock",
      title: "mlock은 스왑만 막는다",
      subtitle: "이주와 압축은 계속 일어난다",
      diagram: {
        nodes: [call, ppage, node("ml", "mlock", "스왑만 막음", 1, 0, "warn"), node("move", "이주·압축", "여전히 옮김", 1, 1, "warn")],
        edges: [{ from: "call", to: "page" }, { from: "move", to: "page", label: "옮김" }],
        highlight: ["ml", "move"],
      },
      takeaway: "**mlock**해도 **이주·압축**은 **페이지**를 옮긴다",
      narration: "리눅스는 mlock된 페이지의 이주를 지원하고 압축도 기본 설정에서 옮긴다. 이주·압축까지 막으려면 장치용 고정 표시가 필요하다.",
      mentions: ["mlock", "이주·압축", "페이지"],
    },
    {
      label: "시간",
      title: "고정 시간은 페이지 수에 비례한다",
      subtitle: "GPU 쪽은 최대 수 밀리초",
      diagram: {
        nodes: [call, ppage, node("time", "고정 시간", "페이지 수 비례", 0, 2, "accent")],
        edges: [{ from: "call", to: "page" }, { from: "page", to: "time" }],
        highlight: ["time"],
      },
      takeaway: "**고정 시간**은 칸 수가 많을수록 늘어난다",
      narration: "고정 시간은 페이지마다 들어서 칸 수에 비례한다. NVIDIA 문서는 GPU의 BAR 안 고정이 최대 수 밀리초 걸리는 비싼 연산이라고 적는다.",
      mentions: ["고정 시간"],
    },
    {
      label: "메모리",
      title: "묶인 동안 커널은 회수도 이주도 못 한다",
      subtitle: "풀지 않으면 서버가 말라 간다",
      diagram: {
        nodes: [call, ppage, node("time", "고정 시간", "페이지 수 비례", 0, 2), node("lock", "묶인 메모리", "회수·이주 불가", 1, 2, "warn"), node("free", "먼저 해제", "콜백으로 무효화", 1, 3, "accent")],
        edges: [{ from: "call", to: "page" }, { from: "page", to: "lock" }, { from: "free", to: "lock", label: "콜백" }],
        highlight: ["lock", "free"],
      },
      takeaway: "**묶인 메모리**는 커널 몫에서 빠진다",
      narration: "등록해 두고 쓰지도 풀지도 않으면 묶인 메모리가 쌓인다. 프로그램이 먼저 해제하는 일은 드라이버가 콜백으로 장치에 알려 등록을 무효화해 막는다.",
      mentions: ["묶인 메모리", "먼저 해제"],
    },
  ],
};

/* 6절 count */
const buffer = node("buf", "버퍼", "1GiB = 2^30", 0, 0, "store");
const small = node("small", "4KiB 페이지", "262,144칸", 0, 1);
const big = node("big", "2MiB 페이지", "512칸", 1, 1, "accent");

export const COUNT_SHORT: ShortExplainerSpec = {
  id: "dev-page-count",
  tag: "칸 수 세기",
  question: "1GiB는 몇 칸일까?",
  scenes: [
    {
      label: "4KiB",
      title: "1GiB를 4KiB로 나누면 262,144칸",
      subtitle: "2^30 ÷ 2^12 = 2^18",
      diagram: { nodes: [buffer, small], edges: [{ from: "buf", to: "small" }], highlight: ["small"] },
      takeaway: "**4KiB 페이지**로는 **버퍼**가 262,144칸이다",
      narration: "고정도 장치 변환 항목도 페이지마다 하나다. 1GiB 버퍼를 4KiB 페이지로 세면 262,144칸이다(가정).",
      mentions: ["버퍼", "4KiB 페이지", "262,144"],
    },
    {
      label: "2MiB",
      title: "2MiB로 나누면 512칸, 512배 적다",
      subtitle: "2^30 ÷ 2^21 = 2^9",
      diagram: { nodes: [buffer, small, big], edges: [{ from: "buf", to: "small" }, { from: "buf", to: "big" }], highlight: ["big"] },
      takeaway: "**2MiB 페이지**면 512칸으로 512배 줄어든다",
      narration: "같은 버퍼를 2MiB 페이지로 세면 512칸이다. 262,144를 512로 나누면 512배다. 버퍼가 실제로 2MiB 페이지로 받쳐져야 맞는 값이다.",
      mentions: ["버퍼", "2MiB 페이지", "512칸"],
    },
    {
      label: "캐시",
      title: "항목 2,000개가 덮는 크기가 다르다",
      subtitle: "NIC 변환 캐시(가정)",
      diagram: {
        nodes: [buffer, small, big, node("c4", "캐시 4KiB", "약 7.8MiB", 0, 2), node("c2", "캐시 2MiB", "약 3.9GiB", 1, 2, "accent")],
        edges: [{ from: "buf", to: "small" }, { from: "buf", to: "big" }, { from: "small", to: "c4" }, { from: "big", to: "c2" }],
        highlight: ["c4", "c2"],
      },
      takeaway: "같은 캐시가 **약 7.8MiB** 또는 **약 3.9GiB**를 덮는다",
      narration: "NIC 변환 캐시가 2,000항목이면 4KiB로는 약 7.8MiB, 버퍼의 0.8%만 덮는다. 2MiB로는 약 3.9GiB라 1GiB 전체를 덮고 남는다.",
      mentions: ["약 7.8MiB", "약 3.9GiB", "버퍼"],
    },
    {
      label: "회수",
      title: "192GiB를 고정하면 남는 몫은 64GiB",
      subtitle: "256GiB 호스트(가정)",
      diagram: {
        nodes: [buffer, small, big, node("c4", "캐시 4KiB", "약 7.8MiB", 0, 2, "muted"), node("c2", "캐시 2MiB", "약 3.9GiB", 1, 2, "muted"), node("lock", "고정한 몫", "192GiB", 0, 3, "warn"), node("rest", "남는 몫", "최대 64GiB", 1, 3, "accent")],
        edges: [{ from: "buf", to: "small" }, { from: "buf", to: "big" }, { from: "small", to: "c4" }, { from: "big", to: "c2" }, { from: "lock", to: "rest" }],
        highlight: ["lock", "rest"],
      },
      takeaway: "**고정한 몫**이 75%면 **남는 몫**은 64GiB다",
      narration: "256GiB 호스트에서 192GiB를 고정해 등록하면 커널이 회수하거나 옮길 수 있는 남는 몫은 최대 64GiB다. 고정한 몫이 전체의 75%다.",
      mentions: ["고정한 몫", "남는 몫"],
    },
  ],
};

/* 7절 huge-pages */
const one = node("item", "항목 하나", "큰 조각을 가리킴", 0, 0, "accent");
const cut = node("cut", "칸 수", "262,144→512", 0, 1);

export const HUGE_PAGES_SHORT: ShortExplainerSpec = {
  id: "dev-huge-pages",
  tag: "큰 페이지",
  question: "큰 페이지의 값은?",
  scenes: [
    {
      label: "이득",
      title: "항목 하나가 넓은 조각을 가리킨다",
      subtitle: "고정 횟수와 변환 항목이 함께 준다",
      diagram: { nodes: [one, cut], edges: [{ from: "item", to: "cut" }], highlight: ["item"] },
      takeaway: "**항목 하나**가 넓으면 **칸 수**가 줄어든다",
      narration: "큰 페이지는 항목 하나가 더 큰 조각을 가리키는 방식이다. 1GiB의 칸 수는 262,144에서 512로 줄어든다(가정).",
      mentions: ["항목 하나", "칸 수"],
    },
    {
      label: "예약",
      title: "연속한 자리를 미리 떼어 둬야 한다",
      subtitle: "예약분은 일반 용도로 못 쓴다",
      diagram: {
        nodes: [one, cut, node("rsv", "예약", "연속한 메모리", 1, 0, "warn"), node("info", "meminfo", "예약 개수", 1, 1)],
        edges: [{ from: "item", to: "cut" }, { from: "rsv", to: "item" }, { from: "rsv", to: "info", label: "개수" }],
        highlight: ["rsv", "info"],
      },
      takeaway: "**예약**한 만큼은 다른 데 쓰지 못한다",
      narration: "메모리가 조각난 뒤에는 연속한 공간을 구하기 어려워 미리 예약해 둔다. 예약한 개수는 /proc/meminfo의 HugePages_Total에서 본다.",
      mentions: ["예약", "meminfo"],
    },
    {
      label: "장치",
      title: "장치가 받는 단위는 따로 정해진다",
      subtitle: "GPU 예제의 64KB를 64KiB로 센다",
      diagram: {
        nodes: [one, cut, node("rsv", "예약", "연속한 메모리", 1, 0), node("info", "meminfo", "예약 개수", 1, 1, "muted"), node("gpu", "GPU 64KiB", "1GiB는 16,384칸", 0, 2, "accent")],
        edges: [{ from: "item", to: "cut" }, { from: "rsv", to: "item" }],
        marks: [{ x: 144, y: 214, text: "호스트 4KiB 계산과 다른 척도", tone: "muted", anchor: "middle" }],
        highlight: ["gpu"],
      },
      takeaway: "**GPU 64KiB** 단위의 1GiB는 16,384칸이다",
      narration: "장치가 받는 페이지 크기는 장치와 드라이버가 정한다. GPU 64KiB 단위로 세면 1GiB는 16,384칸이라 호스트 4KiB 계산과 척도가 다르다.",
      mentions: ["GPU 64KiB", "16,384"],
    },
  ],
};

/* 8절 check */
const lim = node("lim", "ulimit -l", "KB 또는 무제한", 0, 0, "accent");
const reg = node("reg", "등록 총량", "견줄 크기", 0, 1);

export const CHECK_SHORT: ShortExplainerSpec = {
  id: "dev-check",
  tag: "읽는 곳",
  question: "얼마나 묶였을까?",
  scenes: [
    {
      label: "한도",
      title: "ulimit -l이 잠금 한도를 알려 준다",
      subtitle: "등록 총량과 견준다",
      diagram: { nodes: [lim, reg], edges: [{ from: "reg", to: "lim", label: "비교" }], highlight: ["lim"] },
      takeaway: "**ulimit -l**과 **등록 총량**을 먼저 견준다",
      narration: "ulimit -l은 이 셸이 잠글 수 있는 메모리 한도를 KB 숫자나 unlimited로 낸다. 등록 총량이 이보다 크면 실패할 수 있다.",
      mentions: ["ulimit -l", "등록 총량"],
    },
    {
      label: "현재",
      title: "meminfo는 잠긴 양을 보여 준다",
      subtitle: "Mlocked·Unevictable 줄",
      diagram: {
        nodes: [lim, reg, node("info", "meminfo", "잠긴 메모리 양", 1, 1, "accent")],
        edges: [{ from: "reg", to: "lim" }],
        highlight: ["info"],
      },
      takeaway: "**meminfo**의 Mlocked는 장치 고정과 별개다",
      narration: "/proc/meminfo의 Mlocked와 Unevictable은 잠겨 회수되지 않는 양이다. 큰 페이지를 예약했다면 HugePages_Total이 0이 아니다. meminfo의 값은 장치 고정과는 따로 읽는다.",
      mentions: ["meminfo"],
    },
    {
      label: "누적",
      title: "고정 수에서 푼 수를 뺀다",
      subtitle: "vmstat의 nr_foll_pin 두 줄",
      diagram: {
        nodes: [lim, reg, node("info", "meminfo", "잠긴 메모리 양", 1, 1), node("acq", "고정 수", "acquired", 0, 2), node("rel", "푼 수", "released", 1, 2)],
        edges: [{ from: "reg", to: "lim" }, { from: "acq", to: "rel", label: "차이", dir: "none" }],
        highlight: ["acq", "rel"],
      },
      takeaway: "**고정 수**와 **푼 수**의 차이가 벌어지면 샌다",
      narration: "/proc/vmstat의 nr_foll_pin_acquired가 고정 수이고 released가 푼 수다. 둘의 차이가 시간이 갈수록 벌어지면 풀지 않는 등록이 쌓이는 중이다.",
      mentions: ["고정 수", "푼 수"],
    },
  ],
};

/* 9절 misconceptions */
const say = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]) => node(id, label, role, col, row, tone);

export const MYTHS_SHORT: ShortExplainerSpec = {
  id: "dev-myths",
  tag: "흔한 오해",
  question: "무엇을 빠뜨렸을까?",
  scenes: [
    {
      label: "주소",
      title: "DMA 주소가 곧 물리 주소는 아니다",
      subtitle: "우연히 맞는 시스템이 있을 뿐",
      diagram: {
        nodes: [say("myth", "DMA 주소", "= 물리 주소?", 0, 0, "warn"), say("fact", "일반적으로", "같지 않다", 1, 1, "accent")],
        edges: [{ from: "myth", to: "fact" }],
        highlight: ["fact"],
      },
      takeaway: "**DMA 주소**는 **일반적으로** 물리 주소와 다르다",
      narration: "IOMMU가 꺼져 있고 호스트 브리지가 오프셋도 더하지 않으면 DMA 주소가 물리 주소와 우연히 맞는다. 커널 문서는 일반적으로 같지 않다고 적는다.",
      mentions: ["DMA 주소", "일반적으로"],
    },
    {
      label: "mlock",
      title: "mlock만으로는 모자란다",
      subtitle: "막는 것은 스왑뿐이다",
      diagram: {
        nodes: [say("myth", "mlock", "스왑만 막음", 0, 0, "warn"), say("fact", "장치용 고정", "이주도 막음", 1, 1, "accent")],
        edges: [{ from: "myth", to: "fact" }],
        highlight: ["fact"],
      },
      takeaway: "**mlock**이 아니라 **장치용 고정**이 필요하다",
      narration: "이주와 압축은 잠긴 페이지에도 일어난다. mlock만 걸고 넘기지 말고 장치가 쓰는 곳에는 장치용 고정이 따로 있어야 한다.",
      mentions: ["mlock", "장치용 고정"],
    },
    {
      label: "공짜",
      title: "고정은 공짜가 아니다",
      subtitle: "시간과 메모리를 낸다",
      diagram: {
        nodes: [say("myth", "고정", "공짜?", 0, 0, "warn"), say("t", "시간", "칸 수에 비례", 0, 1, "accent"), say("m", "메모리", "커널 몫에서 빠짐", 1, 1, "accent")],
        edges: [{ from: "myth", to: "t" }, { from: "myth", to: "m" }],
        highlight: ["t", "m"],
      },
      takeaway: "**고정**은 **시간**과 **메모리**를 낸다",
      narration: "고정 시간은 칸 수에 비례하고 묶인 만큼은 커널 몫에서 빠진다. 한 번 등록해 놓고 오래 쓰는 구조가 많은 것도 이 값 때문이다.",
      mentions: ["고정", "시간", "메모리"],
    },
    {
      label: "큰 것",
      title: "큰 페이지면 늘 빠른 것은 아니다",
      subtitle: "예약과 장치 단위를 함께 본다",
      diagram: {
        nodes: [say("myth", "큰 페이지", "늘 빠르다?", 0, 0, "warn"), say("r", "예약 비용", "연속한 메모리", 0, 1, "accent"), say("u", "장치 단위", "장치 문서 확인", 1, 1, "accent")],
        edges: [{ from: "myth", to: "r" }, { from: "myth", to: "u" }],
        highlight: ["r", "u"],
      },
      takeaway: "**큰 페이지**는 **예약 비용**과 **장치 단위**를 본다",
      narration: "큰 페이지는 예약 비용이 들고 장치 단위가 따로라서 장치 문서와 함께 읽어야 한다.",
      mentions: ["큰 페이지", "예약 비용", "장치 단위"],
    },
  ],
};
