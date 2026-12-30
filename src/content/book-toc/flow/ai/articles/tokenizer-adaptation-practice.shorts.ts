// 장면 1 overview, 장면 2 count, 장면 3 read, 장면 4 roundtrip, 장면 5 add, 장면 6 init, 장면 7 not-add, 장면 8 build, 장면 9 swap, 장면 10 versions, 장면 11 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { bigScenes } from "./adapt-head-flow-bd14-15.ts";

/**
 * 글 머리 큰 그림: ai/tokenizer-adaptation-practice(4권 4부 14장 셋째 글). 장 그림의 "토큰 세기" 칸을 확대한다.
 * 구체물은 평균 600자 한국어 문서와 512토큰 칸이다. 숫자는 모두 글의 값이다.
 */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "토큰 세기"], origin: { x: 66, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-tok-adapt",
  tag: "토크나이저",
  question: "내 글은 몇 토큰일까?",
  scenes: bigScenes(ZOOM, "어휘 미확인", [
    {
      add: ["600자 문서", "512칸"],
      label: "출발",
      title: "600자 문서가 512토큰 칸에 들어갈까?",
      subtitle: "GPT-2로 잰 비율을 적용하면 약 1,356토큰",
      takeaway: "이 예에서 모델이 읽는 분량은 **600자 문서**의 약 38%다",
      narration: "공개 모델마다 어휘가 다르다. 한국어 세 문장 138자를 GPT-2로 세니 312토큰이었다. 글자당 2.26토큰으로 가정하면 600자 문서는 약 1,356토큰이다. 512칸에는 앞부분 약 226자만 들어간다.",
      mentions: ["공개 모델", "600자 문서"],
      notes: ["평균 600자, 한 번에 512토큰", "세 문장에서 글자당 2.26토큰"],
    },
    {
      add: ["용어·문서", "200개·100건"],
      label: "세기",
      title: "내 용어와 문서를 후보 토크나이저로 센다",
      subtitle: "tokenizer.json 한 파일이면 된다",
      takeaway: "**용어·문서**를 세는 데 몇 분이면 된다",
      narration: "내 분야 용어 200개와 문서 100건을 후보마다 센다. 모델 전체를 받을 필요 없이 토크나이저 파일 하나로 용어·문서를 재 본다.",
      mentions: ["용어·문서"],
    },
    {
      add: ["글자당 토큰", "2.26·0.80·0.54"],
      label: "읽기",
      title: "표에서 글자당 토큰과 조각, 칸 비율을 읽는다",
      subtitle: "GPT-2, Qwen3-8B, KLUE-RoBERTa",
      takeaway: "**글자당 토큰**이 비용과 길이를 정한다",
      narration: "같은 한국어 세 문장에서 글자당 토큰 수는 GPT-2가 2.26, Qwen3-8B가 0.80, 한국어 인코더 KLUE-RoBERTa가 0.54다. 단어를 어디서 나눴는지, 문서의 몇 퍼센트가 한도 안에 들어가는지도 본다.",
      mentions: ["글자당 토큰"],
    },
    {
      add: ["왕복 검사", "NFC"],
      label: "왕복",
      title: "인코딩했다가 풀어 원문이 돌아오는지 본다",
      subtitle: "조합형 여덟 글자는 코드 포인트 22개",
      takeaway: "**왕복 검사**에서 정규화 문제가 드러난다",
      narration: "문서를 인코딩했다가 디코딩해 NFC 원문과 견준다. 조합형 한글이나 낯선 글자가 있으면 왕복 검사에서 걸릴 수 있다.",
      mentions: ["왕복 검사"],
    },
    {
      add: ["더한 토큰", "[이름1]·<표>"],
      label: "더하기",
      title: "토큰을 더할 때 임베딩 표의 여유 줄을 확인한다",
      subtitle: "16토큰 문장이 12토큰으로 준다",
      takeaway: "**더한 토큰** 두 개는 기존 표의 여유 줄에 들어간다",
      narration: "더한 토큰의 번호는 151,669와 151,670이다. 이 모델에는 여유 줄이 267개 있어 두 표지를 넣어도 표를 늘릴 필요가 없다.",
      mentions: ["더한 토큰"],
    },
    {
      add: ["빈 줄", "채워서 학습"],
      label: "채우기",
      title: "빈 줄은 기존 임베딩의 분포에 맞춰 채우고 따로 학습한다",
      subtitle: "LoRA면 학습 대상에 따로 넣는다",
      takeaway: "**빈 줄**은 채우고 학습해야 쓸 만해진다",
      narration: "새 줄은 기존 임베딩 분포에서 뽑아 채운다. LoRA로 기반 가중치를 얼리면 빈 줄을 학습 대상에 따로 넣어야 한다.",
      mentions: ["빈 줄"],
    },
    {
      set: { 5: ["더한 토큰", "대개 안 더함"] },
      label: "안 더함",
      title: "용어당 30번으로는 새 줄을 정하기 어렵다",
      subtitle: "3,000 × 2 ÷ 200 = 30번(가정)",
      takeaway: "용어 몇 개면 **더한 토큰** 없이 간다",
      narration: "용어를 더하면 조각 조합에서 배운 지식이 끊긴다. 용어당 30번쯤이면 더한 토큰보다 표기 통일이나 프롬프트가 먼저다.",
      mentions: ["더한 토큰"],
    },
    {
      add: ["새 어휘", "네 가지 결정"],
      label: "새로",
      title: "새로 학습할 때는 네 가지를 먼저 정한다",
      subtitle: "바이트 수준, 크기, 말뭉치, 정규화",
      takeaway: "**새 어휘**는 바이트 수준이면 미등록 토큰이 없다",
      narration: "가상 말뭉치에서 글자 수준은 낯선 글자를 미등록 토큰 23개로 바꾸고 바이트 수준은 0개였다. 새 어휘의 크기는 표 크기가 된다.",
      mentions: ["새 어휘"],
    },
    {
      set: { 7: ["번호 뒤바뀜", "1234번이 다름"] },
      label: "바꾸기",
      title: "토크나이저만 바꾸면 번호의 뜻이 전부 어긋난다",
      subtitle: "1234번: Item, 삭, put",
      takeaway: "**번호 뒤바뀜** 때문에 다시 학습해야 한다",
      narration: "같은 번호 1234가 어휘마다 다른 조각이다. 공개 모델에 다른 토크나이저를 붙이면 번호 뒤바뀜으로 임베딩 줄의 뜻이 어긋난다.",
      mentions: ["번호 뒤바뀜"],
    },
    {
      set: { 0: ["공개 모델", "판 번호 기록"] },
      label: "판",
      title: "코드와 숫자는 도구 판 번호와 함께 적는다",
      subtitle: "1.0.1에는 encode가 없다",
      takeaway: "**공개 모델**의 판과 도구 판을 함께 적는다",
      narration: "tokenizers 1.0.1에서는 compile() 뒤에야 encode를 쓸 수 있다. 공개 모델의 토큰 수와 함께 도구 판 번호를 적어 둔다.",
      mentions: ["공개 모델"],
    },
    {
      set: { 1: ["확인 범위", "학습은 안 함"] },
      label: "확인",
      title: "토큰 수는 직접 돌렸고 확장 학습은 돌리지 못했다",
      subtitle: "GPU가 없어 코드는 읽기만",
      takeaway: "**확인 범위**는 직접 돌린 값까지",
      narration: "토큰 수와 조각 경계는 직접 돌린 값이다. 토큰을 더한 뒤의 학습 코드는 확인 범위 밖이라 소스에서 설명만 읽었다.",
      mentions: ["확인 범위"],
    },
  ]),
};
