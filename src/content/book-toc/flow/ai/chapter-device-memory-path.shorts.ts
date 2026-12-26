import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(2권 2부 38장 device-memory-path, 장치가 메모리와 데이터를 주고받는 길) 흐름. 부 층의 38장 칸(C0·R1)의 확대다: zoom.origin (66, 99).
 * 장면 i ↔ 본문 절: 7.1 device-addresses-and-pinning, 7.2 pcie-packets-and-links, 7.3 pcie-bar-mmio-dma,
 * 7.4 iommu-acs-and-device-isolation, 7.5 rdma-verbs-queues-and-doorbells, 7.6 gpudirect-rdma-address-path,
 * 7.7 device-io-path-diagnostics (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글의 값이며 설명용 가정 또는 그 가정에서 한 계산이다. 절마다 사례가 달라 주인공은 "버퍼 하나"로 묶는다.
 */
const ZOOM = { path: ["2권 추론", "GPU 여러 장", "장치 길"], origin: { x: 66, y: 99 } } as const;

/** 칸 = 본문 절 글 하나. 자리는 모든 장면에서 같고(글 큰 그림이 확대하는 무대 틀), 역할 문구만 켜진 장면에서 바뀐다. */
const CELLS = [
  { id: "c1", label: "세 주소", role: "장치의 주소", x: C[1], y: R[0] },
  { id: "c2", label: "PCIe 패킷", role: "길과 속도", x: C[1], y: R[1] },
  { id: "c3", label: "BAR·DMA", role: "창과 직접 쓰기", x: C[0], y: R[1] },
  { id: "c4", label: "IOMMU·ACS", role: "검사와 꺾임", x: C[0], y: R[2] },
  { id: "c5", label: "큐·초인종", role: "일 맡기기", x: C[1], y: R[2] },
  { id: "c6", label: "GPUDirect", role: "GPU 메모리", x: C[1], y: R[3] },
  { id: "c7", label: "느린 길 찾기", role: "구간별 확인", x: C[0], y: R[3] },
] as const;

/** 주인공은 위 층의 요청과 같은 자리(C0·R0)다. active는 켜진 칸 번호(0부터), value는 그 칸의 값. */
function diagram(label: string, role: string, active: number | null, value?: string): ShortScene["diagram"] {
  const req: ShortNode = { id: "req", label, role, x: C[0], y: R[0], tone: "accent" };
  const cells: ShortNode[] = CELLS.map((cell, i) => ({ ...cell, role: i === active && value ? value : cell.role, tone: i === active ? "accent" : "muted" }));
  if (active === null) return { nodes: [req, ...cells], zoom: ZOOM, highlight: ["req"] };
  const from = active === 0 ? "req" : CELLS[active - 1].id;
  const to = CELLS[active].id;
  return { nodes: [req, ...cells], edges: [{ from, to }], pulses: [{ from, to, kind: "request" }], zoom: ZOOM, highlight: [to] };
}

export const DEVICE_MEMORY_PATH_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-device-path",
  tag: "38장 장치 길",
  question: "버퍼는 어떤 길로 NIC에 갈까?",
  scenes: [
    {
      label: "출발",
      title: "요청의 계산에 쓰는 값은 메모리와 장치 사이를 오간다",
      subtitle: "장의 흐름: 버퍼가 지나는 길",
      diagram: diagram("요청 하나", "계산에 쓸 버퍼", null),
      takeaway: "**요청 하나**의 값이 담긴 버퍼를 일곱 칸에서 따라간다",
      narration: "여러 서버가 요청 하나를 나눠 계산하면 값이 담긴 버퍼가 NIC를 거쳐 오간다. 주소를 가르는 데서 시작해 패킷, 장치의 직접 읽기와 쓰기, 검사, 큐, GPU 메모리를 거쳐 느려진 곳을 찾는 데까지 간다.",
      mentions: ["요청 하나", "버퍼"],
    },
    {
      label: "세 주소",
      title: "같은 버퍼를 세 주소로 부르고 장치가 쓰기 전에 고정한다",
      subtitle: "7.1절 · 가상·물리·버스 주소",
      diagram: diagram("버퍼 하나", "1GiB를 등록", 0, "262,144→512칸"),
      takeaway: "**버퍼 하나**를 큰 페이지로 고정하면 칸이 크게 준다",
      narration: "프로그램과 NIC는 버퍼 하나를 서로 다른 주소로 부른다. 페이지가 옮겨지면 장치는 모르므로 고정해야 하는데, 1GiB를 4KiB 대신 2MiB 페이지로 묶으면 칸이 262,144칸에서 512칸으로 준다. 설명용 가정이다. 세 주소를 알아야 다음 칸의 패킷이 읽힌다.",
      mentions: ["버퍼 하나", "세 주소", "262,144", "512칸"],
    },
    {
      label: "PCIe 패킷",
      title: "장치 주소를 실은 작은 패킷이 나무 모양의 길을 지난다",
      subtitle: "7.2절 · 패킷 · 나무 · 처리량",
      diagram: diagram("버퍼 하나", "패킷으로 나뉨", 1, "31.5→28.8GB/s"),
      takeaway: "**PCIe 패킷**의 덧붙임 때문에 31.5GB/s는 다 쓰지 못한다",
      narration: "버퍼 하나는 작은 조각으로 잘려 PCIe 패킷에 실린다. 4세대 x16의 표 값은 31.5GB/s이고, 덧붙임 24바이트와 값 256바이트를 가정하면 약 28.8GB/s가 남는다. 누가 이 패킷을 내는지는 다음 칸의 몫이다.",
      mentions: ["버퍼 하나", "PCIe 패킷", "31.5", "28.8GB/s"],
    },
    {
      label: "BAR·DMA",
      title: "CPU는 창으로 장치를 부르고 장치는 DMA로 메모리를 옮긴다",
      subtitle: "7.3절 · BAR · MMIO · DMA",
      diagram: diagram("버퍼 하나", "장치가 옮김", 2, "224MiB씩 5조각"),
      takeaway: "**BAR·DMA**는 방향이 다른 두 길이고 창은 크기가 정해져 있다",
      narration: "CPU가 장치의 레지스터에 말을 거는 길이 BAR와 MMIO이고, 장치가 버퍼 하나를 직접 읽고 쓰는 길이 DMA다. GPU의 창이 256MiB에서 32MiB를 예약하고 224MiB만 남는다면 1GiB는 5조각으로 나눠 붙여야 한다(가정).",
      mentions: ["버퍼 하나", "BAR·DMA", "224MiB", "5조각"],
    },
    {
      label: "IOMMU·ACS",
      title: "장치가 낸 주소는 문지기를 거치거나 스위치에서 꺾인다",
      subtitle: "7.4절 · IOMMU · ACS · P2P",
      diagram: diagram("버퍼 하나", "검사를 받음", 3, "합 100→50GB/s"),
      takeaway: "**IOMMU·ACS**를 켜면 격리를 얻고 지름길을 잃는다",
      narration: "장치가 버퍼 하나에 쓸 때 IOMMU는 주소를 검사하고 바꾼다. 같은 스위치 아래에서 꺾인 패킷은 그 검사를 지나지 않는데, ACS를 켜면 위로 올려 보내므로 동시에 하는 P2P 두 건의 합은 가정한 100GB/s에서 50GB/s로 준다.",
      mentions: ["버퍼 하나", "IOMMU·ACS", "100", "50GB/s"],
    },
    {
      label: "큐·초인종",
      title: "큐에 요청을 적고 초인종을 누르면 NIC가 직접 가져간다",
      subtitle: "7.5절 · RDMA 쓰기 한 번",
      diagram: diagram("버퍼 하나", "등록해 둠", 4, "4KiB가 패킷 4개"),
      takeaway: "**큐·초인종**으로 커널을 건너뛰고 NIC에 일을 맡긴다",
      narration: "버퍼 하나를 한 번 등록해 두면 보낼 때는 큐 칸에 요청을 적고 초인종을 누른다. NIC가 칸과 데이터를 DMA로 읽어 가며, 경로 MTU를 1KiB로 잡으면 4KiB 쓰기는 패킷 4개가 된다(가정).",
      mentions: ["버퍼 하나", "큐·초인종", "4KiB", "패킷 4개"],
    },
    {
      label: "GPUDirect",
      title: "NIC의 주소표에 GPU 메모리를 가리키는 주소를 넣는다",
      subtitle: "7.6절 · NIC가 GPU 메모리에 쓰기",
      diagram: diagram("버퍼 하나", "GPU에 있음", 5, "항목 16,384개"),
      takeaway: "**GPUDirect**는 RAM을 거치던 복사 두 번을 없애려 한다",
      narration: "버퍼 하나가 GPU 메모리에 있으면 RAM으로 옮겨 보내고 받은 뒤 다시 옮겨야 한다. GPUDirect는 NIC 주소표에 GPU 창의 주소를 넣으며, 1GiB를 64KiB 페이지로 세면 항목이 16,384개다.",
      mentions: ["버퍼 하나", "GPUDirect", "16,384"],
    },
    {
      label: "느린 길 찾기",
      title: "오류 없이 느리면 아래 구간부터 정상인 값을 읽어 올라간다",
      subtitle: "7.7절 · 꺾인 곳 찾기",
      diagram: diagram("버퍼 하나", "느리게 도착", 6, "50 중 27.5GB/s"),
      takeaway: "**느린 길 찾기**는 링크에서 시작해 라이브러리 로그로 끝난다",
      narration: "버퍼 하나가 도착은 하는데 오류 없이 느릴 수 있다. NIC의 한 방향 속도를 50GB/s로 잡았는데 27.5GB/s가 나오면(가정) 링크 폭, 배치, 문지기, 직접 길, 라이브러리의 선택 순으로 좁히는 것이 느린 길 찾기다.",
      mentions: ["버퍼 하나", "느린 길 찾기", "50", "27.5GB/s"],
    },
  ],
};
