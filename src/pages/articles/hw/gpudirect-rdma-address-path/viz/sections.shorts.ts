import type { ShortExplainerSpec, ShortNode, ShortScene } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림(본문 대응: overview, address-table, two-paths, worked-example, lifetime, direction-order,
 * check-path, support-scope, breaks). 3절·4절은 chain.shorts.ts·dmabuf.shorts.ts가 맡는다.
 * 숫자·속성 이름은 모두 본문의 값이다. 64KiB·16GiB·1ms는 설명용 가정이다.
 */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortNode["tone"]];
type Link = readonly [from: string, to: string];

/** 마지막 선 위로 값이 움직인다. highlight는 이번 장면의 주인공이다. */
function diagram(boxes: readonly Box[], links: readonly Link[], highlight: readonly string[]): ShortScene["diagram"] {
  const last = links[links.length - 1];
  return {
    nodes: boxes.map(([id, label, role, col, row, tone]) => ({
      id, label, role, x: C[col], y: R[row], tone: tone ?? (highlight.includes(id) ? "accent" : "base"),
    })),
    edges: links.map(([from, to]) => ({ from, to })),
    pulses: [{ from: last[0], to: last[1], kind: "payload" }],
    highlight,
  };
}

const HOP = (step: number): ShortScene["diagram"] => {
  const boxes: Box[] = [
    ["gpu", "GPU 메모리", "텐서", 0, 0],
    ["ram", "RAM", "거쳐 감", 0, 1, "warn"],
    ["nic", "NIC", "보내는 곳", 0, 2],
  ];
  if (step === 0) {
    return diagram(
      [...boxes, ["peer", "상대 NIC", "받는 곳", 1, 2, "muted"], ["ram2", "상대 RAM", "아직", 1, 1, "muted"], ["gpu2", "상대 GPU", "아직", 1, 0, "muted"]],
      [["gpu", "ram"], ["ram", "nic"]],
      ["ram"],
    );
  }
  if (step === 1) {
    return diagram(
      [...boxes, ["peer", "상대 NIC", "받는 곳", 1, 2], ["ram2", "상대 RAM", "또 거쳐 감", 1, 1, "warn"], ["gpu2", "상대 GPU", "도착", 1, 0]],
      [["nic", "peer"], ["peer", "ram2"], ["ram2", "gpu2"]],
      ["ram2"],
    );
  }
  return diagram(
    [
      ["gpu", "GPU 메모리", "텐서", 0, 0],
      ["ram", "RAM", "거치지 않음", 0, 1, "muted"],
      ["nic", "NIC", "GPU를 읽음", 1, 0],
      ["peer", "상대 NIC", "GPU에 씀", 1, 2],
      ["gpu2", "상대 GPU", "도착", 0, 2],
    ],
    [["gpu", "nic"], ["peer", "gpu2"]],
    ["nic", "peer"],
  );
};

export const GDR_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "gdr-two-copies",
  tag: "복사 두 번",
  question: "복사 두 번은 왜 드나?",
  scenes: [
    {
      label: "보내기 전",
      title: "보내기 전에 GPU에서 RAM으로 옮긴다",
      subtitle: "첫 번째 복사",
      diagram: HOP(0),
      takeaway: "NIC가 RAM을 읽으니 **RAM 복사**가 먼저 든다",
      narration: "텐서가 GPU 메모리에 있어도 앞 글의 RDMA 쓰기는 RAM 버퍼를 전제했다. 그래서 NIC가 읽기 전에 RAM으로 한 번 복사한다.",
      mentions: ["GPU 메모리", "RAM", "NIC"],
    },
    {
      label: "받은 뒤",
      title: "받은 쪽도 RAM에서 GPU로 한 번 더 옮긴다",
      subtitle: "두 번째 복사",
      diagram: HOP(1),
      takeaway: "**상대 RAM**에서 GPU로 가는 복사가 한 번 더 든다",
      narration: "상대 NIC가 받은 값은 상대 RAM에 먼저 놓이고, 거기서 상대 GPU로 다시 복사된다. 이 두 번이 메모리 대역폭과 CPU를 쓰고 지연을 늘린다.",
      mentions: ["상대 NIC", "상대 RAM", "상대 GPU"],
    },
    {
      label: "없애기",
      title: "NIC가 GPU 메모리를 직접 읽고 쓴다",
      subtitle: "GPUDirect RDMA",
      diagram: HOP(2),
      takeaway: "**GPUDirect RDMA**는 두 복사를 없애려 한다",
      narration: "NIC의 주소표에 GPU 메모리를 가리키는 주소를 넣으면 RAM을 거치지 않는다. 이것이 GPUDirect RDMA가 하는 일이다.",
      mentions: ["NIC", "RAM"],
    },
  ],
};

