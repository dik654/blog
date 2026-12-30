// 장면 1 overview, 장면 2 queue-layout, 장면 3 doorbell, 장면 4 worked-example, 장면 5 receiver-silent,
// 장면 6 kernel-boundary, 장면 7 register-cost, 장면 8 same-shape, 장면 9 polling-cost, 장면 10 breaks
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: hw/rdma-verbs-queues-and-doorbells. 7장 장 흐름의 "큐·초인종" 칸(C1·R2)을 확대한 그림이다.
 * 주인공 "버퍼 하나"(id req, 분홍, C0·R0, 속이 빈 원)는 장 층과 같고, 이 글에서는 4KiB RDMA 쓰기 한 번이다.
 * 숫자는 모두 글에 있는 값이며 설명용 가정과 그 계산이다. 상자 자리는 모든 장면에서 같다.
 */
const ZOOM = { path: ["2권 추론", "장치 길", "큐·초인종"], origin: { x: 222, y: 173 } } as const;

const SLOT = {
  req: { label: "버퍼 하나", x: C[0], y: R[0] },
  sq: { label: "송신 큐", x: C[1], y: R[0] },
  cpu: { label: "내 코어", x: C[0], y: R[1] },
  nic: { label: "내 NIC", x: C[1], y: R[1] },
  cq: { label: "완료 큐", x: C[0], y: R[2] },
  peer: { label: "상대 NIC", x: C[1], y: R[2] },
  kern: { label: "커널", x: C[0], y: R[3] },
  pram: { label: "상대 RAM", x: C[1], y: R[3] },
} as const;

type Id = keyof typeof SLOT;
type Cell = readonly [id: Id, role: string, tone?: ShortNode["tone"]];

