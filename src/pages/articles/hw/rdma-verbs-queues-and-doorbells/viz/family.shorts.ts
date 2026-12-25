import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: same-shape(같은 모양의 다른 길들). 세 줄은 열어서 확인한 것만 그렸다:
 *  - NVMe: 리눅스 drivers/nvme/host/pci.c의 nvme_write_sq_db가 writel(sq_tail, q_db)로 컨트롤러의 도어벨에 쓴다(2026-12-25 확인).
 *  - RDMA: 앞 두 그림과 같은 내용.
 *  - io_uring: io_uring_setup(2) 매뉴얼. 공유 링은 mmap, SQPOLL이면 커널 스레드가 폴링해 유휴 전까지 시스템 콜이 필요 없다.
 * DPDK·SPDK·GPU 명령 제출은 문서를 열지 못해 그리지 않았다(본문 "확인하지 못한 것").
 */
const REQ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "req", label: "요청 쪽", role, x: C[0], y: R[0], tone });
const SQ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sq", label: "제출 큐", role, x: C[1], y: R[0], tone: tone ?? "store" });
const WORK = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "work", label: "처리 쪽", role, x: C[0], y: R[2], tone });
const CQ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "cq", label: "완료 큐", role, x: C[1], y: R[2], tone: tone ?? "store" });