const TABLE = (step: number): ShortScene["diagram"] => {
  const boxes: Box[] = [["nic", "NIC", "평소대로", 0, 0], ["tbl", "주소표", "값만 다름", 1, 0], ["gpu", "GPU 메모리", "일부만 비춤", 1, 2, step >= 2 ? undefined : "muted"]];
  if (step >= 1) boxes.push(["win", "BAR1 창", "허락한 범위", 1, 1]);
  if (step >= 2) boxes.push(["pkt", "PCIe 쓰기", "평범한 패킷", 0, 1]);
  const links: Link[] = [["nic", "tbl"]];
  if (step >= 1) links.push(["tbl", "win"]);
  if (step >= 2) links.push(["nic", "pkt"], ["pkt", "win"], ["win", "gpu"]);
  return diagram(boxes, links, step === 0 ? ["tbl"] : step === 1 ? ["win"] : ["pkt", "gpu"]);
};

export const GDR_TABLE_SHORT: ShortExplainerSpec = {
  id: "gdr-address-table",
  tag: "NIC 주소표",
  question: "NIC에는 무엇이 달라지나?",
  scenes: [
    {
      label: "프로토콜",
      title: "RDMA를 처리하는 쪽은 여전히 NIC다",
      subtitle: "새 프로토콜은 없다",
      diagram: TABLE(0),
      takeaway: "달라지는 것은 **주소표** 안의 값이다",
      narration: "NVIDIA 문서는 제3의 PCIe 장치가 GPU 메모리를 읽고 쓰는 커널 인터페이스만 제공하고 전송 계층은 범위 밖이라고 적는다. NIC는 평소대로 일한다.",
      mentions: ["NIC", "주소표"],
    },
    {
      label: "창",
      title: "GPU는 BAR1 창으로 접근을 허락한다",
      subtitle: "요청받은 범위만 매핑",
      diagram: TABLE(1),
      takeaway: "**BAR1 창**은 요청받은 범위만 그때그때 비춘다",
      narration: "주소표의 값은 BAR1 창 안의 구간을 가리킨다. 창은 GPU 메모리 전체를 늘 비추지 않고, 드라이버가 요청받은 범위만 매핑해 고정한다.",
      mentions: ["BAR1 창", "주소표"],
    },
    {
      label: "패킷",
      title: "NIC는 평범한 PCIe 메모리 쓰기를 낸다",
      subtitle: "스위치는 주소만 본다",
      diagram: TABLE(2),
      takeaway: "스위치는 **주소만 보고** GPU 쪽으로 꺾는다",
      narration: "NIC가 낸 PCIe 쓰기는 BAR1 창의 주소를 달고 가며, 스위치는 그 주소만 보고 GPU 메모리 쪽으로 보낸다. 장치 쪽에 전용 프로토콜은 없다.",
      mentions: ["PCIe 쓰기", "BAR1 창", "GPU 메모리"],
    },
  ],
};

