import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/lora-training-and-release의 절 머리 흐름 그림. 절 안의 기존 그림은 한 조각(mask, 재개, merge)씩만 보여 주므로 세 절 모두에 둔다.
 * 구체물은 글 머리 그림과 같은 학습 대화(대화 한 건)다. 숫자는 본문의 설명용 가정 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string): ShortNode => N("req", "학습 대화", role, C[0], R[0], "accent");

/* 1절 overview */
export const LT_OVERVIEW: ShortExplainerSpec = {
  id: "lt-overview",
  tag: "1절 한 실행",
  question: "어디가 갈라지나?",
  scenes: [
    {
      label: "데이터",
      title: "대화 한 건이 token으로 바뀐다",
      subtitle: "직렬화와 loss mask",
      diagram: { nodes: [REQ("대화 한 건"), N("tok", "token 열", "template 적용", C[0], R[1])], edges: [{ from: "req", to: "tok" }], pulses: [{ from: "req", to: "tok", kind: "payload" }] },
      takeaway: "**학습 대화**가 **token 열**이 된다",
      narration: "학습 대화 한 건을 base tokenizer의 template으로 직렬화해 token 열을 만든다. 같은 adapter를 다시 만들려면 이 직렬화와 채점 위치가 같아야 한다.",
      mentions: ["학습 대화", "token 열"],
    },
    {
      label: "중단",
      title: "끊긴 학습은 weight만으로 못 잇는다",
      subtitle: "optimizer·scheduler·위치",
      diagram: { nodes: [REQ("대화 한 건"), N("tok", "token 열", "template 적용", C[0], R[1]), N("ck", "재개 상태", "다음 update", C[1], R[1], "store")], edges: [{ from: "req", to: "tok" }, { from: "tok", to: "ck" }], highlight: ["ck"] },
      takeaway: "**재개 상태**는 다음 갱신 자리를 잇는다",
      narration: "학습이 중단되면 weight뿐 아니라 optimizer, scheduler, 난수, data 위치까지 담은 재개 상태가 있어야 같은 자리에서 이어진다.",
      mentions: ["재개 상태"],
    },
    {
      label: "배포물",
      title: "배포용은 base 판과 함께 따로 만든다",
      subtitle: "재개용과 다른 완료 조건",
      diagram: { nodes: [REQ("대화 한 건"), N("tok", "token 열", "template 적용", C[0], R[1]), N("ck", "재개 상태", "다음 update", C[1], R[1], "store"), N("pack", "배포 후보", "base+adapter", C[0], R[2], "accent")], edges: [{ from: "req", to: "tok" }, { from: "tok", to: "ck" }, { from: "tok", to: "pack" }], highlight: ["pack"] },
      takeaway: "**배포 후보**는 base와 tokenizer를 함께 묶는다",
      narration: "배포 후보는 정확한 base와 tokenizer 위에서 adapter를 불러오고, merge나 requantization 뒤의 출력까지 확인해야 한다.",
      mentions: ["배포 후보"],
    },
  ],
};

/* 2절 data */
export const LT_DATA: ShortExplainerSpec = {
  id: "lt-data",
  tag: "2절 데이터",
  question: "무엇을 채점하나?",
  scenes: [
    {
      label: "template",
      title: "세 field가 한 token 열로 직렬화된다",
      subtitle: "system·user·assistant",
      diagram: { nodes: [REQ("세 field"), N("tok", "token 열", "special 포함", C[0], R[1], "accent")], edges: [{ from: "req", to: "tok" }], pulses: [{ from: "req", to: "tok", kind: "payload" }], highlight: ["tok"] },
      takeaway: "**token 열**의 경계를 표본으로 본다",
      narration: "학습 대화의 세 field는 그대로 들어가지 않고 token 열이 된다. 학습 전에 실제 ID와 special token, 턴 경계를 표본으로 확인한다.",
      mentions: ["학습 대화", "token 열"],
    },
    {
      label: "BOS 두 번",
      title: "BOS가 두 번 들어가면 입력이 달라진다",
      subtitle: "template과 tokenizer가 각각 추가",
      diagram: { nodes: [REQ("세 field"), N("tok", "token 열", "special 포함", C[0], R[1]), N("bos", "겹친 BOS", "두 번 삽입", C[1], R[1], "warn")], edges: [{ from: "req", to: "tok" }, { from: "tok", to: "bos" }], highlight: ["bos"] },
      takeaway: "**겹친 BOS**는 serving과 입력을 가른다",
      narration: "template 문자열에 BOS가 있는데 tokenizer가 또 붙이면 겹친 BOS가 생긴다. 학습 입력이 serving 입력과 어긋난다.",
      mentions: ["겹친 BOS"],
    },
    {
      label: "mask",
      title: "100칸 가운데 답 30칸만 채점한다",
      subtitle: "분모도 채점 칸 수",
      diagram: { nodes: [REQ("세 field"), N("tok", "token 열", "100칸", C[0], R[1]), N("mask", "loss mask", "답 30칸만 1", C[0], R[2], "accent")], edges: [{ from: "req", to: "tok" }, { from: "tok", to: "mask" }], pulses: [{ from: "tok", to: "mask", kind: "payload" }], highlight: ["mask"] },
      takeaway: "**loss mask**의 합으로 평균을 낸다",
      narration: "100개 token 가운데 assistant 30개만 loss mask가 1이면 손실은 그 30개의 평균이다. 분모가 전체 길이면 prompt 길이에 값이 흔들린다.",
      mentions: ["loss mask"],
    },
    {
      label: "길이",
      title: "자르고 묶을 때도 경계를 지킨다",
      subtitle: "truncation과 packing",
      diagram: { nodes: [REQ("세 field"), N("tok", "token 열", "길이 제한", C[0], R[1]), N("mask", "loss mask", "답만 1", C[0], R[2]), N("edge", "예제 경계", "섞지 않음", C[1], R[2], "accent")], edges: [{ from: "req", to: "tok" }, { from: "tok", to: "mask" }, { from: "mask", to: "edge" }], highlight: ["edge"] },
      takeaway: "**예제 경계**가 섞이면 남의 글을 참고한다",
      narration: "길이를 넘으면 무엇을 남길지 정하고, 여러 예제를 한 열에 붙이면 예제 경계에서 attention과 채점을 끊어야 한다.",
      mentions: ["예제 경계"],
    },
  ],
};

