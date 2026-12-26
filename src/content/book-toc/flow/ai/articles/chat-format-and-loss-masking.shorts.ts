// 장면 1 overview, 장면 2 file-line, 장면 3 template, 장면 4 read-back, 장면 5 mistakes, 장면 6 loss, 장면 7 multi-turn, 장면 8 checklist, 장면 9 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { bigScenes } from "./adapt-head-flow-bd14-15.ts";

/**
 * 글 머리 큰 그림: ai/chat-format-and-loss-masking(4권 4부 15장 다섯째 글). 장 그림의 "대화 형식" 칸을 확대한다.
 * 숫자는 모두 글의 것이다(장난감 분절 47토큰, 손실 9칸, max_length 1,024).
 */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "대화 형식"], origin: { x: 222, y: 173 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-data-chat",
  tag: "대화 형식",
  question: "왜 답이 안 멈출까?",
  scenes: bigScenes(ZOOM, "자료가 필요", [
    {
      add: ["답이 안 끝", "차례를 지어냄"],
      label: "증상",
      title: "학습이 끝났는데 답이 멈추지 않는다",
      subtitle: "파일의 대화는 멀쩡하다(가정)",
      takeaway: "**답이 안 끝** 나면 파일 밖을 본다",
      narration: "공개 모델을 LoRA로 맞췄더니 답이 안 끝나고 사용자 차례를 지어낸다. 원인은 파일과 모델 사이의 변환에 있다.",
      mentions: ["공개 모델", "답이 안 끝"],
      notes: ["파일이 아니라 토큰을 배움", "손실이 걸린 칸이 정함"],
    },
    {
      add: ["JSONL 한 줄", "역할·내용"],
      label: "파일",
      title: "학습 파일은 한 줄이 학습 예 하나다",
      subtitle: "messages, prompt·completion, text",
      takeaway: "**JSONL 한 줄**의 모양이 손실 자리를 정한다",
      narration: "대화형은 역할과 내용의 목록이고 prompt와 completion을 나누면 완성 쪽만 배운다. JSONL 한 줄은 그대로 모델에 가지 않는다.",
      mentions: ["JSONL 한 줄"],
    },
    {
      add: ["템플릿", "역할 표지"],
      label: "변환",
      title: "템플릿이 역할 표지를 끼워 문자열을 만든다",
      subtitle: "모델마다 제어 토큰이 다르다",
      takeaway: "같은 대화도 **템플릿**마다 다른 문자열이다",
      narration: "토크나이저의 템플릿은 Jinja 프로그램이다. 내 입맛대로 고치면 사전학습 뒤에 본 모양과 달라져 다시 가르치는 일에 가깝다.",
      mentions: ["템플릿"],
    },
    {
      add: ["47토큰", "손실 9칸"],
      label: "읽기",
      title: "토큰으로 풀어 라벨이 산 칸을 글자로 읽는다",
      subtitle: "장난감 분절의 값",
      takeaway: "**47토큰** 가운데 손실은 9칸",
      narration: "시스템 12, 사용자 22, 응답 머리 3, 본문 8, 끝 표지 1, 줄바꿈 1이면 47토큰이다. 손실은 본문과 끝 표지 9칸에만 걸린다.",
      mentions: ["47토큰"],
    },
    {
      add: ["1,450−1,024", "426토큰 잘림"],
      label: "실수",
      title: "증상에서 원인으로 거꾸로 짚는다",
      subtitle: "끝 표지·잘림·서빙 템플릿",
      takeaway: "**1,450−1,024** 토큰이 끝 표지와 함께 사라진다",
      narration: "기본 max_length를 넘는 예는 1,450−1,024로 426토큰이 뒤에서 잘린다. 학습과 서빙의 템플릿이 다른 실수도 흔하다.",
      mentions: ["1,450−1,024"],
    },
    {
      add: ["응답 손실", "60/220칸"],
      label: "손실",
      title: "손실은 보통 응답에만 건다",
      subtitle: "대화형은 설정을 켜야 한다",
      takeaway: "기본은 **응답 손실**, 자료가 적으면 견줘 본다",
      narration: "220토큰 예에서 응답 손실은 60칸만 평균한다. 전체에 걸면 73퍼센트가 질문 베끼기에 쓰인다.",
      mentions: ["응답 손실"],
    },
    {
      set: { 2: ["여러 차례", "마지막 답"] },
      label: "차례",
      title: "여러 차례 대화는 어느 답에 걸지 정한다",
      subtitle: "시스템 프롬프트 변형도 섞는다",
      takeaway: "**여러 차례** 대화는 마지막 답만 걸 수 있다",
      narration: "여러 차례 대화에서 앞 답까지 정답으로 배우지 않으려면 앞을 prompt에, 마지막 답만 completion에 둔다.",
      mentions: ["여러 차례"],
    },
    {
      set: { 1: ["점검 다섯", "5분"] },
      label: "점검",
      title: "학습 전에 예 한 건을 풀어 읽는다",
      subtitle: "끝·시작·라벨·길이·서빙",
      takeaway: "**점검 다섯**을 지난 파일로 학습한다",
      narration: "마지막 30자, 앞 토큰 셋, 산 라벨, 길이 최대, 서빙 문자열의 점검 다섯은 학습 예 한 건으로 끝난다.",
      mentions: ["점검 다섯"],
    },
    {
      set: { 0: ["공개 모델", "확인 범위"] },
      label: "확인",
      title: "문서로 확인한 것과 못 본 것을 가른다",
      subtitle: "라이브러리 출력은 못 얻었다",
      takeaway: "**공개 모델**마다 라벨을 직접 찍어 본다",
      narration: "TRL 문서의 기본값은 확인했고 47토큰은 장난감 분절이다. 쓰는 공개 모델의 토큰과 라벨은 직접 읽어야 한다.",
      mentions: ["공개 모델"],
    },
  ]),
};
