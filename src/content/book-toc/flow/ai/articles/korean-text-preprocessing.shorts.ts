// 장면 1 overview, 장면 2 nfc, 장면 3 compat, 장면 4 clean, 장면 5 serving, 장면 6 lang, 장면 7 table, 장면 8 morph, 장면 9 parsing, 장면 10 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { bigScenes } from "./adapt-head-flow-bd14-15.ts";

/**
 * 글 머리 큰 그림: ai/korean-text-preprocessing(4권 4부 15장 셋째 글). 장 그림의 "한글 다듬기" 칸을 확대한다.
 * 숫자는 모두 글에서 직접 실행한 값이다(GPT-2 39 대 111, 57글자 → 34글자, 한글 비율 0.41).
 */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "한글 다듬기"], origin: { x: 66, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-data-korean",
  tag: "한국어 다듬기",
  question: "같아 보이면 같은 글?",
  scenes: bigScenes(ZOOM, "자료가 필요", [
    {
      add: ["같은 이름", "비교는 거짓"],
      label: "같음",
      title: "눈으로 같은 파일 이름이 같지 않다고 나온다",
      subtitle: "글자 수 10과 16(가상)",
      takeaway: "**같은 이름** 둘이 다른 문자열이다",
      narration: "공개 모델에 넣을 자료를 정리하다 같은 이름이 두 번 나왔다. UTF-8 바이트가 20과 38이라 컴퓨터에는 다른 글이다.",
      mentions: ["공개 모델", "같은 이름"],
      notes: ["완성형과 조합형", "눈으로는 구별 못 함"],
    },
    {
      add: ["NFC", "완성형 통일"],
      label: "통일",
      title: "조합형이 들어오면 토큰이 세 배까지 는다",
      subtitle: "GPT-2에서 39 대 111",
      takeaway: "자료의 첫 줄에 **NFC**를 둔다",
      narration: "영어 위주 토크나이저는 조합형을 토큰 111개로, 완성형을 39개로 쪼갠다. NFC를 먼저 걸면 한 모양이 된다.",
      mentions: ["NFC"],
    },
    {
      add: ["NFKC", "비교 열쇠만"],
      label: "접기",
      title: "호환 문자 접기는 ㅋㅋㅋ의 코드를 바꿔 놓는다",
      subtitle: "학습 본문에는 걸지 않는다",
      takeaway: "**NFKC**는 중복을 찾거나 정답을 비교할 때만 쓴다",
      narration: "NFKC는 ㅋ을 조합용 초성으로 바꾼다. 이 예에서는 학습 본문과 사용자 입력에 NFC만 적용한다. NFKC를 적용한 값은 비교용으로 따로 둔다.",
      mentions: ["NFKC"],
    },
    {
      add: ["한 함수", "34글자"],
      label: "함수",
      title: "통일할 것은 한 함수에 적고 나머지는 남긴다",
      subtitle: "BOM·폭 없는 공백·줄바꿈",
      takeaway: "보이지 않는 차이만 **한 함수**로 지운다",
      narration: "한 함수를 지나면 57글자 입력이 34글자가 된다. 대소문자, 숫자 표기, 띄어쓰기는 학습 입력에 그대로 남긴다.",
      mentions: ["한 함수"],
    },
    {
      add: ["서빙 입력", "같은 함수"],
      label: "서빙",
      title: "학습에 건 처리는 서빙에도 똑같이 건다",
      subtitle: "두 번 걸어도 값이 같다",
      takeaway: "**서빙 입력**도 같은 파일의 함수를 지난다",
      narration: "자료 만들기와 서빙 앱이 같은 파일의 함수를 부른다. 그래야 서빙 입력이 학습 때 못 본 모양으로 들어오지 않는다.",
      mentions: ["서빙 입력"],
    },
    {
      add: ["문단 언어", "한글 비율"],
      label: "언어",
      title: "언어는 문서가 아니라 문단 단위로 가른다",
      subtitle: "정규화 다음에 판별한다",
      takeaway: "**문단 언어**는 정규화 뒤에 정한다",
      narration: "문단 언어는 한글 음절의 비율로 가른다. 조합형 문단은 0.0이 되어 사라지므로 NFC를 먼저 건다.",
      mentions: ["문단 언어"],
    },
    {
      add: ["여섯 가지", "한국어 함정"],
      label: "챙김",
      title: "띄어쓰기·초성체·문체·숫자를 따로 챙긴다",
      subtitle: "학습 입력은 되도록 둔다",
      takeaway: "**여섯 가지**는 대개 비교할 때만 고친다",
      narration: "띄어쓰기와 숫자 표기 같은 여섯 가지를 살핀다. 문체는 비율을 재고, 금액은 평가에서 숫자로 바꿔 비교한다.",
      mentions: ["여섯 가지"],
    },
    {
      set: { 2: ["형태소", "검색 색인만"] },
      label: "분석",
      title: "형태소 분석은 낱말로 찾는 색인에만 쓴다",
      subtitle: "사용자 사전이 필요할 수 있다",
      takeaway: "모델 입력에는 **형태소** 분석을 안 붙인다",
      narration: "Kiwi는 근저당권을 둘로 쪼갰다. 형태소 분석은 어휘 검색 색인에 쓰고 색인과 질의에 같은 사전을 쓴다.",
      mentions: ["형태소"],
    },
    {
      set: { 4: ["문서 뽑기", "머리말 제거"] },
      label: "추출",
      title: "문서에서 뽑은 글은 머리말과 끊긴 줄을 고친다",
      subtitle: "가상의 3쪽에 두 규칙",
      takeaway: "**문서 뽑기** 뒤에는 몇 쪽을 직접 읽는다",
      narration: "문서 뽑기 뒤에 반복 머리말과 쪽 번호를 지우고 끊긴 문장을 잇는다. 전체에 적용하기 전에 눈으로 확인한다.",
      mentions: ["문서 뽑기"],
    },
    {
      set: { 0: ["공개 모델", "확인 범위"] },
      label: "확인",
      title: "직접 돌린 값과 못 확인한 것을 나눠 적는다",
      subtitle: "토큰 수는 두 파일의 값",
      takeaway: "**공개 모델**마다 같은 몇 줄을 다시 돌린다",
      narration: "출력은 직접 실행했지만 다른 모델에 그대로 옮기지 않는다. 새 공개 모델에서는 토큰 수를 다시 센다.",
      mentions: ["공개 모델"],
    },
  ]),
};
