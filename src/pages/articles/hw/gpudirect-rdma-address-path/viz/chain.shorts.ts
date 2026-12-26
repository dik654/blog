import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: legacy-chain(옛 길: 주인 찾기 → 고정 → 버스 주소 → 주소표).
 * 근거: NVIDIA 공개 소스 nvidia-peermem.c의 nv_mem_acquire(찔러 보기: nvidia_p2p_get_pages 뒤 곧바로 put_pages, 성공이면 "내 것"),
 * nv_mem_get_pages(실제 고정, 해제 콜백 등록), nv_dma_map(nvidia_p2p_dma_map_pages, 페이지 크기 64KB 확인)와 GPUDirect RDMA 문서(2026-12-25 확인).
 * 이 길의 RDMA 쪽 틀(peer memory client)은 MLNX_OFED/DOCA-OFED가 있어야 한다고 GPU Operator 문서가 적는다.
 */
const PROG = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "prog", label: "프로그램", role, x: C[0], y: R[0], tone });
const CORE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "core", label: "RDMA 코어", role, x: C[1], y: R[0], tone });
const DRV = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "drv", label: "GPU 드라이버", role, x: C[0], y: R[2], tone });
const NIC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nic", label: "NIC", role, x: C[1], y: R[2], tone });
const GPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "gpu", label: "GPU 창", role, x: C[0], y: R[3], tone: tone ?? "store" });

export const GDR_REGISTER_CHAIN_SHORT: ShortExplainerSpec = {
  id: "gdr-register-chain",
  tag: "옛 등록 길",
  question: "가상 주소는 어디로 가나?",
  scenes: [
    {
      label: "등록 요청",
      title: "프로그램이 GPU 버퍼 주소로 등록을 요청한다",
      subtitle: "아는 것은 가상 주소 V뿐",
      diagram: {
        nodes: [PROG("ibv_reg_mr(V)", "accent"), CORE("요청 받음"), DRV("아직 모름", "muted"), NIC("아직 모름", "muted"), GPU("아직 안 붙음", "muted")],
        edges: [{ from: "prog", to: "core" }],
        pulses: [{ from: "prog", to: "core", kind: "request" }],
        highlight: ["core"],
      },
      takeaway: "프로그램은 **가상 주소 V**만 들고 등록을 요청한다",
      narration: "프로그램은 GPU 버퍼의 가상 주소 V만 알기 때문에 ibv_reg_mr(V)로 등록을 요청한다. NIC에게 필요한 것은 버스 주소라서 그 사이를 이어 줄 일이 남는다.",
      mentions: ["ibv_reg_mr", "프로그램"],
    },
    {
      label: "주인 찾기",
      title: "RDMA 코어가 주인을 묻고 드라이버가 찔러 본다",
      subtitle: "얻었다가 곧바로 되돌려 보는 확인",
      diagram: {
        nodes: [PROG("기다림"), CORE("누구 것?", "accent"), DRV("찔러 보고 반납", "accent"), NIC("아직 모름", "muted"), GPU("아직 안 붙음", "muted")],
        edges: [{ from: "core", to: "drv" }],
        pulses: [{ from: "core", to: "drv", kind: "request" }],
        highlight: ["drv"],
      },
      takeaway: "**내 것인지** 먼저 찔러 본다",
      narration: "RDMA 코어는 등록된 주인들에게 이 주소가 누구 것인지 묻는다. nvidia-peermem은 nvidia_p2p_get_pages를 불러 보고 성공하면 곧바로 put_pages로 되돌린 뒤 내 것이라고 답하는데, 이때는 아직 고정하지 않은 상태다.",
      mentions: ["RDMA 코어", "누구 것"],
    },
    {
      label: "고정",
      title: "진짜 고정은 GPU 창에 붙이며 일어난다",
      subtitle: "GPU 메모리를 BAR1 창에 매핑",
      diagram: {
        nodes: [PROG("기다림"), CORE("고정 요청"), DRV("창에 붙임", "accent"), NIC("아직 모름", "muted"), GPU("고정됨", "accent")],
        edges: [{ from: "drv", to: "gpu", label: "BAR1 고정" }],
        pulses: [{ from: "drv", to: "gpu", kind: "request" }],
        highlight: ["gpu"],
      },
      takeaway: "GPU 메모리를 **창에 붙여 고정**하는 값은 밀리초 단위다",
      narration: "다음 호출에서 GPU 드라이버가 그 GPU 메모리를 GPU 창(BAR1)에 붙여 고정하고 해제 콜백을 등록한다. NVIDIA 문서는 이 고정을 최대 밀리초가 걸리는 비싼 일이라고 적는다.",
      mentions: ["GPU 드라이버", "GPU 창"],
    },
    {
      label: "버스 주소",
      title: "창에 붙은 페이지마다 버스 주소를 얻는다",
      subtitle: "nvidia_p2p_dma_map_pages",
      diagram: {
        nodes: [PROG("기다림"), CORE("주소 목록 받음", "accent"), DRV("버스 주소 만듦", "accent"), NIC("아직 모름", "muted"), GPU("고정됨")],
        edges: [{ from: "drv", to: "core" }],
        pulses: [{ from: "drv", to: "core", kind: "payload" }],
        highlight: ["core"],
      },
      takeaway: "NIC가 쓸 **버스 주소 목록**이 RDMA 코어로 간다",
      narration: "GPU 드라이버는 NIC의 PCI 장치를 기준으로 고정된 페이지마다 버스 주소를 만들어 RDMA 코어에 돌려준다. peermem은 페이지 크기가 64KB인지 확인하고 아니면 등록을 거절한다.",
      mentions: ["버스 주소", "RDMA 코어"],
    },
    {
      label: "주소표",
      title: "NIC 드라이버가 그 주소를 주소표에 넣는다",
      subtitle: "키도 이때 발급된다",
      diagram: {
        nodes: [PROG("기다림"), CORE("표에 넣으라 함"), DRV("끝남"), NIC("주소표에 넣음", "accent"), GPU("고정됨")],
        edges: [{ from: "core", to: "nic", label: "주소표" }],
        pulses: [{ from: "core", to: "nic", kind: "payload" }],
        highlight: ["nic"],
      },
      takeaway: "NIC에게는 RAM 주소와 **같은 모양의 버스 주소**다",
      narration: "NIC 드라이버가 버스 주소들을 NIC의 주소표에 넣고 지역 키와 원격 키를 발급한다. NIC로서는 이 주소가 RAM 것인지 GPU 창 것인지 가릴 이유가 없다.",
      mentions: ["주소표", "NIC"],
    },
    {
      label: "데이터",
      title: "패킷은 NIC에서 곧바로 GPU 창으로 들어간다",
      subtitle: "새 프로토콜은 없다",
      diagram: {
        nodes: [PROG("기다림"), CORE("끝남"), DRV("끝남"), NIC("패킷 받음", "accent"), GPU("쓰기 도착", "accent")],
        edges: [{ from: "nic", to: "gpu" }],
        pulses: [{ from: "nic", to: "gpu", kind: "payload" }],
        highlight: ["gpu"],
      },
      takeaway: "새 프로토콜 없이 **주소표의 값**만 달랐을 뿐이다",
      narration: "상대가 보낸 쓰기 패킷의 주소가 GPU 창 범위 안이면 NIC는 평소처럼 그 주소로 메모리 쓰기를 내고, 중간 스위치나 루트가 이를 GPU로 보낸다. 복사는 한 번도 없었다.",
      mentions: ["NIC", "GPU 창", "패킷"],
    },
  ],
};