const PAIR = (step: number): ShortScene["diagram"] => {
  const boxes: Box[] = [["old", "옛 길", "peermem", 0, 0], ["fresh", "새 길", "DMA-BUF", 1, 0]];
  boxes.push(["ofed", "OFED 스택", "옛 길 필수", 0, 1, step >= 1 ? undefined : "muted"], ["mod", "오픈 모듈", "새 길 필수", 1, 1, step >= 1 ? undefined : "muted"]);
  if (step >= 2) boxes.push(["log", "시작 로그", "실제 쓴 길", 0, 2], ["nccl", "NCCL", "DMA-BUF 먼저", 1, 2]);
  const links: Link[] = step === 0 ? [["old", "fresh"]] : [["old", "ofed"], ["fresh", "mod"]];
  if (step >= 2) links.push(["nccl", "log"]);
  return diagram(boxes, links, step === 0 ? ["fresh"] : step === 1 ? ["ofed", "mod"] : ["nccl", "log"]);
};

export const GDR_TWO_PATHS_SHORT: ShortExplainerSpec = {
  id: "gdr-two-paths",
  tag: "두 길 비교",
  question: "어느 길을 써야 하나?",
  scenes: [
    {
      label: "권장",
      title: "지원되는 환경이면 DMA-BUF를 권한다",
      subtitle: "GPU Operator 문서",
      diagram: PAIR(0),
      takeaway: "지원되면 **새 길**을 먼저 고른다",
      narration: "GPU Operator 문서는 지원되는 환경이면 옛 길보다 새 길인 DMA-BUF를 쓰라고 권한다.",
      mentions: ["옛 길", "새 길", "DMA-BUF"],
    },
    {
      label: "요건",
      title: "두 길은 요구하는 스택이 다르다",
      subtitle: "2026-12-25 기준",
      diagram: PAIR(1),
      takeaway: "옛 길은 **OFED**, 새 길은 **오픈 모듈**이 필수다",
      narration: "옛 길은 MLNX_OFED나 DOCA-OFED 같은 OFED 스택이 필수이고, 새 길은 GPU 쪽에 오픈 모듈이 필수다. 판이 바뀌면 요건도 달라질 수 있다.",
      mentions: ["옛 길", "새 길", "OFED 스택", "오픈 모듈"],
    },
    {
      label: "실제 길",
      title: "어느 길이 쓰였는지는 로그와 측정으로 본다",
      subtitle: "문서만으로는 모른다",
      diagram: PAIR(2),
      takeaway: "**시작 로그**와 측정이 실제 길을 알려 준다",
      narration: "NCCL은 조건이 맞으면 기본으로 DMA-BUF를 쓰고, 맞지 않으면 저절로 끈다. 그래서 시작 로그와 측정으로 확인한다.",
      mentions: ["NCCL", "DMA-BUF", "시작 로그"],
    },
  ],
};

const SIZE = (step: number): ShortScene["diagram"] => {
  const boxes: Box[] = [["buf", "1GiB 버퍼", "GPU 메모리", 0, 0], ["tbl", "주소표", "16,384개", 1, 0]];
  boxes.push(["odd", "100KiB 버퍼", step >= 1 ? "B+10KiB 시작" : "다음", 0, 1, step >= 1 ? undefined : "muted"], ["pin", "고정 범위", step >= 1 ? "128KiB" : "다음", 1, 1, step >= 1 ? undefined : "muted"]);
  if (step >= 2) boxes.push(["win", "BAR1 창", "16GiB(가정)", 0, 2], ["fit", "들어가는 수", "16개", 1, 2]);
  const links: Link[] = [["buf", "tbl"]];
  if (step >= 1) links.push(["odd", "pin"]);
  if (step >= 2) links.push(["win", "fit"]);
  return diagram(boxes, links, step === 0 ? ["tbl"] : step === 1 ? ["pin"] : ["fit"]);
};

