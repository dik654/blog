// 장면 1 overview, 2 address-table, 3 legacy-chain, 4 dmabuf-path, 5 two-paths, 6 worked-example,
// 7 lifetime, 8 direction-order, 9 check-path, 10 support-scope, 11 breaks
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/gpudirect-rdma-address-path(7장 장치 길, 7.6). 장 그림의 "GPUDirect" 칸(C1·R3)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(11개, 순서 그대로): 위 주석의 목록과 같다.
 * 주인공 "버퍼 하나"(분홍, C0·R0)는 장 그림과 같은 이름·자리이고, 이 글에서는 GPU 메모리의 1GiB 텐서다.
 * 숫자는 모두 글에 있는 값이며 64KiB 페이지·16GiB 창은 설명용 가정이다.
 */
const ZOOM = { path: ["GPU 여러 장", "장치 길", "GPUDirect"], origin: { x: 222, y: 247 } } as const;

type Box = readonly [label: string, role: string, x: number, y: number];
const BOX = {
  req: ["버퍼 하나", "", C[0], R[0]],
  ram: ["RAM", "", C[1], R[0]],
  drv: ["GPU 드라이버", "", C[0], R[1]],
  core: ["RDMA 코어", "", C[1], R[1]],
  win: ["GPU 창", "", C[0], R[2]],
  nic: ["NIC", "", C[1], R[2]],
  old: ["옛 길", "", C[0], R[3]],
  calc: ["1GiB 버퍼", "", C[0], R[3]],
  kernel: ["GPU 커널", "", C[0], R[3]],
  test: ["대역폭 시험", "", C[0], R[3]],
  docs: ["지원 문서", "", C[0], R[3]],
  iommu: ["IOMMU·ACS", "", C[1], R[3]],
} satisfies Record<string, Box>;
type Id = keyof typeof BOX;
type Item = readonly [id: Id, role: string, tone?: ShortNode["tone"]];
type Link = readonly [from: Id, to: Id, label?: string];

