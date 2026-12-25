import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: line(4절)의 파일 한 줄 → precheck(5절)의 문자열 점검.
 * 한 줄 = system 한 문장 + user(근거 조각 셋 + 질문) + assistant(인용한 답). 손실은 assistant 칸에만 건다.
 */
const SRC: ShortNode = { id: "src", label: "근거 조각", role: "검색이 준 셋", x: C[1], y: R[1], tone: "store" };
const USER = (tone: ShortNode["tone"] = "base"): ShortNode => ({ id: "user", label: "user 칸", role: "근거 + 질문", x: C[0], y: R[1], tone });
const SYS: ShortNode = { id: "sys", label: "system 칸", role: "지침 4종 중 하나", x: C[0], y: R[0], tone: "base" };
const ASST: ShortNode = { id: "asst", label: "assistant 칸", role: "인용한 답", x: C[0], y: R[2], tone: "accent" };
const LOSS: ShortNode = { id: "loss", label: "손실", role: "답 칸만 계산", x: C[1], y: R[2], tone: "accent" };
const END: ShortNode = { id: "end", label: "끝 표지", role: "답 끝에 있어야", x: C[0], y: R[3], tone: "warn" };
const CHECK: ShortNode = { id: "check", label: "문자열 점검", role: "찍어서 읽기", x: C[1], y: R[3], tone: "store" };

export const GROUNDED_QA_ONELINE_SHORT: ShortExplainerSpec = {
  id: "grounded-qa-one-line",
  tag: "파일 한 줄",
  question: "근거 조각과 질문은 어떤 문자열이 되고, 손실은 어디에 걸릴까?",
  scenes: [
    {
      label: "user",
      title: "user 칸에는 근거와 질문이 함께",
      subtitle: "검색이 준 조각 셋이 질문 앞에 붙습니다",
      diagram: {
        nodes: [USER(), SRC],
        edges: [{ from: "src", to: "user", label: "붙임" }],
        marks: [{ x: 144, y: 150, text: "법령명과 조 번호가 붙은 조각", anchor: "middle", tone: "muted" }, { x: 144, y: 200, text: "추론 때와 같은 모양으로", anchor: "middle", tone: "muted" }],
        pulses: [{ from: "src", to: "user", kind: "payload" }],
        highlight: ["user"],
      },
      takeaway: "근거 **조각 셋**과 질문이 user 칸 하나입니다",
      narration: "추론 때와 같은 모양으로, 검색이 준 조문 조각 셋을 질문 앞에 붙여 user 칸을 만듭니다. 조각마다 법령명과 조 번호가 붙어 있어야 모델이 인용할 이름이 생깁니다.",
      mentions: ["근거 조각", "user 칸"],
    },
    {
      label: "system",
      title: "system 칸은 한 문장에 묶지 않기",
      subtitle: "같은 뜻의 문장 셋과 없음을 섞습니다",
      diagram: {
        nodes: [SYS, USER(), SRC],
        edges: [{ from: "src", to: "user", label: "붙임" }, { from: "sys", to: "user", label: "앞에" }],
        highlight: ["sys"],
      },
      takeaway: "지침은 **네 모양**으로 섞어 둡니다",
      narration: "근거 안에서만 답하라는 지침을 system 칸에 한 문장으로 고정하면 지침이 바뀌었을 때 무너집니다. 같은 뜻의 문장 셋과 지침이 없는 경우를 user 앞에 섞어 학습합니다.",
      mentions: ["system 칸"],
    },
    {
      label: "assistant",
      title: "assistant 칸은 인용한 답",
      subtitle: "조 번호를 괄호로 밝힌 문장입니다",
      diagram: {
        nodes: [SYS, USER(), SRC, ASST],
        edges: [{ from: "src", to: "user", label: "붙임" }, { from: "sys", to: "user", label: "앞에" }, { from: "user", to: "asst", label: "다음" }],
        pulses: [{ from: "user", to: "asst", kind: "payload" }],
        highlight: ["asst"],
      },
      takeaway: "답은 **조 번호를 괄호로** 밝힌 문장입니다",
      narration: "질문 다음 차례가 assistant 칸이고, 여기에 근거 안의 내용만 쓰고 끝에 법령명과 조 번호를 괄호로 밝힌 답을 둡니다. 근거에 없으면 없다는 고정 문장을 둡니다.",
      mentions: ["assistant 칸", "다음"],
    },
    {
      label: "손실",
      title: "손실은 답 칸에만",
      subtitle: "근거와 질문은 읽기만 하고 맞히지 않습니다",
      diagram: {
        nodes: [SYS, USER(), SRC, ASST, LOSS],
        edges: [{ from: "src", to: "user", label: "붙임" }, { from: "sys", to: "user", label: "앞에" }, { from: "user", to: "asst", label: "다음" }, { from: "loss", to: "asst", label: "켬" }],
        highlight: ["loss"],
      },
      takeaway: "맞히는 연습은 **답 칸에서만** 합니다",
      narration: "근거 조각까지 손실에 넣으면 모델이 조문을 외우는 연습을 합니다. 답 칸에만 손실을 걸어야 근거를 읽고 답을 쓰는 버릇을 배웁니다.",
      mentions: ["손실"],
    },
    {
      label: "끝 표지",
      title: "답 끝의 끝 표지까지 학습에",
      subtitle: "없으면 사용자 차례까지 지어냅니다",
      diagram: {
        nodes: [SYS, USER(), SRC, ASST, LOSS, END],
        edges: [{ from: "src", to: "user", label: "붙임" }, { from: "sys", to: "user", label: "앞에" }, { from: "user", to: "asst", label: "다음" }, { from: "loss", to: "asst", label: "켬" }, { from: "asst", to: "end", label: "끝맺음" }],
        highlight: ["end"],
      },
      takeaway: "끝 표지가 빠지면 답이 **끝나지 않습니다**",
      narration: "답 끝의 끝 표지가 문자열에도 손실 위치에도 있어야 모델이 멈추는 법을 배웁니다. 길이 제한으로 답 끝이 잘리면 끝 표지가 사라지므로 길이를 미리 잽니다.",
      mentions: ["끝 표지"],
    },
    {
      label: "점검",
      title: "예 하나를 문자열로 찍어 읽기",
      subtitle: "학습 전에 사람이 한 번 봅니다",
      diagram: {
        nodes: [SYS, USER(), SRC, ASST, LOSS, END, CHECK],
        edges: [{ from: "src", to: "user", label: "붙임" }, { from: "sys", to: "user", label: "앞에" }, { from: "user", to: "asst", label: "다음" }, { from: "loss", to: "asst", label: "켬" }, { from: "asst", to: "end", label: "끝맺음" }, { from: "end", to: "check", label: "확인" }],
        highlight: ["check"],
      },
      takeaway: "문자열을 **눈으로 읽은 뒤** 학습을 시작합니다",
      narration: "한 줄을 채팅 템플릿에 통과시켜 문자열과 토큰 번호로 찍는 문자열 점검에서, 손실이 켜진 글자가 답 칸뿐인지와 끝 표지가 있는지 읽습니다. 이 한 번이 몇 시간의 학습을 아낍니다.",
      mentions: ["문자열 점검"],
    },
  ],
};
