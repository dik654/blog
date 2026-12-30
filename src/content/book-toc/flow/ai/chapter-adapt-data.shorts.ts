import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { snakeFlow } from "./adapt-ontology-diagrams.ts";

/** 4권 4부 15장 ‘자료를 모으고 거른다’ 흐름. 부 그림의 15장 칸에서 확대한다(origin 222, 99).
 * 본문 대응: finetuning-data-sourcing → synthetic-training-data-recipes → korean-text-preprocessing → training-data-quality-gates → chat-format-and-loss-masking. */
const focus = snakeFlow({ path: ["4권 만들기", "도메인 맞춤", "자료 거르기"], origin: { x: 222, y: 99 } }, [
  ["공개 모델", "자료가 필요"],
  ["자료 모으기", "출처와 건수"],
  ["합성하기", "만들고 거름"],
  ["한글 다듬기", "보이지 않는 차"],
  ["품질 거르기", "누출·개인정보"],
  ["대화 형식", "손실 자리"],
  ["한 번 돌리기", "16장"],
]);

export const ADAPT_DATA_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-adapt-data",
  tag: "15장 자료",
  question: "자료는 어떻게 거를까?",
  scenes: [
    {
      label: "도입",
      title: "기록이 많아도 바로 학습 파일은 아니다",
      subtitle: "모으고 만들고 거른다",
      diagram: focus(0),
      takeaway: "**공개 모델**에 줄 자료를 다섯 번 손본다",
      narration: "공개 모델을 맞추려면 쌓인 기록을 그대로 넣을 수 없다. 모으고, 모자라면 만들고, 다듬고, 거른 뒤에 대화 형식으로 적는다.",
      mentions: ["공개 모델"],
    },
    {
      label: "15.1",
      title: "기록 12만 건이 합격 자료 2,200건으로 줄어든다",
      subtitle: "자료 모으기 글에서 확대",
      diagram: focus(1, { 0: "기록에서 모음", 1: "2,200건 남음" }),
      takeaway: "**자료 모으기**는 출처를 장부에 같이 적는다",
      narration: "자료 모으기의 도서관 사례는 기록 12만 건에서 시작해 2,200건을 남긴다(가정). 줄마다 어디서 왔는지도 함께 적어 둔다.",
      mentions: ["자료 모으기"],
    },
    {
      label: "15.2",
      title: "큰 모델이 만든 문답을 기계와 사람이 거른다",
      subtitle: "문서 조각 1,800개에서 시작",
      diagram: {
        ...focus(2, { 0: "문서 조각 1,800개", 2: "5,400→2,268" }),
        edges: [{ from: "s0", to: "s2" }],
        pulses: [{ from: "s0", to: "s2", kind: "request" }],
      },
      takeaway: "**합성하기**는 만드는 양보다 거름이 중요하다",
      narration: "합성하기 사례는 문서 조각 1,800개에서 출발한다. 조각마다 질문을 3개씩 만든다고 하자. 문답 5,400개 중 기계 검사를 통과한 문답은 2,268개다. 사람은 150건을 읽어 합격률을 잰다.",
      mentions: ["합성하기"],
    },
    {
      label: "15.3",
      title: "눈에 같은 한글이 서로 다른 문자열일 수 있다",
      subtitle: "한글 다듬기 글에서 확대",
      diagram: focus(3, { 0: "글자를 맞춤", 3: "NFC로 통일" }),
      takeaway: "**한글 다듬기**는 학습과 서빙에 똑같이 건다",
      narration: "한글 다듬기는 조합형과 완성형을 NFC 하나로 맞춘다. 같은 함수를 자료 만들기와 서빙 앱이 함께 불러 써야 어긋나지 않는다.",
      mentions: ["한글 다듬기"],
    },
    {
      label: "15.4",
      title: "같은 문서가 학습과 평가로 갈라지면 점수가 부푼다",
      subtitle: "품질 거르기 글에서 확대",
      diagram: focus(4, { 0: "새는 것 막음", 4: "출처로 나눔" }),
      takeaway: "**품질 거르기**에서 나누는 단위는 출처다",
      narration: "품질 거르기는 라벨, 중복, 누출, 개인정보, 분포를 본다. 문답 쌍이 아니라 문서 단위로 나눠야 처음 보는 글의 점수가 나온다.",
      mentions: ["품질 거르기"],
    },
    {
      label: "15.5",
      title: "파일 한 줄이 템플릿을 지나 토큰 문자열이 된다",
      subtitle: "대화 형식 글에서 확대",
      diagram: focus(5, { 0: "한 줄로 적음", 5: "응답에만 손실" }),
      takeaway: "**대화 형식**이 틀리면 답이 멈추지 않는다",
      narration: "대화 형식에서는 채팅 템플릿이 만든 문자열을 직접 읽는다. 끝 표지가 있는지, 손실이 응답 자리에만 걸리는지 학습 전에 확인한다.",
      mentions: ["대화 형식"],
    },
    {
      label: "다음",
      title: "만든 파일로 한 번 돌려 본다",
      subtitle: "다음: 한 번 돌리기",
      diagram: focus(6, { 0: "학습 파일 받음" }),
      takeaway: "다음 칸 **한 번 돌리기**에 결과를 넘긴다",
      narration: "16장은 한 번 돌리기다. 템플릿까지 확인한 학습 파일이 설정 한 장과 함께 들어간다.",
      mentions: ["한 번 돌리기"],
    },
  ],
};
