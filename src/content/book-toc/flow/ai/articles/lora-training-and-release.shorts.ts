import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장면 1 overview, 장면 2 data, 장면 3 practice
/**
 * 글 머리 큰 그림: ai/lora-training-and-release (4권 12장 12.2).
 * 질문 하나: 무엇을 묶어야 같은 것이 배포될까?
 * 구체물: 학습 대화(system·user·assistant 메시지 한 건). 장 그림과 같은 분홍 원·C0·R0이다.
 * 장 그림의 칸 "학습과 배포"(C1·R1)를 확대한 것이라 zoom.origin이 그 칸 가운데(222, 99)다.
 */
const ZOOM = { path: ["4권 만들기", "LoRA 맞춤", "학습과 배포"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "학습 대화", role, C[0], R[0], "accent");
const D = (d: ShortDiagram): ShortDiagram => ({ ...d, zoom: ZOOM });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-lora-rel",
  tag: "12.2 배포",
  question: "무엇을 묶어 내보낼까?",
  scenes: [
    {
      label: "한 실행",
      title: "adapter 파일만으로는 다시 만들 수 없다",
      subtitle: "데이터에서 배포까지 잇는다",
      diagram: D({
        nodes: [REQ("대화 한 건"), N("ad", "adapter", "저장한 파일", C[1], R[0], "store"), N("run", "한 실행 기록", "상태를 묶음", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "ad" }, { from: "req", to: "run" }],
        highlight: ["ad", "run"],
      }),
      takeaway: "**adapter** 말고 **한 실행 기록**이 필요하다",
      narration: "학습 대화로 훈련한 adapter만 저장하면 학습과 배포 과정을 그대로 재현하기 어렵다. 직렬화, 중단 상태, base 판까지 한 실행 기록에 묶는다.",
      mentions: ["학습 대화", "adapter", "한 실행 기록"],
    },
    {
      label: "직렬화",
      title: "메시지는 token이 되고 답만 채점한다",
      subtitle: "template과 loss mask",
      diagram: D({
        nodes: [REQ("대화 한 건"), N("tok", "token 열", "template 적용", C[0], R[1]), N("mask", "loss mask", "답만 1", C[1], R[1], "accent")],
        edges: [{ from: "req", to: "tok" }, { from: "tok", to: "mask" }],
        pulses: [{ from: "req", to: "tok", kind: "payload" }],
        highlight: ["tok", "mask"],
      }),
      takeaway: "**token 열**에 **loss mask**로 정답을 고른다",
      narration: "학습 대화의 메시지는 template을 거쳐 token 열이 된다. loss mask는 assistant 답 위치만 1로 두어 그 부분만 채점한다. 틀린 직렬화는 그대로 학습된다.",
      mentions: ["token 열", "loss mask"],
    },
    {
      label: "배포 묶음",
      title: "base와 함께 묶고 검사를 지나야 배포한다",
      subtitle: "재개 상태와 배포물은 다르다",
      diagram: D({
        nodes: [REQ("대화 한 건"), N("tok", "token 열", "template 적용", C[0], R[1]), N("mask", "loss mask", "답만 1", C[1], R[1]), N("pack", "배포 묶음", "base+adapter", C[0], R[2], "store"), N("gate", "승인 검사", "동치·평가", C[1], R[2], "accent")],
        edges: [{ from: "req", to: "tok" }, { from: "tok", to: "mask" }, { from: "tok", to: "pack" }, { from: "pack", to: "gate" }],
        pulses: [{ from: "pack", to: "gate", kind: "payload" }],
        highlight: ["pack", "gate"],
      }),
      takeaway: "**배포 묶음**이 **승인 검사**를 통과해야 한다",
      narration: "배포 묶음은 base 판, tokenizer, adapter를 함께 가리킨다. 학습을 이어 가는 checkpoint는 따로 두고, 배포 후보는 승인 검사를 통과해야 내보낸다.",
      mentions: ["배포 묶음", "승인 검사"],
    },
  ],
};
