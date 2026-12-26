import type { ShortExplainerSpec, ShortNode, ShortScene } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 흐름 그림. 본문 대응: overview(1절), cards(3절), heat(5절), reading(6절).
 * 숫자는 본문의 값만 쓴다(가정 표시는 본문과 같다).
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const S = (
  label: string,
  title: string,
  subtitle: string,
  nodes: ShortNode[],
  from: string,
  to: string,
  highlight: string[],
  takeaway: string,
  narration: string,
  mentions: string[],
): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight },
  takeaway,
  narration,
  mentions,
});

export const OD_OVERVIEW: ShortExplainerSpec = {
  id: "od-overview",
  tag: "폰 속 모델",
  question: "초당 몇 토큰일까?",
  scenes: [
    S("모델", "4비트 15억 모델을 폰에 올린다", "사용자는 한 명, 배치 1",
      [N("m", "15억 모델", "4비트", 0, 0, "accent"), N("p", "폰", "배치 1", 1, 1, "store")], "m", "p", ["m"],
      "**15억 모델**이 **폰**에서 한 사람을 상대한다",
      "4비트로 줄인 15억 모델을 폰에 올리면 읽은 가중치를 함께 나눌 다른 요청이 없다.", ["15억 모델", "폰"]),
    S("상한", "속도는 읽는 폭에 먼저 막힌다", "연산보다 메모리",
      [N("p", "폰", "배치 1", 1, 1, "muted"), N("bw", "읽기 폭", "좁은 메모리", 0, 2, "accent")], "bw", "p", ["bw"],
      "**읽기 폭**이 속도의 상한을 정한다",
      "토큰마다 가중치를 읽어야 하므로 폰의 좁은 읽기 폭이 속도를 거의 정한다.", ["읽기 폭"]),
    S("조건", "칩과 열이 상한을 더 깎는다", "NPU와 발열",
      [N("bw", "읽기 폭", "좁은 메모리", 0, 2, "muted"), N("npu", "NPU", "이득 제한", 1, 2, "warn"), N("heat", "발열", "처리량 하락", 1, 3, "warn")], "bw", "npu", ["npu", "heat"],
      "**NPU**와 **발열**은 따로 확인한다",
      "NPU로 넘긴 이득과 오래 돌릴 때의 발열은 공개된 측정으로 따로 따라간다.", ["NPU", "발열"]),
  ],
};

export const OD_CARDS: ShortExplainerSpec = {
  id: "od-cards",
  tag: "카드 두 줄",
  question: "두 줄은 말이 될까?",
  scenes: [
    S("두 줄", "같은 폰, 같은 엔진의 두 모델", "CPU·llama.cpp·Q4_0",
      [N("a", "1.2B", "719MB", 0, 0, "accent"), N("b", "1.7B", "1,306MB", 1, 1, "base")], "a", "b", ["a", "b"],
      "**1.2B**와 **1.7B**를 같은 조건에서 비교한다",
      "한 카드의 표에서 1.2B는 719MB, Qwen3 1.7B는 1,306MB를 쓴다. 공급자가 잰 값이다.", ["1.2B", "1.7B"]),
    S("곱하기", "속도에 메모리를 곱해 본다", "70과 40토큰/초",
      [N("a", "1.2B", "719MB", 0, 0, "muted"), N("b", "1.7B", "1,306MB", 1, 1, "muted"), N("x", "곱", "약 50GB/s", 0, 2, "accent")], "a", "x", ["x"],
      "둘 다 **약 50GB/s**로 모인다",
      "70 × 0.719와 40 × 1.306의 곱은 약 50GB/s와 약 52GB/s다. 메모리에는 KV와 실행 환경도 섞여 있다.", ["약 50GB/s"]),
    S("견주기", "논문의 읽기 폭 아래에 놓인다", "정황이지 증명은 아님",
      [N("x", "곱", "약 50GB/s", 0, 2, "base"), N("bw", "논문 폭", "57~60GB/s", 1, 3, "store")], "x", "bw", ["bw"],
      "**논문 폭**과 어긋나지 않는 정황이다",
      "곱한 값이 논문 폭 57~60GB/s보다 낮아 대역폭 한계와 모순되지 않는다. 기기가 다른 측정이라 증명은 아니다.", ["57~60GB/s", "논문 폭"]),
  ],
};