export const GDR_SIZE_SHORT: ShortExplainerSpec = {
  id: "gdr-register-size",
  tag: "등록 크기",
  question: "1GiB는 몇 항목인가?",
  scenes: [
    {
      label: "항목 수",
      title: "64KiB마다 항목이 하나씩 생긴다",
      subtitle: "페이지 크기는 가정",
      diagram: SIZE(0),
      takeaway: "1GiB는 주소표 항목 **16,384개**다",
      narration: "1GiB 버퍼를 64KiB 페이지로 나누면 주소표에는 16,384개의 항목이 생긴다.",
      mentions: ["1GiB 버퍼", "주소표", "16,384개"],
    },
    {
      label: "어긋남",
      title: "어긋난 버퍼는 페이지 경계까지 넓어진다",
      subtitle: "내림과 올림",
      diagram: SIZE(1),
      takeaway: "100KiB 버퍼가 **128KiB**를 고정한다",
      narration: "B+10KiB에서 시작하는 100KiB 버퍼는 시작을 내리고 끝을 올려, 고정 범위가 두 페이지인 128KiB가 된다.",
      mentions: ["100KiB 버퍼", "고정 범위", "128KiB"],
    },
    {
      label: "창 용량",
      title: "창의 크기가 동시에 고정할 수를 정한다",
      subtitle: "16GiB는 가정",
      diagram: SIZE(2),
      takeaway: "17번째 1GiB 등록은 **창이 모자라** 실패한다",
      narration: "16GiB짜리 BAR1 창에는 1GiB 버퍼가 16개까지 들어간다. 고정 한 번에 최대 1ms가 걸린다고 가정하면 1,000번에 최대 약 1초가 걸린다.",
      mentions: ["BAR1 창", "1GiB 버퍼", "16개"],
    },
  ],
};

const LIFE = (step: number): ShortScene["diagram"] => {
  const boxes: Box[] = [["mem", "GPU 메모리", step >= 1 ? "풀린다" : "고정됨", 0, 0, step >= 1 ? "warn" : undefined], ["tbl", "주소표", step >= 2 ? "항목 무효" : "아직 가리킴", 1, 0]];
  boxes.push(["cb", "해제 콜백", "옛 길", 0, 1, step >= 1 ? undefined : "muted"], ["note", "dma-buf 알림", "새 길", 1, 1, step >= 1 ? undefined : "muted"]);
  if (step >= 2) boxes.push(["rule", "지킬 순서", "해제 뒤 풂", 0, 2]);
  const links: Link[] = [["tbl", "mem"]];
  if (step >= 1) links.push(["mem", "cb"], ["note", "tbl"]);
  if (step >= 2) links.push(["cb", "rule"]);
  return diagram(boxes, links, step === 0 ? ["tbl"] : step === 1 ? ["cb", "note"] : ["rule"]);
};

export const GDR_LIFETIME_SHORT: ShortExplainerSpec = {
  id: "gdr-lifetime",
  tag: "메모리 수명",
  question: "먼저 풀리면 어떻게 되나?",
  scenes: [
    {
      label: "가리킴",
      title: "주소표는 GPU 페이지를 계속 가리킨다",
      subtitle: "풀려도 값은 남는다",
      diagram: LIFE(0),
      takeaway: "풀린 메모리를 가리키는 **주소표**가 위험하다",
      narration: "주소표의 항목은 GPU 메모리의 페이지를 가리키는 값이다. 그 메모리가 사라져도 항목을 그대로 두면 NIC는 남의 메모리에 쓰게 된다.",
      mentions: ["주소표", "GPU 메모리"],
    },
    {
      label: "알리기",
      title: "길마다 무효화를 알리는 방법이 있다",
      subtitle: "콜백과 알림",
      diagram: LIFE(1),
      takeaway: "옛 길은 **해제 콜백**, 새 길은 **dma-buf 알림**이다",
      narration: "cuMemFree, 컨텍스트 종료, 프로세스 죽음이 일어나면 옛 길은 해제 콜백이, 새 길은 dma-buf 알림이 매핑을 버리게 한다.",
      mentions: ["해제 콜백", "dma-buf 알림"],
    },
    {
      label: "순서",
      title: "프로그램은 등록을 먼저 해제하고 푼다",
      subtitle: "이미 보낸 쓰기는 못 돌린다",
      diagram: LIFE(2),
      takeaway: "**지킬 순서**는 등록 해제 다음 메모리 해제다",
      narration: "지킬 순서는 하나다. 등록을 쓰는 동안 GPU 메모리를 풀지 않는다. 알림이 있어도 NIC가 이미 보낸 쓰기까지 되돌리지는 못하기 때문이다.",
      mentions: ["지킬 순서", "GPU 메모리"],
    },
  ],
};

