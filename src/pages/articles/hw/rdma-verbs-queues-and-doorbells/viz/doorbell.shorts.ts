import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: doorbell(초인종은 칸이 보인 뒤에 누른다). rdma-core의 mlx5 공급자 코드(mlx5_post_send_db)를 읽은 결과다(2026-12-25):
 * 칸을 다 쓰고 → 배리어 → 초인종 기록(RAM) 갱신 → MMIO 쓰기 한 번(요청 수와 무관). 칸의 바이트 배치와 공급자 이름은 장치마다 다르다.
 * 숫자 3은 설명용 가정(한 번의 ibv_post_send로 연결 리스트 3건).
 */
const CPU = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cpu", label: "코어", role, x: C[0], y: R[0], tone });
const QUE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "queue", label: "송신 큐", role, x: C[1], y: R[0], tone: tone ?? "store" });
const REC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "rec", label: "초인종 기록", role, x: C[1], y: R[2], tone: tone ?? "store" });
const NIC = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "nic", label: "NIC", role, x: C[0], y: R[2], tone });

export const RDMA_DOORBELL_ORDER_SHORT: ShortExplainerSpec = {
  id: "rdma-doorbell-order",
  tag: "초인종의 순서",
  question: "초인종은 왜 칸을 다 쓴 뒤에 눌러야 하고, 몇 번 눌러야 하나?",
  scenes: [
    {
      label: "칸 셋",
      title: "한 번의 호출로 칸 세 개를 연달아 적습니다",
      subtitle: "ibv_post_send는 요청 목록을 받습니다",
      diagram: {
        nodes: [CPU("칸 3개를 씀", "accent"), QUE("칸 3개"), REC("아직 0", "muted"), NIC("쉬는 중", "muted")],
        edges: [{ from: "cpu", to: "queue" }],
        pulses: [{ from: "cpu", to: "queue", kind: "payload" }],
        highlight: ["queue"],
      },
      takeaway: "요청 목록 하나가 **칸 3개**가 됩니다",
      narration: "ibv_post_send는 연결 리스트로 이어진 요청들을 한꺼번에 받아 송신 큐에 칸으로 적는데, 여기서는 3건을 적었다고 가정합니다.",
      mentions: ["송신 큐", "칸 3개"],
    },
    {
      label: "배리어",
      title: "칸이 먼저 보이도록 순서를 고정합니다",
      subtitle: "메모리 배리어",
      diagram: {
        nodes: [CPU("배리어 실행", "accent"), QUE("칸 3개 확정"), REC("아직 0", "muted"), NIC("쉬는 중", "muted")],
        edges: [{ from: "cpu", to: "queue", dir: "none" }],
        highlight: ["cpu"],
      },
      takeaway: "초인종 전에 **배리어**로 칸이 보이게 합니다",
      narration: "코어가 쓴 칸이 NIC에게 늦게 보이면 안 되므로 배리어를 둡니다. rdma-core의 mlx5 코드는 칸을 쓴 뒤 초인종 기록을 올리기 전에 배리어를 실행하고 주석에 이유를 적어 두었으니, 송신 큐의 칸이 먼저 확정되는 셈입니다.",
      mentions: ["배리어", "송신 큐"],
    },
    {
      label: "기록 갱신",
      title: "RAM의 초인종 기록에 칸 수를 올립니다",
      subtitle: "NIC가 나중에 읽는 숫자입니다",
      diagram: {
        nodes: [CPU("기록을 올림", "accent"), QUE("칸 3개 확정"), REC("칸 수 3"), NIC("쉬는 중", "muted")],
        edges: [{ from: "cpu", to: "rec" }],
        pulses: [{ from: "cpu", to: "rec", kind: "payload" }],
        highlight: ["rec"],
      },
      takeaway: "**초인종 기록**이 RAM에서 먼저 올라갑니다",
      narration: "코어가 RAM에 둔 초인종 기록의 숫자를 3칸만큼 올리면, NIC는 이 숫자를 보고 큐를 어디까지 읽어도 되는지 알게 됩니다.",
      mentions: ["초인종 기록", "코어"],
    },
    {
      label: "한 번",
      title: "NIC 레지스터에 쓰기 한 번으로 셋을 알립니다",
      subtitle: "요청 수와 무관하게 호출당 한 번",
      diagram: {
        nodes: [CPU("MMIO 한 번", "accent"), QUE("칸 3개 확정"), REC("칸 수 3"), NIC("칸 3개 가져감", "accent")],
        edges: [{ from: "cpu", to: "nic", label: "MMIO 쓰기" }],
        pulses: [{ from: "cpu", to: "nic", kind: "request", label: "초인종" }],
        highlight: ["nic"],
      },
      takeaway: "**초인종**은 한 번이면 칸 3개를 가져갑니다",
      narration: "코어가 NIC의 레지스터에 MMIO 쓰기를 한 번 합니다. mlx5 코드에서는 호출 하나에 초인종 쓰기가 한 번이라서 1,000건을 64건씩 묶어 올리면 초인종은 16번이면 됩니다.",
      mentions: ["MMIO 쓰기", "초인종", "NIC"],
    },
    {
      label: "순서 오류",
      title: "초인종이 먼저 가면 NIC가 빈 칸을 읽습니다",
      subtitle: "잘못된 순서",
      diagram: {
        nodes: [CPU("초인종 먼저", "warn"), QUE("아직 비어 있음", "warn"), REC("칸 수 3"), NIC("빈 칸을 읽음", "warn")],
        edges: [{ from: "cpu", to: "nic", label: "너무 일찍" }],
        pulses: [{ from: "cpu", to: "nic", kind: "request" }],
        highlight: ["queue", "nic"],
      },
      takeaway: "칸이 **먼저**, 초인종이 나중입니다",
      narration: "초인종이 칸보다 먼저 NIC에 닿으면 송신 큐가 아직 비어 있어서 NIC는 쓰이지 않은 빈 칸을 읽게 됩니다. 배리어가 이 순서를 지키는 것이고, 코드에 순서를 설명하는 주석이 붙어 있는 것도 그 때문입니다.",
      mentions: ["초인종", "빈 칸", "송신 큐"],
    },
  ],
};
