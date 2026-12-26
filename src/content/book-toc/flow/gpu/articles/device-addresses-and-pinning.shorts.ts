// 장면 1 overview, 장면 2 virtual-physical, 장면 3 bus-address, 장면 4 movement, 장면 5 pinning, 장면 6 count, 장면 7 huge-pages, 장면 8 check, 장면 9 misconceptions
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/device-addresses-and-pinning. 장 흐름(chapter:device-memory-path)의 "세 주소" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(9개, 순서 그대로): 위 주석의 목록과 같다. 장 계약은 .ops-logs/flow_ch38_contract.md의 1번.
 * 주인공 "버퍼 하나"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있다. 숫자는 모두 글에 있는 값이고 설명용 가정이다.
 */
const ZOOM = { path: ["2권 추론", "장치 길", "세 주소"], origin: { x: 222, y: 25 } } as const;

const req = (role: string): ShortNode => ({ id: "req", label: "버퍼 하나", role, x: C[0], y: R[0], tone: "accent" });
const ram = (role: string, tone: ShortNode["tone"] = "store"): ShortNode => ({ id: "ram", label: "메모리", role, x: C[1], y: R[0], tone });
const nic = (role: string, tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "nic", label: "NIC", role, x: C[0], y: R[1], tone });
const xlate: ShortNode = { id: "xlate", label: "변환기", role: "Z를 Y로 바꿈", x: C[1], y: R[1], tone: "base" };
const pin: ShortNode = { id: "pin", label: "고정", role: "Y를 제자리에", x: C[1], y: R[2], tone: "accent" };
const at = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id, label, role, x, y, tone });