const ORDER = (step: number): ShortScene["diagram"] => {
  const boxes: Box[] = [["gpu", "GPU 메모리", "보낼 값", 0, 0], ["nic", "NIC", step === 0 ? "읽을까?" : "썼다", 1, 0]];
  if (step === 0) boxes.push(["cpu", "CPU 메모리", "값이 0일 때", 0, 1, "warn"]);
  if (step >= 1) boxes.push(["kern", "GPU 커널", "언제 보나", 0, 1, "warn"]);
  if (step >= 2) boxes.push(["attr", "순서 속성", "0·100·200", 1, 1], ["flush", "비우기 호출", "NONE일 때", 1, 2]);
  const links: Link[] = step === 0 ? [["gpu", "cpu"]] : [["nic", "gpu"], ["gpu", "kern"]];
  if (step >= 2) links.push(["attr", "flush"]);
  return diagram(boxes, links, step === 0 ? ["cpu"] : step === 1 ? ["kern"] : ["attr", "flush"]);
};

export const GDR_ORDER_SHORT: ShortExplainerSpec = {
  id: "gdr-write-order",
  tag: "방향과 순서",
  question: "쓰면 바로 보일까?",
  scenes: [
    {
      label: "보내기",
      title: "보낼 때 직접 읽기는 설정에 달렸다",
      subtitle: "NCCL_NET_GDR_READ",
      diagram: ORDER(0),
      takeaway: "값이 **0**이면 CPU 메모리를 먼저 거친다",
      narration: "NCCL_NET_GDR_READ가 0이면 보낼 데이터를 GPU 메모리에서 CPU 메모리로 옮긴 뒤 NIC로 보낸다. 기본값은 NVLink 플랫폼에서만 1이다.",
      mentions: ["GPU 메모리", "CPU 메모리", "NIC"],
    },
    {
      label: "받기",
      title: "NIC가 쓴 값이 커널에 바로 보이지 않을 수 있다",
      subtitle: "받는 방향의 간격",
      diagram: ORDER(1),
      takeaway: "**GPU 커널**이 언제 보는지는 따로 따진다",
      narration: "NIC가 GPU 메모리에 쓴 값을 GPU 커널이 언제 일관되게 보는지에는 간격이 있을 수 있다.",
      mentions: ["NIC", "GPU 메모리", "GPU 커널"],
    },
    {
      label: "속성",
      title: "장치 속성이 쓰기 순서를 알려 준다",
      subtitle: "값 118의 속성",
      diagram: ORDER(2),
      takeaway: "속성을 **조회해** 맞추고 NONE이면 비운다",
      narration: "순서 속성은 NONE(0), OWNER(100), ALL_DEVICES(200) 가운데 하나를 돌려준다. NONE이면 비우기 호출 cuFlushGPUDirectRDMAWrites를 쓸 수 있다.",
      mentions: ["순서 속성", "비우기 호출", "NONE"],
    },
  ],
};

const CHECK = (step: number): ShortScene["diagram"] => {
  const boxes: Box[] = [["pick", "길 고르기", "옛 길/새 길", 0, 0], ["need", "갖출 것", "모듈·커널", 1, 0]];
  boxes.push(["gpu", "GPU 결과", "use_cuda", 0, 1, step >= 1 ? undefined : "muted"], ["host", "호스트 결과", "RAM으로", 1, 1, step >= 1 ? undefined : "muted"]);
  if (step >= 2) boxes.push(["bar", "BAR1 사용량", "4.1절 방법", 0, 2]);
  const links: Link[] = [["pick", "need"]];
  if (step >= 1) links.push(["host", "gpu"]);
  if (step >= 2) links.push(["gpu", "bar"]);
  return diagram(boxes, links, step === 0 ? ["need"] : step === 1 ? ["gpu", "host"] : ["bar"]);
};