function diagram(items: readonly Item[], edges: readonly Link[], pulse: Link, highlight: readonly Id[]): ShortScene["diagram"] {
  const nodes: ShortNode[] = items.map(([id, role, tone]) => {
    const [label, , x, y] = BOX[id];
    return { id, label, role, x, y, tone: id === "req" && !tone ? "accent" : (tone ?? (highlight.includes(id) ? "accent" : "base")) };
  });
  return {
    nodes,
    edges: edges.map(([from, to, label]) => ({ from, to, label })),
    pulses: [{ from: pulse[0], to: pulse[1], kind: "payload" }],
    highlight,
    zoom: ZOOM,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-gdr-path",
  tag: "GPUDirect RDMA",
  question: "NIC는 GPU에 어떻게 쓸까?",
  scenes: [
    {
      label: "복사 두 번",
      title: "GPU 버퍼를 RAM으로 돌면 복사가 두 번 더 든다",
      subtitle: "1절 · 없애려는 것",
      diagram: diagram(
        [["req", "GPU의 1GiB"], ["ram", "거쳐 가는 곳", "warn"], ["nic", "RAM에서 읽음"]],
        [["req", "ram"]],
        ["req", "ram"],
        ["ram"],
      ),
      takeaway: "보낼 때와 받은 뒤의 **RAM 복사**가 없애려는 대상이다",
      narration: "버퍼 하나가 GPU 메모리에 있는데 NIC가 RAM만 읽는다면, 보내기 전에 RAM으로 복사하고 받은 뒤에는 다시 GPU로 복사해야 한다.",
      mentions: ["버퍼 하나", "RAM", "NIC"],
    },
    {
      label: "주소표",
      title: "NIC 주소표에 GPU 창의 주소를 넣는다",
      subtitle: "2절 · 새 프로토콜은 없다",
      diagram: diagram(
        [["req", "GPU의 1GiB"], ["ram", "거치지 않음", "muted"], ["win", "BAR1 매핑"], ["nic", "주소표"]],
        [["nic", "win"]],
        ["nic", "win"],
        ["win", "nic"],
      ),
      takeaway: "달라지는 것은 **주소표의 값** 하나다",
      narration: "드라이버가 요청받은 범위를 GPU 창(BAR1)에 매핑해 두면, NIC는 그 창 안의 주소로 평범한 PCIe 메모리 쓰기를 낸다.",
      mentions: ["GPU 창", "NIC"],
    },
    {
      label: "옛 길",
      title: "옛 길은 주인을 찾고 고정해 주소를 받는다",
      subtitle: "3절 · nvidia-peermem",
      diagram: diagram(
        [["req", "주소 V"], ["drv", "창에 고정"], ["core", "주인을 묻다"], ["win", "BAR1 매핑"], ["nic", "주소표"]],
        [["core", "drv"], ["drv", "win"], ["core", "nic"]],
        ["drv", "win"],
        ["drv", "core"],
      ),
      takeaway: "**RDMA 코어**가 주인을 물은 뒤에야 고정이 일어난다",
      narration: "프로그램이 아는 것은 주소 V뿐이다. RDMA 코어가 주인을 묻고 GPU 드라이버가 범위를 창에 고정한 다음, 버스 주소가 NIC의 주소표로 간다.",
      mentions: ["RDMA 코어", "GPU 드라이버", "주소 V"],
    },
    {
      label: "새 길",
      title: "새 길은 주소 대신 파일 기술자를 넘긴다",
      subtitle: "4절 · DMA-BUF",
      diagram: diagram(
        [["req", "fd로 바뀜"], ["drv", "fd를 내줌"], ["core", "fd를 받음"], ["win", "BAR1 매핑"], ["nic", "주소표"]],
        [["drv", "core", "fd"], ["core", "nic"]],
        ["drv", "core"],
        ["core"],
      ),
      takeaway: "RDMA 코어는 주소를 풀지 않고 **fd**를 받는다",
      narration: "GPU 드라이버가 그 범위를 가리키는 파일 기술자(fd)를 내주고, RDMA 코어는 그 fd로 등록해 같은 주소표에 이른다.",
      mentions: ["GPU 드라이버", "RDMA 코어", "fd"],
    },
    {
      label: "두 길 비교",
      title: "지원되면 NVIDIA는 새 길을 권한다",
      subtitle: "5절 · 요건 비교",
      diagram: diagram(
        [["req", "주소 V"], ["drv", "오픈 모듈"], ["core", "DMA-BUF"], ["win", "BAR1 매핑"], ["nic", "주소표"], ["old", "OFED 필수", "muted"]],
        [["drv", "core"], ["core", "nic"]],
        ["drv", "core"],
        ["old", "core"],
      ),
      takeaway: "**옛 길**은 OFED, 새 길은 오픈 모듈과 커널 5.12가 조건이다",
      narration: "옛 길은 MLNX_OFED나 DOCA-OFED가 있어야 하고, 새 길 DMA-BUF는 오픈 모듈과 CUDA 11.7, 리눅스 5.12 이상이 요건이다.",
      mentions: ["옛 길", "DMA-BUF", "오픈 모듈"],
    },
    {
      label: "크기 계산",
      title: "1GiB는 주소표 항목 16,384개가 된다",
      subtitle: "6절 · 64KiB 페이지(가정)",
      diagram: diagram(
        [["req", "1GiB를 등록"], ["win", "16GiB(가정)"], ["nic", "16,384항목"], ["calc", "창에 16개"]],
        [["nic", "win"]],
        ["nic", "win"],
        ["nic", "calc"],
      ),
      takeaway: "**16GiB 창**에는 1GiB 버퍼가 16개까지 들어간다(가정)",
      narration: "64KiB 페이지라면 1GiB 버퍼는 주소표에 16,384항목을 만든다. 16GiB 창에는 같은 1GiB 버퍼를 16개까지 고정한다(가정).",
      mentions: ["1GiB 버퍼", "16,384", "16GiB"],
    },
    {
      label: "먼저 풀림",
      title: "메모리가 먼저 풀리면 등록을 무효로 해야 한다",
      subtitle: "7절 · 수명",
      diagram: diagram(
        [["req", "먼저 풀림", "warn"], ["drv", "해제 알림"], ["core", "매핑 버림"], ["nic", "항목 무효", "warn"]],
        [["drv", "core"], ["core", "nic"]],
        ["drv", "core"],
        ["drv", "core"],
      ),
      takeaway: "프로그램은 **등록부터 해제**하고 메모리를 푼다",
      narration: "버퍼 하나가 먼저 풀리면 NIC의 항목은 없는 메모리를 가리킨다. peermem은 해제 콜백으로, DMA-BUF는 dma-buf 알림으로 GPU 드라이버 쪽의 매핑을 끊는다.",
      mentions: ["버퍼 하나", "GPU 드라이버", "NIC"],
    },
    {
      label: "방향·순서",
      title: "NIC가 썼다고 GPU 커널이 바로 보는 것은 아니다",
      subtitle: "8절 · 보내기와 받기",
      diagram: diagram(
        [["req", "받는 버퍼"], ["win", "값이 도착"], ["nic", "직접 읽기"], ["kernel", "언제 보나", "warn"]],
        [["nic", "win"], ["win", "kernel"]],
        ["nic", "win"],
        ["kernel"],
      ),
      takeaway: "받는 쪽은 **쓰기 순서 속성**을 조회해 맞춘다",
      narration: "보낼 때 NIC가 직접 읽을지는 설정이 정하고, 받을 때는 도착한 값을 GPU 커널이 언제 일관되게 보는지가 따로 남는다.",
      mentions: ["NIC", "GPU 커널"],
    },
    {
      label: "확인",
      title: "등록이 되어도 빨라졌다는 증거는 아니다",
      subtitle: "9절 · 측정으로 본다",
      diagram: diagram(
        [["req", "GPU 메모리"], ["win", "BAR1 매핑"], ["nic", "보내는 중"], ["test", "호스트와 비교"]],
        [["nic", "win"], ["win", "test"]],
        ["win", "test"],
        ["test"],
      ),
      takeaway: "**대역폭 시험**으로 GPU와 호스트 결과를 견준다",
      narration: "대역폭 시험인 ib_write_bw를 GPU 메모리와 호스트 메모리에서 각각 실행해 결과를 비교한다. 라이브러리가 실제로 어떤 경로를 골랐는지는 시작 로그와 함께 확인한다.",
      mentions: ["대역폭 시험", "GPU 메모리"],
    },
    {
      label: "지원 범위",
      title: "문서마다 적힌 GPU 범위가 다르다",
      subtitle: "10절 · IOMMU도 조건",
      diagram: diagram(
        [["req", "내 GPU는?"], ["win", "BAR1 매핑"], ["nic", "주소표"], ["docs", "범위가 다름", "warn"], ["iommu", "끄거나 통과"]],
        [["nic", "win"]],
        ["nic", "win"],
        ["docs", "iommu"],
      ),
      takeaway: "목록에 없으면 **지원을 가정하지 않고** 재 본다",
      narration: "지원 문서마다 GPU 조건이 다르게 적혀 있다. IOMMU·ACS 가운데 IOMMU는 RDMA 문서가 끄거나 통과 변환으로 두라고 한다.",
      mentions: ["지원 문서", "IOMMU"],
    },
    {
      label: "깨지는 곳",
      title: "실패하거나 조용히 느려지는 곳이 있다",
      subtitle: "11절 · 일곱 가지",
      diagram: diagram(
        [["req", "창보다 크면", "warn"], ["win", "등록 실패", "warn"], ["nic", "길이 꺾임", "warn"], ["iommu", "변환·ACS", "warn"]],
        [["nic", "win"], ["nic", "iommu"]],
        ["iommu", "nic"],
        ["iommu", "win"],
      ),
      takeaway: "**조용히 느려지는** 모양은 다음 글의 확인표로 가린다",
      narration: "버퍼 하나가 창보다 크면 등록이 실패하고, IOMMU·ACS 설정이나 GPU와 NIC의 배치가 어긋나면 직접 길이 막히거나 느려진다.",
      mentions: ["버퍼 하나", "IOMMU·ACS", "NIC"],
    },
  ],
};