const PATH = [
  { from: "nic", to: "xlate", label: "Z" },
  { from: "xlate", to: "ram", label: "Y", labelSide: "flip" as const },
];
const PINNED = [...PATH, { from: "pin", to: "xlate", label: "묶음" }];
const DMA: NonNullable<ShortScene["diagram"]["pulses"]> = [{ from: "nic", to: "xlate", kind: "payload" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dev-address",
  tag: "세 주소",
  question: "버퍼를 무슨 주소로 넘길까?",
  scenes: [
    {
      label: "등록",
      title: "1GiB 등록이 느리거나 실패한다",
      subtitle: "1절 · 한 서버의 가정 장면",
      diagram: {
        nodes: [req("1GiB를 등록"), ram("버퍼가 있는 곳"), nic("느리거나 실패", "warn")],
        edges: [{ from: "req", to: "nic", label: "등록" }],
        pulses: [{ from: "req", to: "nic", kind: "request" }],
        zoom: ZOOM,
        highlight: ["nic"],
      },
      takeaway: "**버퍼 하나**를 NIC에 등록했더니 느리거나 실패한다",
      narration: "1GiB짜리 버퍼 하나를 NIC에 등록하는데 어떤 서버는 유독 느리고 어떤 서버는 실패한다(설명용 가정). 같은 메모리를 프로그램과 NIC가 서로 다른 주소로 부른다는 데서 이유를 찾는다.",
      mentions: ["버퍼 하나", "NIC", "메모리"],
    },
    {
      label: "가상·물리",
      title: "프로그램의 X를 CPU가 자리 Y로 바꾼다",
      subtitle: "2절 · 가상 주소와 물리 주소",
      diagram: {
        nodes: [req("buf = X"), ram("물리 주소 Y"), nic("아직 대기", "muted")],
        edges: [{ from: "req", to: "ram" }],
        pulses: [{ from: "req", to: "ram", kind: "request" }],
        marks: [{ x: 144, y: 62, text: "CPU 변환표", tone: "muted", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["ram"],
      },
      takeaway: "**CPU 변환표**가 X를 물리 주소 Y로 바꾼다",
      narration: "프로그램은 버퍼 하나를 가상 주소 X로 알고, CPU는 CPU 변환표를 보며 X를 메모리 칩 위의 자리 Y로 바꾼다. NIC는 아직 이 표를 쓰지 않는다.",
      mentions: ["버퍼 하나", "CPU 변환표", "메모리", "NIC"],
    },
    {
      label: "버스",
      title: "NIC는 버스 주소 Z로 메모리를 부른다",
      subtitle: "3절 · 장치가 쓰는 세 번째 주소",
      diagram: {
        nodes: [req("buf = X"), ram("물리 주소 Y"), nic("버스 주소 Z"), xlate],
        edges: PATH,
        pulses: DMA,
        zoom: ZOOM,
        highlight: ["xlate"],
      },
      takeaway: "**변환기**가 NIC의 Z를 Y로 바꾼다",
      narration: "NIC는 CPU의 변환표를 거치지 않고 버스 주소 Z를 싣는다. 변환기가 Z를 Y로 바꿔 같은 메모리에 닿게 하는데, 변환기는 IOMMU이거나 호스트 브리지다. 일반적으로 Z와 Y는 다르다.",
      mentions: ["NIC", "변환기", "메모리", "Z", "Y"],
    },
    {
      label: "이주",
      title: "페이지가 옮겨져도 NIC는 모른다",
      subtitle: "4절 · 옛 주소에 계속 쓴다",
      diagram: {
        nodes: [req("buf = X"), ram("Y가 비워짐", "warn"), nic("옛 Z에 씀", "warn"), xlate, at("moved", "새 자리", "Y′로 이주", C[1], R[2], "warn")],
        edges: PATH,
        pulses: DMA,
        zoom: ZOOM,
        highlight: ["moved"],
      },
      takeaway: "**새 자리**로 옮겨지면 NIC의 쓰기가 엉뚱한 데 간다",
      narration: "커널이 페이지를 새 자리로 옮기면 프로그램은 표가 고쳐져 모른 채 지나가지만, NIC는 옛 Z에 계속 쓴다. 오류 메시지도 없이 다른 쓰임의 메모리가 손상될 수 있다.",
      mentions: ["새 자리", "NIC", "메모리"],
    },
    {
      label: "고정",
      title: "장치에 주소를 주기 전에 고정한다",
      subtitle: "5절 · 값은 시간과 메모리",
      diagram: {
        nodes: [req("buf = X"), ram("Y가 제자리"), nic("Z에 씀"), xlate, pin],
        edges: PINNED,
        pulses: DMA,
        zoom: ZOOM,
        highlight: ["pin"],
      },
      takeaway: "**고정**하면 Y가 안 움직여 Z가 계속 맞는다",
      narration: "드라이버가 페이지를 고정하면 커널이 옮기거나 내보내지 못해 NIC가 받은 Z는 등록이 풀릴 때까지 같은 Y를 가리킨다. 대신 고정하는 시간과 회수할 수 없는 메모리가 든다.",
      mentions: ["고정", "NIC", "메모리", "Z", "Y"],
    },
    {
      label: "칸 수",
      title: "1GiB는 262,144칸이거나 512칸이다",
      subtitle: "6절 · 페이지 크기로 나눠 세기",
      diagram: {
        nodes: [req("1GiB"), ram("Y가 제자리"), nic("Z에 씀"), xlate, pin, at("small", "4KiB 페이지", "262,144칸", C[0], R[3], "base"), at("big", "2MiB 페이지", "512칸", C[1], R[3])],
        edges: [...PINNED, { from: "pin", to: "big" }, { from: "pin", to: "small" }],
        pulses: DMA,
        zoom: ZOOM,
        highlight: ["small", "big"],
      },
      takeaway: "**2MiB 페이지**로 묶으면 칸이 512배 줄어든다",
      narration: "고정은 페이지마다 한다. 1GiB를 4KiB 페이지로 세면 262,144칸이고 2MiB 페이지로 세면 512칸이어서, 고정 횟수와 NIC 변환 항목이 함께 줄어든다(가정). 메모리를 묶는 일의 규모가 이 칸 수다.",
      mentions: ["4KiB 페이지", "2MiB 페이지", "262,144", "512칸", "NIC", "메모리"],
    },
    {
      label: "큰 페이지",
      title: "큰 페이지는 예약이 들고 장치 단위도 따로다",
      subtitle: "7절 · 줄어드는 칸의 값",
      diagram: {
        nodes: [req("1GiB"), ram("Y가 제자리"), nic("Z에 씀"), xlate, pin, at("rsv", "예약", "미리 떼어 둠", C[0], R[2], "warn"), at("big", "큰 페이지", "2MiB로 512칸", C[1], R[3], "base"), at("gpu", "GPU 64KB", "16,384칸", C[0], R[3])],
        edges: [...PINNED, { from: "rsv", to: "big" }],
        pulses: DMA,
        zoom: ZOOM,
        highlight: ["rsv", "gpu"],
      },
      takeaway: "**큰 페이지**는 공짜가 아니라 **예약**을 치른다",
      narration: "큰 페이지는 연속한 물리 메모리를 미리 예약해 두고 쓰며, 예약한 몫은 일반 용도로 못 쓴다. 장치 쪽 단위는 따로 정해져서 GPU 64KB 단위로 세면 1GiB가 16,384칸이다.",
      mentions: ["큰 페이지", "예약", "GPU 64KB", "16,384", "메모리"],
    },
    {
      label: "점검",
      title: "한도와 묶인 양은 서버에서 읽는다",
      subtitle: "8절 · 읽기 전용 확인",
      diagram: {
        nodes: [req("1GiB"), ram("Y가 제자리"), nic("Z에 씀"), xlate, pin, at("lim", "ulimit -l", "잠금 한도", C[0], R[2]), at("vm", "vmstat", "누적 고정 수", C[0], R[3])],
        edges: PINNED,
        pulses: DMA,
        zoom: ZOOM,
        highlight: ["lim", "vm"],
      },
      takeaway: "**ulimit -l**로 한도를, **vmstat**으로 묶인 몫을 본다",
      narration: "ulimit -l은 이 셸이 잠글 수 있는 메모리 한도이고, /proc/vmstat의 고정 수에서 푼 수를 뺀 차이가 묶인 몫의 척도다. 차이가 계속 벌어지면 풀지 않는 등록이 쌓이는 중이다.",
      mentions: ["ulimit -l", "vmstat", "메모리"],
    },
    {
      label: "오해",
      title: "mlock도 큰 페이지도 만능이 아니다",
      subtitle: "9절 · 흔한 오해 넷",
      diagram: {
        nodes: [req("1GiB"), ram("Y가 제자리"), nic("Z에 씀"), xlate, pin, at("ml", "mlock", "스왑만 막음", C[0], R[2], "warn"), at("big", "큰 페이지", "늘 빠르진 않다", C[1], R[3], "warn")],
        edges: PINNED,
        pulses: DMA,
        zoom: ZOOM,
        highlight: ["ml", "big"],
      },
      takeaway: "장치용 **고정**은 **mlock**과 다른 표시다",
      narration: "DMA 주소가 곧 물리 주소라는 말, mlock이면 충분하다는 말, 고정은 공짜라는 말, 큰 페이지면 늘 빠르다는 말은 모두 조건을 빠뜨린다. 장치가 쓰는 메모리에는 장치용 고정이 따로 필요하다.",
      mentions: ["mlock", "큰 페이지", "고정", "메모리"],
    },
  ],
};