export const GDR_CHECK_SHORT: ShortExplainerSpec = {
  id: "gdr-check-path",
  tag: "켜졌는지 확인",
  question: "길이 정말 쓰였나?",
  scenes: [
    {
      label: "준비",
      title: "길을 정하고 그 길에 갖출 것을 본다",
      subtitle: "명령은 실행해 보지 않았다",
      diagram: CHECK(0),
      takeaway: "**갖출 것**은 길에 따라 다르다",
      narration: "길 고르기를 먼저 한다. 옛 길이면 nvidia-peermem 모듈이, 새 길이면 오픈 커널 모듈과 5.12 이상의 커널이 갖출 것이다.",
      mentions: ["길 고르기", "갖출 것"],
    },
    {
      label: "비교",
      title: "GPU로 잰 값을 호스트 값과 견준다",
      subtitle: "ib_write_bw",
      diagram: CHECK(1),
      takeaway: "**두 결과**가 다르면 어딘가에서 호스트를 거친다",
      narration: "ib_write_bw를 --use_cuda로 돌린 GPU 결과와 호스트 결과를 비교한다. 비슷하지 않으면 어딘가에서 호스트를 거치고 있다.",
      mentions: ["GPU 결과", "호스트 결과"],
    },
    {
      label: "창 사용량",
      title: "BAR1 창을 얼마나 쓰는지도 본다",
      subtitle: "보이는 양은 다를 수 있다",
      diagram: CHECK(2),
      takeaway: "**BAR1 사용량**은 기대와 다르게 보일 수 있다",
      narration: "BAR1 사용량은 문서 4.1절의 방법으로 본다. 고정이 고정 크기 조각 단위라 보이는 양이 기대와 다를 수 있다.",
      mentions: ["BAR1 사용량"],
    },
  ],
};

const SCOPE = (step: number): ShortScene["diagram"] => {
  const boxes: Box[] = [["rdma", "RDMA 문서", "Tesla·Quadro", 0, 0], ["oper", "운영자 문서", "RTX 이상", 1, 0]];
  boxes.push(["try", "직접 등록", "측정까지", 0, 1, step >= 1 ? undefined : "muted"]);
  if (step >= 2) boxes.push(["bare", "베어메탈", "IOMMU 끔", 0, 2], ["vm", "가상 머신", "IOMMU 켬", 1, 2]);
  const links: Link[] = step === 0 ? [["rdma", "oper"]] : [["rdma", "try"]];
  if (step >= 2) links.push(["bare", "vm"]);
  return diagram(boxes, links, step === 0 ? ["oper"] : step === 1 ? ["try"] : ["bare", "vm"]);
};

export const GDR_SCOPE_SHORT: ShortExplainerSpec = {
  id: "gdr-support-scope",
  tag: "지원 범위",
  question: "내 GPU는 지원될까?",
  scenes: [
    {
      label: "두 문서",
      title: "두 문서의 GPU 범위는 같은 말이 아니다",
      subtitle: "GeForce는 언급이 없다",
      diagram: SCOPE(0),
      takeaway: "문서마다 **적힌 범위**가 다르다",
      narration: "RDMA 문서는 Tesla와 Quadro를 적고, GPU Operator의 운영자 문서는 Turing 데이터센터 GPU와 Quadro RTX, RTX GPU 이상을 적는다.",
      mentions: ["RDMA 문서", "운영자 문서"],
    },
    {
      label: "직접 시험",
      title: "목록에 없으면 등록해 보고 측정한다",
      subtitle: "가정하지 않는다",
      diagram: SCOPE(1),
      takeaway: "목록에 없으면 **직접 등록**해 확인한다",
      narration: "제품 이름이 지원 목록에 없으면 지원을 가정하지 말고 직접 등록해 보고 측정한다.",
      mentions: ["직접 등록"],
    },
    {
      label: "IOMMU",
      title: "IOMMU 규칙은 환경마다 반대다",
      subtitle: "문서의 서술",
      diagram: SCOPE(2),
      takeaway: "**베어메탈**은 끄고 **가상 머신**은 켠다",
      narration: "CUDA 가이드는 베어메탈에서 IOMMU가 켜진 P2P를 지원하지 않는다고 하고, 가상 머신에서는 IOMMU를 켜고 VFIO를 쓰라고 한다.",
      mentions: ["베어메탈", "가상 머신", "IOMMU"],
    },
  ],
};