/** 앞 장면에서 나온 상자는 그대로 두고 역할과 색만 바꾼다. */
function diagram(cells: readonly Cell[], links: readonly (readonly [Id, Id])[], dot: readonly [Id, Id] | null, highlight: readonly Id[], note?: string): ShortScene["diagram"] {
  return {
    nodes: cells.map(([id, role, tone]) => ({ id, role, ...SLOT[id], tone: tone ?? (id === "req" ? "accent" : "base") })),
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: dot ? [{ from: dot[0], to: dot[1], kind: "request" }] : [],
    marks: note ? [{ x: 144, y: 247, text: note, anchor: "middle" }] : [],
    zoom: ZOOM,
    highlight,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rdma-verbs",
  tag: "RDMA 쓰기",
  question: "버퍼는 누가 옮길까?",
  scenes: [
    {
      label: "코어 100%",
      title: "4KiB를 보내는데 코어 하나가 100%다",
      subtitle: "1절 · 옮기는 것은 NIC",
      diagram: diagram([["req", "4KiB 쓰기"], ["cpu", "100%", "warn"], ["nic", "옮기는 일"]], [["req", "nic"]], ["req", "nic"], ["cpu", "nic"]),
      takeaway: "**버퍼 하나**를 옮기는 것은 내 NIC다",
      narration: "내 NIC가 버퍼 하나에 든 데이터를 상대 서버에 쓴다고 가정하자. 데이터는 내 NIC가 옮기는데 왜 내 코어 사용률도 100%가 될까?",
      mentions: ["버퍼 하나", "내 NIC", "내 코어", "100%"],
    },
    {
      label: "칸 적기",
      title: "요청은 RAM의 큐에 칸 하나로 적는다",
      subtitle: "2절 · 송신 큐와 완료 큐",
      diagram: diagram([["req", "주소와 키"], ["sq", "칸 = 요청"], ["cpu", "칸을 적음"], ["nic", "대기"], ["cq", "결과 자리", "store"]], [["req", "sq"]], ["req", "sq"], ["sq", "cq"]),
      takeaway: "요청 하나는 **송신 큐**의 칸 하나다",
      narration: "버퍼 하나의 주소와 키를 송신 큐의 칸에 적는다. 끝난 결과가 올 완료 큐도 RAM에 있다.",
      mentions: ["버퍼 하나", "송신 큐", "완료 큐"],
    },
    {
      label: "초인종",
      title: "칸이 다 보인 뒤 초인종을 한 번 누른다",
      subtitle: "3절 · MMIO 쓰기 한 번",
      diagram: diagram([["req", "주소와 키"], ["sq", "배리어 뒤"], ["cpu", "초인종", "accent"], ["nic", "칸을 읽음", "accent"], ["cq", "결과 자리", "store"]], [["cpu", "nic"], ["sq", "nic"]], ["cpu", "nic"], ["cpu", "nic"]),
      takeaway: "**초인종**이 울리면 내 NIC가 칸을 가져간다",
      narration: "배리어로 송신 큐의 칸이 먼저 보이게 한 뒤 내 코어가 NIC 레지스터에 한 번 쓴다. 내 NIC는 칸과 버퍼를 DMA로 읽는다.",
      mentions: ["초인종", "배리어", "송신 큐", "내 코어", "내 NIC"],
    },
    {
      label: "숫자",
      title: "4KiB 쓰기에서 패킷과 PCIe 거래를 따로 센다",
      subtitle: "4절 · 가정한 값으로 계산",
      diagram: diagram([["req", "4,096B"], ["sq", "칸"], ["cpu", "초인종 1번"], ["nic", "PCIe 4번"], ["cq", "결과 자리", "store"], ["peer", "패킷 4개", "accent"]], [["nic", "peer"]], ["nic", "peer"], ["peer"], "선 위 0.33µs"),
      takeaway: "**패킷 4개**의 데이터만 보내는 데 약 0.33µs가 걸린다",
      narration: "경로 MTU가 1KiB면 4,096B가 패킷 4개로 나뉘어 상대 NIC로 간다. 100Gb/s에서 데이터만 보내면 약 0.33µs가 걸린다. 내 NIC 쪽 PCIe 거래는 초인종 쓰기 한 번과 DMA 세 번으로 센다(가정).",
      mentions: ["패킷 4개", "4,096B", "상대 NIC", "내 NIC", "PCIe", "0.33µs"],
    },
    {
      label: "모르는 상대",
      title: "상대 CPU는 쓰기가 일어난 줄 모른다",
      subtitle: "5절 · 단방향 쓰기",
      diagram: diagram([["req", "4,096B"], ["sq", "칸"], ["cpu", "완료를 봄"], ["nic", "보냄"], ["cq", "결과 자리", "store"], ["peer", "직접 씀", "accent"], ["pram", "알림 없음", "store"]], [["peer", "pram"]], ["peer", "pram"], ["pram"]),
      takeaway: "**상대 RAM**의 값은 바뀌어도 알림은 없다",
      narration: "상대 NIC가 키를 확인하고 상대 RAM에 직접 쓴다. 상대 프로세스는 호출을 받지 않으니 도착은 완료나 즉시 값으로 알아야 한다.",
      mentions: ["상대 NIC", "상대 RAM", "알림"],
    },
    {
      label: "커널",
      title: "커널은 준비와 등록에만 낀다",
      subtitle: "6절 · 느린 길과 빠른 길",
      diagram: diagram([["req", "등록해 둠"], ["sq", "칸"], ["cpu", "콜 없이 적음"], ["nic", "보냄"], ["cq", "결과 자리", "store"], ["peer", "받음"], ["kern", "준비만", "accent"], ["pram", "값이 옴", "store"]], [["nic", "peer"]], ["nic", "peer"], ["kern"]),
      takeaway: "보낼 때는 **커널**이 빠진다",
      narration: "커널은 장치 열기, 큐 만들기, 연결 설정, 메모리 등록을 맡는다. 적기, 초인종, 완료 읽기에는 시스템 콜이 없다.",
      mentions: ["커널", "등록", "초인종"],
    },
    {
      label: "등록",
      title: "비싼 등록은 버퍼 수명에 한 번만 한다",
      subtitle: "7절 · 등록 비용",
      diagram: diagram([["req", "한 번 등록", "accent"], ["sq", "칸"], ["cpu", "매번=610배"], ["nic", "보냄"], ["cq", "결과 자리", "store"], ["peer", "받음"], ["kern", "200µs 가정", "accent"], ["pram", "값이 옴", "store"]], [], null, ["req", "kern"]),
      takeaway: "요청마다 등록하면 **약 610배** 느리다",
      narration: "커널의 등록을 200µs로 가정하면 요청마다 치를 때 약 610배가 걸린다. 버퍼 하나를 한 번만 등록해 돌려 쓰면 몫이 거의 사라진다.",
      mentions: ["커널", "등록", "200µs", "610배", "버퍼 하나"],
    },
    {
      label: "같은 모양",
      title: "NVMe와 io_uring도 큐와 신호의 모양이다",
      subtitle: "8절 · 처리하는 쪽만 다르다",
      diagram: diagram([["req", "고정·주소"], ["sq", "NVMe·RDMA", "accent"], ["cpu", "신호를 줌"], ["nic", "NIC·SSD·커널", "accent"], ["cq", "완료를 받음", "store"], ["peer", "받음", "muted"], ["kern", "io_uring", "muted"], ["pram", "값이 옴", "muted"]], [["sq", "nic"]], ["cpu", "nic"], ["sq", "nic"]),
      takeaway: "**큐와 칸**에 신호를 더한 모양이 되풀이된다",
      narration: "NVMe는 컨트롤러 도어벨, RDMA는 NIC 레지스터, io_uring은 시스템 콜이나 커널 스레드 폴링으로 알린다. 버퍼 고정, 칸에 적힌 주소, 커널 우회가 갖춰져야 복사가 없다.",
      mentions: ["NVMe", "io_uring", "NIC", "커널"],
    },
    {
      label: "폴링",
      title: "완료를 계속 확인하는 코어는 쉬지 못한다",
      subtitle: "9절 · 100%의 정체",
      diagram: diagram([["req", "해제 대기"], ["sq", "칸"], ["cpu", "100% 폴링", "warn"], ["nic", "완료 칸 씀"], ["cq", "넘치면 불능", "warn"], ["peer", "확인 보냄"], ["kern", "내용 안 봄", "muted"], ["pram", "값이 옴", "muted"]], [["nic", "cq"], ["cpu", "cq"]], ["cpu", "cq"], ["cpu", "cq"]),
      takeaway: "**완료 큐**를 돌려 보는 값이 코어 하나다",
      narration: "처음의 100%는 내 코어가 완료 큐를 반복해서 확인하는 모습이다. 꺼내는 속도가 밀리면 완료 큐가 넘친다.",
      mentions: ["완료 큐", "내 코어", "100%"],
    },
    {
      label: "깨지는 곳",
      title: "등록, 키, 버퍼 재사용에서 깨진다",
      subtitle: "10절 · 실패 자리",
      diagram: diagram([["req", "일찍 덮으면", "warn"], ["sq", "칸"], ["cpu", "완료를 봄"], ["nic", "카운터 확인"], ["cq", "넘침", "warn"], ["peer", "키 틀리면 거절", "warn"], ["kern", "등록 한도초과", "warn"], ["pram", "값이 옴", "muted"]], [["nic", "peer"]], ["nic", "peer"], ["req", "peer", "kern"]),
      takeaway: "**버퍼 하나**는 완료를 읽은 뒤에 다시 쓴다",
      narration: "등록이 한도를 넘으면 커널에서, 키가 틀리면 상대 NIC에서 막힌다. 완료 전에 버퍼 하나를 덮거나 완료 큐를 안 비워도 깨지며, 캡처에 안 보이니 내 NIC 카운터를 본다.",
      mentions: ["등록", "커널", "상대 NIC", "버퍼 하나", "완료 큐", "내 NIC", "카운터"],
    },
  ],
};
