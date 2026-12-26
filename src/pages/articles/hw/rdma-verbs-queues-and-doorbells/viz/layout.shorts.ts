import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: queue-layout. libibverbs ibv_post_send(3) 매뉴얼의 구조체 필드와 연산 표(2026-12-25 확인).
 * 칸의 바이트 배치는 공급자마다 달라 그리지 않는다.
 */
export const RDMA_QUEUE_LAYOUT_SHORT: ShortExplainerSpec = {
  id: "rdma-queue-layout",
  tag: "큐의 생김새",
  question: "요청은 어디에 적을까?",
  scenes: [
    {
      label: "칸",
      title: "요청 하나는 송신 큐의 칸 하나다",
      subtitle: "큐는 RAM에 있다",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "칸을 채움", x: C[0], y: R[0], tone: "accent" },
          { id: "sq", label: "송신 큐", role: "칸 1개", x: C[1], y: R[0], tone: "store" },
          { id: "nic", label: "내 NIC", role: "대기", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "proc", to: "sq" }],
        pulses: [{ from: "proc", to: "sq", kind: "payload" }],
        highlight: ["sq"],
      },
      takeaway: "요청 하나가 **송신 큐**의 칸 하나가 된다",
      narration: "내 프로세스가 ibv_send_wr를 채워 넘기면 라이브러리가 송신 큐의 칸으로 옮겨 적는다.",
      mentions: ["송신 큐", "내 프로세스"],
    },
    {
      label: "큐 쌍",
      title: "송신 큐와 수신 큐가 한 벌, 결과는 완료 큐",
      subtitle: "끝점 하나가 큐 쌍",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "QP를 가짐", x: C[0], y: R[0] },
          { id: "sq", label: "송신 큐", role: "칸 = 요청", x: C[1], y: R[0], tone: "store" },
          { id: "rq", label: "수신 큐", role: "받을 칸", x: C[1], y: R[1], tone: "store" },
          { id: "cq", label: "완료 큐", role: "끝난 결과", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "proc", to: "sq" }],
        highlight: ["rq",  "cq"],
      },
      takeaway: "**수신 큐**까지가 큐 쌍이고 결과는 **완료 큐**로 온다",
      narration: "연결의 끝점인 큐 쌍은 송신 큐와 수신 큐 한 벌이다. 끝난 일의 결과는 완료 큐에 따로 쌓인다.",
      mentions: ["송신 큐", "수신 큐", "완료 큐"],
    },
    {
      label: "내용",
      title: "쓰기 칸에는 어디서 어디로를 적는다",
      subtitle: "다섯 가지",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "wr_id 붙임", x: C[0], y: R[0], tone: "accent" },
          { id: "sq", label: "송신 큐", role: "칸 1개", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "proc", to: "sq" }],
        pulses: [{ from: "proc", to: "sq", kind: "payload" }],
        marks: [{ x: 144, y: 100, text: "wr_id · opcode · send_flags", anchor: "middle" }, { x: 144, y: 136, text: "내 버퍼: 주소·길이·lkey", anchor: "middle" }, { x: 144, y: 172, text: "상대 주소와 rkey", anchor: "middle" }],
        highlight: ["sq"],
      },
      takeaway: "칸에는 **내 버퍼**와 **상대 주소**가 함께 담긴다",
      narration: "칸에는 요청 번호, 내 버퍼의 위치 목록, 연산 종류, 옵션 표시, 상대 주소와 키를 적는다. 완료가 오면 요청 번호 wr_id로 어느 요청인지 알아본다.",
      mentions: ["wr_id", "내 버퍼", "상대 주소"],
    },
    {
      label: "연산",
      title: "연결 방식마다 쓸 수 있는 연산이 다르다",
      subtitle: "libibverbs 매뉴얼의 표",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "연산을 고름", x: C[0], y: R[0] },
          { id: "sq", label: "송신 큐", role: "opcode", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "proc", to: "sq" }],
        marks: [{ x: 144, y: 100, text: "쓰기: RC, UC", anchor: "middle" }, { x: 144, y: 136, text: "읽기·원자: RC", anchor: "middle" }, { x: 144, y: 172, text: "UD: 보내기만", anchor: "middle" }],
        highlight: ["sq"],
      },
      takeaway: "읽기와 원자 연산은 **RC**에서만 된다",
      narration: "쓰기는 신뢰 연결 RC와 비신뢰 연결 UC에서 되고, 읽기와 원자 연산은 RC에서만 된다. 데이터그램 UD는 보내기만 한다.",
      mentions: ["RC", "UC", "UD"],
    },
    {
      label: "목록",
      title: "여러 칸을 한 번에 넘기고 첫 실패에서 멈춘다",
      subtitle: "연결 리스트로 제출",
      diagram: {
        nodes: [
          { id: "proc", label: "내 프로세스", role: "목록 제출", x: C[0], y: R[0], tone: "accent" },
          { id: "sq", label: "송신 큐", role: "칸 여러 개", x: C[1], y: R[0], tone: "store" },
          { id: "nic", label: "내 NIC", role: "가져감", x: C[0], y: R[1] },
        ],
        edges: [{ from: "proc", to: "sq" }, { from: "sq", to: "nic" }],
        pulses: [{ from: "proc", to: "sq", kind: "payload" }],
        marks: [{ x: 144, y: 172, text: "실패하면 bad_wr로 돌려줌", anchor: "middle" }],
        highlight: ["nic"],
      },
      takeaway: "**bad_wr**가 첫 실패한 요청을 가리킨다",
      narration: "ibv_post_send는 요청 목록을 앞에서부터 송신 큐에 적다가 곧바로 알 수 있는 첫 실패에서 멈추고 bad_wr로 돌려준다. 적힌 칸은 내 NIC가 가져간다.",
      mentions: ["송신 큐", "bad_wr", "내 NIC"],
    },
  ],
};