export const QUEUE_FAMILY_SHORT: ShortExplainerSpec = {
  id: "queue-doorbell-family",
  tag: "커널을 건너뛰는 길의 공통 모양",
  question: "NVMe, RDMA, io_uring는 같은 모양일까?",
  scenes: [
    {
      label: "NVMe",
      title: "NVMe 드라이버는 도어벨 레지스터에 꼬리 값을 씁니다",
      subtitle: "큐는 RAM, 신호는 장치 레지스터",
      diagram: {
        nodes: [REQ("드라이버", "accent"), SQ("RAM 명령 칸"), WORK("SSD 컨트롤러"), CQ("RAM 결과 칸")],
        edges: [{ from: "req", to: "work", label: "도어벨" }, { from: "work", to: "cq" }],
        pulses: [{ from: "req", to: "work", kind: "request", label: "꼬리 값" }],
        highlight: ["work"],
      },
      takeaway: "NVMe의 신호는 컨트롤러의 **도어벨** 쓰기입니다",
      narration: "리눅스 NVMe 드라이버는 제출 큐의 꼬리 값을 writel로 SSD 컨트롤러의 도어벨 위치에 씁니다. 명령은 RAM의 큐에 있다가 컨트롤러가 가져가 처리하면 결과가 완료 큐에 적힙니다.",
      mentions: ["도어벨", "드라이버", "SSD 컨트롤러", "꼬리 값"],
    },
    {
      label: "RDMA",
      title: "RDMA는 같은 모양에 처리하는 쪽이 NIC입니다",
      subtitle: "큐는 RAM, 신호는 NIC 레지스터",
      diagram: {
        nodes: [REQ("내 프로세스", "accent"), SQ("RAM 칸"), WORK("NIC"), CQ("RAM 완료 칸")],
        edges: [{ from: "req", to: "work", label: "도어벨" }, { from: "work", to: "cq" }],
        pulses: [{ from: "req", to: "work", kind: "request", label: "초인종" }],
        highlight: ["work"],
      },
      takeaway: "RDMA도 **큐와 도어벨**이고 사용자 프로세스가 직접 씁니다",
      narration: "RDMA에서는 요청하는 쪽이 커널 드라이버가 아니라 내 프로세스이고, 큐와 완료 큐는 RAM에, 초인종은 프로세스에 매핑된 NIC 레지스터에 있어서 데이터 길에 커널이 없습니다.",
      mentions: ["도어벨", "초인종", "내 프로세스"],
    },
    {
      label: "io_uring",
      title: "io_uring는 처리하는 쪽이 커널이고 신호가 시스템 콜입니다",
      subtitle: "큐는 사용자와 커널이 공유",
      diagram: {
        nodes: [REQ("내 프로세스", "accent"), SQ("공유 링"), WORK("커널"), CQ("공유 링")],
        edges: [{ from: "req", to: "work", label: "시스템 콜" }, { from: "work", to: "cq" }],
        pulses: [{ from: "req", to: "work", kind: "request", label: "묶음 제출" }],
        highlight: ["work"],
      },
      takeaway: "io_uring는 신호가 **시스템 콜 한 번**입니다",
      narration: "io_uring의 제출 링과 완료 링은 사용자와 커널이 mmap으로 함께 보는 공유 링이고, 요청을 묶음 제출로 모아 시스템 콜 한 번으로 알립니다. 처리하는 쪽이 장치가 아니라 커널이라는 점이 다릅니다.",
      mentions: ["시스템 콜", "커널", "공유 링", "묶음 제출"],
    },
    {
      label: "폴링",
      title: "커널 스레드가 폴링하면 시스템 콜도 사라집니다",
      subtitle: "SQPOLL은 유휴가 되기 전까지",
      diagram: {
        nodes: [REQ("칸만 적음", "accent"), SQ("공유 링"), WORK("커널 스레드 폴링", "accent"), CQ("공유 링")],
        edges: [{ from: "req", to: "sq" }, { from: "sq", to: "work", dashed: true }],
        pulses: [{ from: "sq", to: "work", kind: "payload" }],
        highlight: ["work"],
      },
      takeaway: "신호 대신 **폴링**하면 코어 하나가 계속 돕니다",
      narration: "SQPOLL을 켜면 커널 스레드가 공유 링을 계속 들여다보니 요청하는 쪽은 시스템 콜 없이 칸만 적으면 됩니다. 대신 스레드가 정해진 시간 동안 일이 없어 쉬면 깨우는 호출이 한 번 필요하고, 그 폴링의 값은 코어 하나입니다.",
      mentions: ["폴링", "커널 스레드", "공유 링"],
    },
    {
      label: "세 조건",
      title: "복사 없이 가려면 세 가지가 미리 갖춰져 있어야 합니다",
      subtitle: "NVMe·RDMA·io_uring에 공통",
      diagram: {
        nodes: [REQ("버퍼 고정", "accent"), SQ("주소가 칸에"), WORK("직접 닿음"), CQ("커널은 안 봄")],
        edges: [{ from: "req", to: "sq" }, { from: "sq", to: "work", dashed: true }],
        highlight: ["req", "sq", "cq"],
      },
      takeaway: "**고정, 주소, 커널 우회** 셋이 갖춰져야 복사가 없습니다",
      narration: "버퍼가 미리 고정돼 있고, 처리하는 쪽이 그 주소를 칸에서 알고, 중간에서 커널이 내용을 만지지 않아도 될 때 비로소 복사가 사라집니다.",
      mentions: ["고정", "주소", "커널"],
    },
    {
      label: "복사가 숨음",
      title: "하나라도 빠지면 복사가 어딘가에 숨습니다",
      subtitle: "예: 고정되지 않은 버퍼",
      diagram: {
        nodes: [REQ("미고정 버퍼", "warn"), SQ("주소가 칸에"), { id: "bounce", label: "임시 버퍼", role: "복사본", x: C[1], y: R[1], tone: "warn" }, WORK("고정된 곳만 읽음"), CQ("커널은 안 봄", "muted")],
        edges: [{ from: "req", to: "bounce" }, { from: "bounce", to: "work" }],
        pulses: [{ from: "req", to: "bounce", kind: "payload" }],
        highlight: ["bounce"],
      },
      takeaway: "조건이 빠지면 **임시 버퍼**로 복사가 한 번 생깁니다",
      narration: "미고정 버퍼는 곧바로 읽을 수 없어서 고정된 임시 버퍼로 복사한 뒤에야 읽게 되는데, 이 복사는 오류 없이 속도만 떨어뜨리는 숨은 비용입니다.",
      mentions: ["임시 버퍼", "복사", "미고정 버퍼"],
    },
  ],
};
