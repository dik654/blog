import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 4부 ‘공개 모델을 내 도메인에 맞춘다’ 흐름. 권 그림의 4부 칸(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)다.
 * 본문 대응: adapt-decide → adapt-data → adapt-train → adapt-eval-ship → adapt-small. 주인공 ‘공개 모델’은 분홍 원 점. */
const focus = snakeFlow({ path: ["4권 만들기", "도메인 맞춤"], origin: { x: 66, y: 173 } }, [
  ["공개 모델", "내려받은 그대로"],
  ["방법 정하기", "결핍과 후보"],
  ["자료 거르기", "학습 파일"],
  ["한 번 돌리기", "설정과 곡선"],
  ["합격 판정", "기준과 구간"],
  ["작은 모델", "분류·검색"],
]);

export const BUILD_ADAPT_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-adapt",
  tag: "4부 맞춤",
  question: "공개 모델을 어떻게 맞출까?",
  scenes: [
    {
      label: "출발",
      title: "받은 모델이 내 일에서는 틀린 답을 낸다",
      subtitle: "부의 흐름: 정하고 모으고 판정한다",
      diagram: focus(0),
      takeaway: "**공개 모델**을 내 일에 맞추는 순서를 따라간다",
      narration: "공개 모델을 그대로 쓰면 내 일에서 틀리는 답이 남는다. 무엇을 고칠지 정하는 데서 시작해 합격을 가르는 데까지 따라가 보자.",
      mentions: ["공개 모델"],
    },
    {
      label: "14장",
      title: "틀린 이유를 나누고 후보 모델을 거른다",
      subtitle: "다음 층에서 확대: 14장의 글 셋",
      diagram: focus(1, { 0: "오답 46건", 1: "후보와 어휘 확인" }),
      takeaway: "**방법 정하기**가 뒤의 자료 모양까지 정한다",
      narration: "방법 정하기에서는 오답 46건을 지식과 형식, 능력으로 나눈다. 후보 모델의 이용 조건과 크기, 한국어 처리 능력을 비교한다. 별도로 600자 문서가 512토큰 안에 들어갈지도 따져 본다.",
      mentions: ["방법 정하기"],
    },
    {
      label: "15장",
      title: "모은 자료를 거르고 파일 한 줄로 만든다",
      subtitle: "다음 층에서 확대: 15장의 글 다섯",
      diagram: focus(2, { 0: "후보에서 고름" }),
      takeaway: "**자료 거르기**를 지나야 학습 파일이 된다",
      narration: "15장은 자료 거르기를 다룬다. 어디서 모을지, 겹치거나 새는 것은 없는지, 대화 한 건이 어떤 문자열이 되는지를 차례로 확인한다.",
      mentions: ["자료 거르기"],
    },
    {
      label: "16장",
      title: "메모리를 견적한 뒤 학습을 돌린다",
      subtitle: "다음 층에서 확대: 16장의 글",
      diagram: focus(3, { 0: "학습 파일 받음" }),
      takeaway: "**한 번 돌리기**의 끝에는 곡선과 어댑터가 남는다",
      narration: "16장에서는 한 번 돌리기를 해 본다. 메모리를 먼저 견적하고 설정을 한 장에 적은 다음, 손실 곡선으로 어디가 틀렸는지 읽는다.",
      mentions: ["한 번 돌리기"],
    },
    {
      label: "17장",
      title: "점수가 올랐다는 말을 구간과 기준으로 따진다",
      subtitle: "다음 층에서 확대: 17장의 글 셋",
      diagram: focus(4, { 0: "어댑터 붙음" }),
      takeaway: "**합격 판정**은 학습 전에 적은 기준으로 한다",
      narration: "합격 판정에서는 점수가 오른 폭을 신뢰구간과 함께 읽는다. 학습 후 기준을 넘겨도 서버에 올려 다시 확인한다. 200문항을 푼 예에서는 정답률이 78%에서 74.5%로 내려가 합격선 75%에 한 문항이 모자란다.",
      mentions: ["합격 판정"],
    },
    {
      label: "18장",
      title: "생성 모델이 아닌 작은 모델도 맞춰 본다",
      subtitle: "다음 층에서 확대: 18장의 글 둘",
      diagram: { ...focus(5, { 0: "새 과제 두 가지", 5: "뉴스·위키 문단" }), edges: [], pulses: [] },
      takeaway: "**작은 모델**은 분류와 검색 두 사례로 본다",
      narration: "이번에는 작은 모델로 두 과제를 따로 푼다. 뉴스 제목은 일곱 주제로 분류한다. 위키 문단을 찾는 임베딩 모델은 사람이 쓴 질의 213개로 평가한다.",
      mentions: ["작은 모델"],
    },
  ],
};