export const OD_HEAT: ShortExplainerSpec = {
  id: "od-heat",
  tag: "오래 돌릴 때",
  question: "열과 전기는 얼마?",
  scenes: [
    S("반복", "같은 질문을 스무 번 반복한다", "한 연구의 지속 부하",
      [N("q", "질문", "20번 반복", 0, 0, "accent"), N("p", "휴대폰", "지속 부하", 1, 1)], "q", "p", ["q"],
      "**20번 반복**해야 지속 속도가 보인다",
      "Qwen2.5 1.5B에 258토큰 질문을 20번 반복해 지속 속도를 쟀다.", ["20번 반복"]),
    S("하락", "두 번 만에 절반 가까이 내려간다", "한 휴대폰의 결과",
      [N("p", "휴대폰", "지속 부하", 1, 1, "muted"), N("t", "처리량", "절반 가까이", 0, 2, "warn")], "p", "t", ["t"],
      "**처리량**이 식은 값의 **절반 가까이**로 떨어진다",
      "한 휴대폰은 처리량이 절반 가까이 떨어졌다. 다른 휴대폰은 주파수 바닥 때문에 추론이 끝났다고 한다.", ["처리량", "절반 가까이"]),
    S("에너지", "전력을 속도로 나눈다", "토큰당 줄",
      [N("t", "처리량", "토큰/초", 0, 2, "muted"), N("j", "토큰 에너지", "J/토큰", 1, 3, "accent")], "t", "j", ["j"],
      "**토큰 에너지**는 속도와 따로 본다",
      "전력을 처리량으로 나누면 토큰 에너지가 나온다. 느린 장치도 토큰당 줄은 비슷할 수 있다.", ["토큰 에너지"]),
  ],
};

export const OD_READING: ShortExplainerSpec = {
  id: "od-reading",
  tag: "속도 한 줄",
  question: "무엇이 빠졌을까?",
  scenes: [
    S("한 줄", "초당 52토큰, 조건은 어디에", "카드의 주장",
      [N("c", "카드", "52토큰/초", 0, 0, "accent"), N("q", "질문", "다섯 가지", 1, 1)], "c", "q", ["c"],
      "**카드** 한 줄만으로는 비교할 수 없다",
      "카드가 적은 52토큰/초를 다른 줄과 견주려면 다섯 가지 조건이 있어야 한다.", ["카드", "52토큰/초"]),
    S("조건", "엔진·비트·길이·반복·메모리", "다섯 조건",
      [N("q", "질문", "다섯 가지", 1, 1, "muted"), N("e", "설정", "엔진·비트", 0, 2, "accent"), N("r", "상태", "길이·반복", 1, 2, "accent")], "q", "e", ["e", "r"],
      "**설정**과 **상태**가 같아야 견준다",
      "설정은 엔진과 비트 수를, 상태는 입력 길이와 몇 번째 반복인지를 묻는다. 남은 하나는 다음 장면에서 본다.", ["설정", "상태"]),
    S("메모리", "메모리 제한이 걸린 줄", "3GB에서 30토큰/초",
      [N("r", "상태", "길이·반복", 1, 2, "muted"), N("m", "메모리", "약 3GB", 0, 3, "warn")], "r", "m", ["m"],
      "**메모리** 제한이 속도를 52에서 30으로 낮춘다",
      "MiniCPM5 소개 글은 약 3GB에서 30토큰/초라고 적는다. 선반입 실패가 얼마를 차지하는지는 밝히지 않았다.", ["메모리", "약 3GB"]),
  ],
};