/** 일곱 가지를 처음부터 자리에 두고 장면마다 그 묶음만 켠다. 마지막 상자는 그 묶음의 결과다. */
const BREAK = (step: number): ShortScene["diagram"] => {
  const boxes: readonly (readonly [string, string, string, 0 | 1, 0 | 1 | 2 | 3, number])[] = [
    ["none", "준비 안 됨", "첫째", 0, 0, 0], ["cfg", "IOMMU·ACS", "둘째", 1, 0, 0], ["far", "먼 배치", "셋째", 0, 1, 0],
    ["big", "창 초과", "넷째", 1, 1, 1], ["uvm", "통합 메모리", "다섯째", 0, 2, 1],
    ["vm", "가상 머신", "여섯째", 1, 2, 2], ["other", "미지원 제품", "일곱째", 0, 3, 2],
  ];
  const result = [["조용한 저하", "막힘·느림"], ["등록 불가", "실패"], ["약속 밖", "믿기 어려움"]][step];
  return {
    nodes: [
      ...boxes.map(([id, label, role, col, row, group]) => ({ id, label, role, x: C[col], y: R[row], tone: group === step ? ("warn" as const) : ("muted" as const) })),
      { id: "result", label: result[0], role: result[1], x: C[1], y: R[3], tone: "accent" as const },
    ],
    highlight: ["result"],
  };
};

export const GDR_BREAKS_SHORT: ShortExplainerSpec = {
  id: "gdr-breaks",
  tag: "깨지는 곳",
  question: "어디서 깨지나?",
  scenes: [
    {
      label: "느려짐",
      title: "준비·설정·배치가 어긋나면 길이 막힌다",
      subtitle: "첫째부터 셋째",
      diagram: BREAK(0),
      takeaway: "**조용한 저하**는 오류 없이 나타난다",
      narration: "어느 길도 준비 안 됨, IOMMU·ACS 설정, GPU와 NIC의 먼 배치는 등록을 실패시키거나 조용한 저하를 만든다.",
      mentions: ["준비 안 됨", "IOMMU·ACS", "먼 배치", "조용한 저하"],
    },
    {
      label: "등록 불가",
      title: "창보다 크거나 통합 메모리면 안 된다",
      subtitle: "넷째와 다섯째",
      diagram: BREAK(1),
      takeaway: "**창 초과**와 **통합 메모리**는 등록이 안 된다",
      narration: "BAR1 창 초과는 등록을 실패시키고, 통합 메모리 버퍼는 안 된다. 이 API는 cudaMalloc이 주는 것 같은 고정된 GPU 상주 메모리만 받는다.",
      mentions: ["창 초과", "통합 메모리"],
    },
    {
      label: "약속 밖",
      title: "가상 머신과 미지원 제품은 믿기 어렵다",
      subtitle: "여섯째와 일곱째",
      diagram: BREAK(2),
      takeaway: "**미지원 제품**은 약속 밖을 기대하는 셈이다",
      narration: "가상 머신의 게스트가 보는 물리 주소는 진짜가 아니고, 미지원 제품에서는 문서가 약속하지 않은 것을 기대하게 된다.",
      mentions: ["가상 머신", "미지원 제품"],
    },
  ],
};