/* 3절 practice */
export const LT_PRACTICE: ShortExplainerSpec = {
  id: "lt-practice",
  tag: "3절 배포",
  question: "무엇이 배포 단위인가?",
  scenes: [
    {
      label: "묶음",
      title: "base 판과 adapter를 함께 식별한다",
      subtitle: "이름만 같으면 부족하다",
      diagram: { nodes: [REQ("평가용 입력"), N("base", "base 판", "hash 확인", C[0], R[1], "store"), N("ad", "adapter", "target 모양", C[1], R[1], "store")], edges: [{ from: "base", to: "ad", dir: "both" }, { from: "req", to: "base" }] },
      takeaway: "**base 판**이 다르면 **adapter**를 거부한다",
      narration: "학습 대화로 만든 모델을 평가하려면 base 판과 adapter가 맞아야 한다. base hash나 module 모양이 다르면 조용히 넘기지 않고 실패시킨다.",
      mentions: ["학습 대화", "base 판", "adapter"],
    },
    {
      label: "재개",
      title: "학습을 잇는 checkpoint는 따로 둔다",
      subtitle: "1,800번째 뒤에 멈춘 예",
      diagram: { nodes: [REQ("평가용 입력"), N("base", "base 판", "hash 확인", C[0], R[1], "store"), N("ad", "adapter", "target 모양", C[1], R[1], "store"), N("ck", "재개 상태", "step·위치", C[1], R[0], "accent")], edges: [{ from: "base", to: "ad", dir: "both" }, { from: "req", to: "base" }], highlight: ["ck"] },
      takeaway: "**재개 상태** 없이는 새 run으로 기록한다",
      narration: "2,000번째 갱신을 목표로 하다 1,800번째 직후에 멈췄다고 하자. weight만 읽고 재개 상태가 없으면 learning rate와 data 위치가 처음으로 돌아간다.",
      mentions: ["재개 상태"],
    },
    {
      label: "합치기",
      title: "merge해도 출력이 같은지 확인한다",
      subtitle: "허용치를 먼저 정한다",
      diagram: { nodes: [REQ("평가용 입력"), N("base", "base 판", "hash 확인", C[0], R[1], "store"), N("ad", "adapter", "target 모양", C[1], R[1], "store"), N("ck", "재개 상태", "step·위치", C[1], R[0]), N("merge", "합친 weight", "W + sBA", C[0], R[2], "accent")], edges: [{ from: "base", to: "ad", dir: "both" }, { from: "req", to: "base" }, { from: "base", to: "merge" }, { from: "ad", to: "merge" }], highlight: ["merge"] },
      takeaway: "**합친 weight**의 logit 오차를 먼저 잰다",
      narration: "low-rank delta를 base에 더한 합친 weight는 같은 dtype이면 같은 선형 출력을 낸다. 반올림이 끼면 허용치와 task 지표로 비교한다.",
      mentions: ["합친 weight"],
    },
    {
      label: "다시 양자화",
      title: "4-bit로 다시 담으면 새 물건이 된다",
      subtitle: "따로 승인한다",
      diagram: { nodes: [REQ("평가용 입력"), N("base", "base 판", "hash 확인", C[0], R[1], "store"), N("ad", "adapter", "target 모양", C[1], R[1], "store"), N("merge", "합친 weight", "W + sBA", C[0], R[2]), N("req4", "새 4-bit", "오차 다시 생김", C[1], R[2], "warn")], edges: [{ from: "base", to: "ad", dir: "both" }, { from: "req", to: "base" }, { from: "base", to: "merge" }, { from: "merge", to: "req4" }], pulses: [{ from: "merge", to: "req4", kind: "payload" }], highlight: ["req4"] },
      takeaway: "**새 4-bit**는 checksum과 평가를 새로 한다",
      narration: "양자화 연산은 덧셈을 보존하지 않아, 합친 뒤 다시 4-bit로 담은 새 4-bit는 코드와 scale이 다른 artifact다. 따로 비교하고 승인한다.",
      mentions: ["새 4-bit"],
    },
  ],
};
