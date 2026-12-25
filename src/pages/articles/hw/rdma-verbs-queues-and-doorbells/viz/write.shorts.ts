import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: walk(RDMA WRITE 한 번의 열 걸음) → 여섯 장면으로 묶음. 칸 읽기와 버퍼 읽기는 한 장면, 확인과 완료 칸은 한 장면.
 * 근거: libibverbs의 ibv_post_send·ibv_poll_cq 매뉴얼(2026-12-25 확인)과 리눅스 커널 문서 user_verbs(빠른 길은 매핑된 장치 레지스터에 직접 씀).
 * 칸 안의 바이트 배치는 장치마다 달라 그리지 않는다.
 */
const P = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "proc", label: "내 프로세스", role, x: C[0], y: R[0], tone });
const M = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ram", label: "내 RAM", role, x: C[1], y: R[0], tone: tone ?? "store" });
const N = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nic", label: "내 NIC", role, x: C[0], y: R[2], tone });
const Q = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "peer", label: "상대 NIC", role, x: C[1], y: R[2], tone });
const Z = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "pram", label: "상대 RAM", role, x: C[1], y: R[3], tone: tone ?? "store" });
const W: ShortNode = { id: "pproc", label: "상대 프로세스", role: "관여 안 함", x: C[0], y: R[3], tone: "muted" };

export const RDMA_WRITE_WALK_SHORT: ShortExplainerSpec = {
  id: "rdma-write-walk",
  tag: "RDMA 쓰기 한 번",
  question: "RDMA 쓰기 한 번에서 커널은 어디에 끼고, 상대 CPU는 무엇을 하나?",
  scenes: [
    {
      label: "칸 적기",
      title: "먼저 내 RAM의 큐에 칸 하나를 적습니다",
      subtitle: "연산, 내 버퍼, 상대 주소와 키",
      diagram: {
        nodes: [P("칸을 적음", "accent"), M("칸 1개 생김"), N("쉬는 중", "muted")],
        edges: [{ from: "proc", to: "ram" }],
        pulses: [{ from: "proc", to: "ram", kind: "payload" }],
        highlight: ["ram"],
      },
      takeaway: "요청은 **내 RAM**의 큐에 적는 것으로 시작합니다",
      narration: "내 프로세스가 내 RAM의 송신 큐에 칸 하나를 적는데, 거기에는 연산 종류와 보낼 버퍼의 주소·길이·키, 상대 버퍼의 주소와 키가 들어 있고 시스템 콜은 부르지 않습니다.",
      mentions: ["내 RAM", "내 프로세스"],
    },
    {
      label: "초인종",
      title: "NIC 레지스터에 한 번 써서 알립니다",
      subtitle: "초인종은 MMIO 쓰기입니다",
      diagram: {
        nodes: [P("초인종을 누름"), M("칸 1개"), N("깨어남", "accent")],
        edges: [{ from: "proc", to: "nic", label: "MMIO 쓰기" }],
        pulses: [{ from: "proc", to: "nic", kind: "request", label: "초인종" }],
        highlight: ["nic"],
      },
      takeaway: "**초인종**은 프로세스에 매핑된 NIC 레지스터에 쓰는 한 번입니다",
      narration: "내 프로세스가 자기 주소 공간에 매핑된 내 NIC의 레지스터 한 곳에 MMIO 쓰기를 한 번 하면, 그것이 칸이 생겼으니 가져가라는 신호가 되고 커널은 끼지 않습니다.",
      mentions: ["초인종", "MMIO 쓰기", "내 NIC"],
    },
    {
      label: "읽기",
      title: "NIC가 칸을 읽고, 이어서 버퍼를 읽습니다",
      subtitle: "둘 다 DMA 읽기입니다",
      diagram: {
        nodes: [P("기다리지 않음"), M("칸과 버퍼"), N("DMA 읽기", "accent")],
        edges: [{ from: "nic", to: "ram" }],
        pulses: [{ from: "ram", to: "nic", kind: "payload" }],
        highlight: ["nic"],
      },
      takeaway: "NIC가 **DMA 읽기**로 칸과 데이터를 직접 가져갑니다",
      narration: "내 NIC가 내 RAM의 칸을 DMA 읽기로 가져와 무엇을 할지 알고 나면, 칸이 가리키는 버퍼도 DMA 읽기로 가져옵니다. 그동안 CPU 코어는 다른 일을 해도 되죠.",
      mentions: ["DMA 읽기", "내 NIC", "내 RAM"],
    },
    {
      label: "패킷",
      title: "NIC가 패킷으로 상대 NIC에 보냅니다",
      subtitle: "RoCE v2는 UDP 포트 4791 위에 실립니다",
      diagram: {
        nodes: [P("기다리지 않음"), M("칸과 버퍼"), N("패킷을 보냄", "accent"), Q("받음")],
        edges: [{ from: "nic", to: "peer" }],
        pulses: [{ from: "nic", to: "peer", kind: "payload" }],
        highlight: ["peer"],
      },
      takeaway: "네트워크에는 **패킷**이 건너가고 상대 주소와 키가 같이 실립니다",
      narration: "내 NIC가 데이터를 패킷으로 만들어 상대 NIC로 보내는데, 패킷에 상대 버퍼의 주소와 키가 들어 있어서 상대 NIC는 어디에 쓸지 압니다.",
      mentions: ["패킷", "상대 NIC"],
    },
    {
      label: "상대 쓰기",
      title: "상대 NIC가 허락된 영역에 직접 씁니다",
      subtitle: "상대 프로세스는 모릅니다",
      diagram: {
        nodes: [P("기다리지 않음"), M("칸과 버퍼"), N("보냄"), Q("키 확인 후 씀", "accent"), Z("데이터 도착"), W],
        edges: [{ from: "peer", to: "pram", label: "DMA 쓰기", labelSide: "flip" }],
        pulses: [{ from: "peer", to: "pram", kind: "payload" }],
        highlight: ["pram", "pproc"],
      },
      takeaway: "상대 CPU는 이 쓰기에 **관여하지 않습니다**",
      narration: "상대 NIC는 키와 접근 권한을 확인한 뒤 허락된 버퍼에 DMA 쓰기로 씁니다. 상대 프로세스에는 알림이 가지 않으니 데이터가 바뀐 줄도 모르는 셈이고, 이것이 단방향 쓰기입니다.",
      mentions: ["상대 NIC", "DMA 쓰기", "상대 프로세스"],
    },
    {
      label: "완료",
      title: "확인이 오면 NIC가 완료 칸을 써 둡니다",
      subtitle: "프로세스는 완료 큐를 들여다봅니다",
      diagram: {
        nodes: [P("완료 큐를 봄", "accent"), M("완료 칸 도착"), N("확인 받음"), Q("확인 보냄"), Z("데이터 도착"), W],
        edges: [{ from: "peer", to: "nic" }, { from: "nic", to: "ram" }],
        pulses: [{ from: "nic", to: "ram", kind: "payload" }],
        highlight: ["ram"],
      },
      takeaway: "끝났다는 사실은 **완료 칸**을 읽어서 압니다",
      narration: "상대 NIC의 확인이 오면 내 NIC가 내 RAM의 완료 큐에 완료 칸을 쓰고, 프로세스는 ibv_poll_cq로 완료 큐를 들여다보다가 그 칸을 읽은 뒤에야 보낸 버퍼를 다시 쓸 수 있습니다.",
      mentions: ["확인", "완료 칸", "내 RAM"],
    },
  ],
};
