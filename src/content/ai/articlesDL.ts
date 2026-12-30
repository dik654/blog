import type { Article } from "../types";
import { dlNlpArticles } from "./articlesDL2";
import { dlFoundation2Articles, dlVisionArticles } from "./articlesDL3";

// ── Foundations (읽기 순서: 공통 수학 → 퍼셉트론 → 신경망 → 활성화 → 역전파 → 옵티마이저 → 목적함수) ──
export const dlFoundationArticles: Article[] = [
  {
    slug: "deep-learning-overview",
    title: "딥러닝의 출발점: 표현을 층으로 쌓는 이유",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 입력을 다른 숫자로 바꾸면 풀 수 있는 문제가 생긴다"
  },
  {
    "id": "black-box",
    "title": "2. 관측한 값과 답 사이에 바꿔 적는 단계를 둔다"
  },
  {
    "id": "case",
    "title": "3. 네 입력을 같은 계산 규칙으로 처리해 보자"
  },
  {
    "id": "shape",
    "title": "4. 음수를 지우는 동작이 입력 사이의 관계를 바꾼다"
  },
  {
    "id": "why-parts",
    "title": "5. 중간 단계 없이 한 번에 더하기만 하면 왜 실패할까?"
  },
  {
    "id": "names",
    "title": "6. 바꿔 적은 숫자와 그것을 만드는 과정에 붙는 이름"
  },
  {
    "id": "trace",
    "title": "7. (1, 1)이 중간 표현을 거쳐 0이 되는 경로"
  },
  {
    "id": "source-xor",
    "title": "8. 교과서의 식에 같은 입력을 직접 넣어 본다"
  },
  {
    "id": "depth",
    "title": "9. 여러 층의 합성과 선형 계산의 한계를 식으로 확인한다"
  },
  {
    "id": "boundaries",
    "title": "10. 표현할 수 있음과 배울 수 있음은 다른 확인이다"
  }
],
    component: () => import("@/pages/articles/ai/deep-learning-overview"),
  },
  {
    slug: "supervised-learning-loop",
    title: "지도학습 한 바퀴: example에서 parameter update까지",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 정답과의 차이로 계산에 쓰는 숫자를 고친다"
  },
  {
    "id": "black-box",
    "title": "2. 답 만들기와 숫자 고치기는 다른 일이다"
  },
  {
    "id": "case",
    "title": "3. 두 오차를 제곱해 같은 기준으로 평균한 점수"
  },
  {
    "id": "parts",
    "title": "4. 채점 상자 안의 두 비교와 하나의 합산"
  },
  {
    "id": "why-parts",
    "title": "5. 정답은 채점에만 쓰고 답을 만들 때는 숨기는 이유"
  },
  {
    "id": "names",
    "title": "6. 한 바퀴의 역할에 붙는 실제 용어"
  },
  {
    "id": "tensor-batch",
    "title": "7. 여러 문제를 묶어도 각 축의 뜻은 지킨다"
  },
  {
    "id": "training-step",
    "title": "8. 1에서 시작한 공통 숫자가 1.25가 되는 한 바퀴"
  },
  {
    "id": "source-update",
    "title": "9. 원문의 평균 기울기와 갱신 식에 대입해 보면"
  },
  {
    "id": "inference",
    "title": "10. 학습을 멈춘 뒤에는 같은 숫자로 새 답만 계산한다"
  },
  {
    "id": "limits",
    "title": "11. 손실 감소는 어디까지 보장하나"
  }
],
    component: () => import("@/pages/articles/ai/supervised-learning-loop"),
  },
  {
    slug: "train-validation-test",
    title: "Train·validation·test: 데이터 역할을 섞지 않는 법",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 연습에 쓴 문제로 마지막 성적까지 매기면 무엇이 빠질까"
  },
  {
    "id": "black-box",
    "title": "2. 배우기, 고르기, 보고하기의 순서"
  },
  {
    "id": "case",
    "title": "3. 연습 성적이 좋은 후보와 새 자료 성적이 좋은 후보는 다르다"
  },
  {
    "id": "parts",
    "title": "4. 자료 묶음마다 나갈 수 있는 정보가 다르다"
  },
  {
    "id": "why-holdout",
    "title": "5. 선택에 쓰인 점수에는 선택의 흔적이 남는다"
  },
  {
    "id": "names",
    "title": "6. 세 자료의 표준 이름은 역할에서 나온다"
  },
  {
    "id": "selection-feedback",
    "title": "7. B를 고른 뒤 마지막 200명에서 44번 틀렸다"
  },
  {
    "id": "source-choice",
    "title": "8. 공식 문서의 ‘모델 선택에 쓰지 않는다’를 이 사례에 적용해 보자"
  },
  {
    "id": "source-preprocessing",
    "title": "9. 입력의 평균을 구할 때도 같은 경계를 지킨다"
  },
  {
    "id": "generalization",
    "title": "10. 점수 차이는 진단의 출발점일 뿐 원인의 증명은 아니다"
  }
],
    component: () => import("@/pages/articles/ai/train-validation-test"),
  },
  {
    slug: "math-vectors-inner-products",
    title: "벡터·내적·norm: AI 수식을 읽는 최소 선형대수",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 여러 숫자로 적은 이동에서 길이와 방향을 따로 읽는다"
  },
  {
    "id": "black-box",
    "title": "2 · 좌표 두 개를 넣으면 질문에 맞는 값이 나온다"
  },
  {
    "id": "case",
    "title": "3 · 3²+4²로 길이 5를 구하고 가로 이동 3을 떼어 낸다"
  },
  {
    "id": "picture",
    "title": "4 · 한 화살표에서 전체 길이와 가로 부분을 함께 본다"
  },
  {
    "id": "need",
    "title": "5 · 크기를 비교할지 방향을 비교할지 먼저 정한다"
  },
  {
    "id": "vectors",
    "title": "6 · 숫자 하나는 스칼라, 순서 있는 좌표 묶음은 벡터다"
  },
  {
    "id": "norm",
    "title": "7 · 노름은 전체 크기를, 차이의 노름은 두 점 사이 거리를 잰다"
  },
  {
    "id": "dot-product",
    "title": "8 · 내적에는 두 벡터의 길이와 방향이 함께 들어간다"
  },
  {
    "id": "projection",
    "title": "9 · 기준 길이를 보정해야 같은 방향에 같은 투영이 나온다"
  },
  {
    "id": "cauchy-schwarz",
    "title": "10 · 한 방향의 성분은 전체 길이를 넘지 못한다"
  },
  {
    "id": "source",
    "title": "11 · 실제 교재의 투영식과 PyTorch의 분모에 같은 숫자를 넣어 본다"
  },
  {
    "id": "applications",
    "title": "12 · 내적의 전진량과 전체 길이를 묶으면 학습 횟수도 제한할 수 있다"
  },
  {
    "id": "boundaries",
    "title": "13 · 크기와 방향, 의미는 다르다"
  }
],
    component: () => import("@/pages/articles/ai/math-vectors-inner-products"),
  },
  {
    slug: "math-matrices-svd",
    title: "행렬·선형변환·SVD: embedding 압축을 읽는 최소 선형대수",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 두 숫자를 섞는 계산에서 어떤 차이가 살아남을까"
  },
  {
    "id": "black-box",
    "title": "2 · 먼저 고정할 것: 입력의 순서와 두 출력 규칙"
  },
  {
    "id": "case",
    "title": "3 · 함께 움직이는 부분과 서로 다른 부분을 나눈다"
  },
  {
    "id": "picture",
    "title": "4 · 나누고 늘리고 합치는 경로를 한 그림으로 본다"
  },
  {
    "id": "need",
    "title": "5 · 큰 표를 줄이려면 어떤 변화가 사라지는지 알아야 한다"
  },
  {
    "id": "names",
    "title": "6 · 방금 계산한 자리에 이름을 붙인다"
  },
  {
    "id": "matrix-map",
    "title": "7 · 한 행은 출력 한 칸의 계산을 맡는다"
  },
  {
    "id": "multiplication",
    "title": "8 · 두 규칙의 곱은 오른쪽부터 적용한다"
  },
  {
    "id": "rank-basis",
    "title": "9 · 표가 커도 출력이 움직이는 방향은 하나일 수 있다"
  },
  {
    "id": "svd",
    "title": "10 · 기준 변경, 배율 적용, 출력 합성: 같은 입력이 지나는 세 번의 계산"
  },
  {
    "id": "svd-shapes",
    "title": "11 · 축소형 SVD에서도 0인 특잇값이 남을 수 있다"
  },
  {
    "id": "low-rank",
    "title": "12 · 큰 방향 하나를 남기면 (9,9)가 되고 차이가 사라진다"
  },
  {
    "id": "source-paper",
    "title": "13 · MIT 원문 문제의 같은 행렬에 계산을 대입한다"
  },
  {
    "id": "source-code",
    "title": "14 · PyTorch는 입력 모양과 편향 유무에 따라 계산 경로를 고른다"
  },
  {
    "id": "applications",
    "title": "15 · 표를 잘 복원해도 분류에 필요한 차이를 지울 수 있다"
  },
  {
    "id": "boundaries",
    "title": "16 · 크기, 독립 방향, 사용 목적 중 무엇을 따로 확인해야 할까?"
  }
],
    component: () => import("@/pages/articles/ai/math-matrices-svd"),
  },
  {
    slug: "math-high-dimensional-geometry",
    title: "고차원 데이터: 거리 보존, 내재 차원, 압축의 조건",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 숫자 칸을 줄여도 점 사이의 차이를 남길 수 있을까"
  },
  {
    "id": "black-box",
    "title": "2 · 점들을 받아 더 적은 칸으로 쓰고 거리를 비교한다"
  },
  {
    "id": "case",
    "title": "3 · 네 칸에 반복된 값을 합하고 2로 나눈다"
  },
  {
    "id": "picture",
    "title": "4 · 같은 네 점을 줄이는 좋은 규칙과 나쁜 규칙을 비교한다"
  },
  {
    "id": "problem",
    "title": "5 · 줄일 수 있는 양보다 남겨야 할 관계를 먼저 정한다"
  },
  {
    "id": "names",
    "title": "6 · 칸 수, 실제 자유도, 줄이는 규칙에 이름을 붙인다"
  },
  {
    "id": "distance",
    "title": "7 · 같은 직선에서는 모든 거리가 2배의 차이로 계산된다"
  },
  {
    "id": "concentration",
    "title": "8 · 독립적인 무작위 좌표에서는 제곱거리의 상대 요동이 줄어든다"
  },
  {
    "id": "jl-lemma",
    "title": "9 · 일반적인 거리 보존의 충분조건과 사례의 최소 크기를 구별한다"
  },
  {
    "id": "probability",
    "title": "10 · 존재 증명과 한 번 뽑아 성공할 확률을 나눈다"
  },
  {
    "id": "source",
    "title": "11 · 실제 코드에서 행렬 배율과 자동 크기 선택을 읽는다"
  },
  {
    "id": "intrinsic-dimension",
    "title": "12 · 실제로 변하는 자유도와 추정한 숫자의 범위를 구별한다"
  },
  {
    "id": "latent-representation",
    "title": "13 · 좁은 통로를 만들었다고 중요한 정보가 저절로 남지는 않는다"
  },
  {
    "id": "applications",
    "title": "14 · 거리를 보존했는지와 과제를 해결했는지를 따로 확인한다"
  }
  ],
    component: () => import("@/pages/articles/ai/math-high-dimensional-geometry"),
  },
  {
    slug: "math-numerical-precision-stability",
    title: "같은 덧셈이 다른 답을 만드는 이유: 부동소수점·안정성·축의 짝짓기",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "problem",
    "title": "1 · 분명히 두 번 더했는데 저장된 값은 그대로다"
  },
  {
    "id": "black-box",
    "title": "2 · 계산할 값과 저장할 자리를 따로 본다"
  },
  {
    "id": "case",
    "title": "3 · 작은 양 하나는 반 칸이고 두 개는 한 칸이다"
  },
  {
    "id": "picture",
    "title": "4 · 계산한 위치에서 저장할 자리로 이동한다"
  },
  {
    "id": "why",
    "title": "5 · 저장 공간을 아끼는 선택이 계산 경로에도 들어온다"
  },
  {
    "id": "names",
    "title": "6 · 지금 본 자리와 선택 규칙에 이름을 붙인다"
  },
  {
    "id": "precision",
    "title": "7 · 저장하는 소수부 10비트에 숨은 1이 더해진다"
  },
  {
    "id": "rounding-trace",
    "title": "8 · 같은 세 입력을 괄호 두 가지로 끝까지 따라간다"
  },
  {
    "id": "code-storage",
    "title": "9 · 실제 Python에서 두 바이트로 저장하고 다시 읽는다"
  },
  {
    "id": "code-rounding",
    "title": "10 · 코드의 0.5 비교에 같은 가운데 값을 넣는다"
  },
  {
    "id": "formats",
    "title": "11 · 같은 16비트라도 표현 범위와 값 사이의 간격이 다르다"
  },
  {
    "id": "stability",
    "title": "12 · 큰 지수를 만들기 전에 공통 크기를 뺀다"
  },
  {
    "id": "underflow",
    "title": "13 · 작은 비중이 0이 되면 로그는 따로 계산한다"
  },
  {
    "id": "cancellation",
    "title": "14 · 큰 두 모멘트가 같아지면 작은 분산이 지워진다"
  },
  {
    "id": "shape",
    "title": "15 · 정확하게 더해도 잘못 짝지으면 아홉 값이 나온다"
  },
  {
    "id": "applications",
    "title": "16 · 입력·연산·누산·출력의 형식을 따로 확인한다"
  },
  {
    "id": "limits",
    "title": "17 · 값이 다른 이유를 재현 가능한 조건으로 적는다"
  },
  {
    "id": "review",
    "title": "18 · 바꾸기 전에 다음 저장값을 예측한다"
  }
  ],
    component: () => import("@/pages/articles/ai/math-numerical-precision-stability"),
  },
  {
    slug: "math-complex-numbers-oscillations",
    title: "복소수·회전·Euler 공식: Fourier 수식을 읽는 최소 수학",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 한 점을 돌리는 일을 두 숫자의 계산으로 바꾼다"
  },
  {
    "id": "black-box",
    "title": "2 · 현재 위치와 돌릴 양을 받아 새 위치를 만든다"
  },
  {
    "id": "case",
    "title": "3 · (3,4)를 네 번 돌려 같은 점으로 돌아온다"
  },
  {
    "id": "picture",
    "title": "4 · 같은 원 위의 점과 두 축의 그림자를 함께 본다"
  },
  {
    "id": "why",
    "title": "5 · 반복할 수 있는 규칙에 방향과 크기를 함께 남긴다"
  },
  {
    "id": "names",
    "title": "6 · 이미 본 좌표와 회전에 이름을 붙인다"
  },
  {
    "id": "radians",
    "title": "7 · 지나간 호를 반지름으로 나누어 같은 회전량을 얻는다"
  },
  {
    "id": "unit-circle",
    "title": "8 · 길이를 1로 맞추면 두 좌표가 코사인과 사인이 된다"
  },
  {
    "id": "complex-plane",
    "title": "9 · i를 곱하면 두 좌표가 (−b,a)로 바뀐다"
  },
  {
    "id": "series",
    "title": "10 · 유한한 합을 늘려 함수 값에 가까이 간다"
  },
  {
    "id": "euler-formula",
    "title": "11 · 같은 급수의 짝수 항과 홀수 항이 회전 좌표가 된다"
  },
  {
    "id": "roots-of-unity",
    "title": "12 · 네 방향을 반복해서 곱하면 정해진 회전을 골라낼 수 있다"
  },
  {
    "id": "source",
    "title": "13 · 실제 Python 코드는 두 실수의 네 곱을 계산한다"
  },
  {
    "id": "applications",
    "title": "14 · 같은 네 점에서 회전 성분을 더하고 배율을 확인한다"
  },
  {
    "id": "limits",
    "title": "15 · 방향, 누적 회전, 수치 근사와 계수 배율을 구분한다"
  }
],
    component: () =>
      import("@/pages/articles/ai/math-complex-numbers-oscillations"),
  },
  {
    slug: "text-unicode-encoding",
    title: "문자·Unicode·UTF-8: tokenizer를 읽는 최소 텍스트 기초",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "화면의 한 글자와 저장 단위 구분" },
      { id: "black-box", title: "비교용 글에서 찾은 ‘가’를 원문에 표시하기" },
      { id: "case", title: "e와 악센트를 따로 쓴 Unicode 문자열" },
      { id: "picture", title: "원문과 NFC·NFD에서 길이를 세는 네 가지 기준" },
      { id: "why", title: "바이트 경계와 화면의 글자 경계가 다른 이유" },
      { id: "case-move", title: "e와 악센트를 합치면 ‘가’의 위치가 바뀌는 이유" },
      { id: "names", title: "바이트와 코드 포인트, 자소군의 차이" },
      { id: "bits-bytes", title: "비트와 바이트" },
      { id: "code-points", title: "코드 포인트와 문자소 묶음" },
      { id: "utf-8", title: "UTF-8로 부호화하기" },
      { id: "normalization", title: "유니코드 정규화" },
      { id: "offsets", title: "변환 전후의 위치와 원문 복원" },
      { id: "source-decode", title: "C 코드로 UTF-8 열한 바이트 읽기" },
      { id: "source-normalize", title: "Unicode 정규화의 분해·정렬·합성 순서" },
      { id: "source-boundaries", title: "e와 악센트를 한 자소군으로 묶는 기준" },
      { id: "source-units", title: "JavaScript의 문자열 길이와 UTF-16 코드 단위" },
      { id: "validation", title: "문자 변환의 성공과 문자열의 유효성 구분" },
      { id: "roundtrip", title: "원문 복원과 정규형 비교, 글자 경계 확인" },
      { id: "applications", title: "토크나이저와 모델 입력" },
      { id: "limits", title: "Unicode 버전과 입력 정책이 바뀔 때의 점검 항목" },
      { id: "review", title: "NFC·NFD 변환과 UTF-8 디코딩 결과 예측" },
    ],
    component: () => import("@/pages/articles/ai/text-unicode-encoding"),
  },
  {
    slug: "math-functions-composition",
    title: "함수와 합성: input→output 규칙을 읽는 법",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 계산 두 개를 이을 때 무엇을 확인해야 할까"
  },
  {
    "id": "black-box",
    "title": "2 · 밖에서는 2가 들어가 49가 나온다"
  },
  {
    "id": "case",
    "title": "3 · 2를 세 배 하고 1을 더한 뒤 제곱한다"
  },
  {
    "id": "picture",
    "title": "4 · 앞 계산의 결과가 다음 계산의 재료가 된다"
  },
  {
    "id": "need",
    "title": "5 · 순서와 허용 범위를 따로 검사하는 이유"
  },
  {
    "id": "names",
    "title": "6 · 계산 규칙은 함수, 규칙의 연결은 합성이다"
  },
  {
    "id": "shape",
    "title": "7 · 선언한 출력 집합과 실제 나오는 값은 다르다"
  },
  {
    "id": "composition",
    "title": "8 · 안쪽 g를 계산한 다음 바깥 f를 계산한다"
  },
  {
    "id": "source",
    "title": "9 · 교재의 합성 정의에 같은 2를 넣는다"
  },
  {
    "id": "boundaries",
    "title": "10 · 괄호를 바꾸는 것과 실행 순서를 바꾸는 것은 다르다"
  }
],
    component: () => import("@/pages/articles/ai/math-functions-composition"),
  },
  {
    slug: "math-functions-derivatives-gradients",
    title: "Derivative와 chain rule: local rate를 연결하는 법",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 값을 조금 바꾸면 결과는 얼마나 달라질까"
  },
  {
    "id": "black-box",
    "title": "2 · 3과 3.1을 넣었을 때 입력 차이와 결과 차이"
  },
  {
    "id": "case",
    "title": "3 · 간격을 줄이면 7, 6.1, 6.01이 6으로 모인다"
  },
  {
    "id": "picture",
    "title": "4 · 빼고 나누고, 그다음 간격을 줄이는 순서"
  },
  {
    "id": "need",
    "title": "5 · 값 자체와 변화의 비율은 왜 다른 정보일까"
  },
  {
    "id": "names",
    "title": "6 · 차분몫에서 연쇄법칙까지, 작은 변화의 비율에 붙는 이름"
  },
  {
    "id": "derivative",
    "title": "7 · 같은 제곱 계산을 끝까지 정리하면 6+h가 남는다"
  },
  {
    "id": "local-linearity",
    "title": "8 · 9.6이라는 예측과 실제 9.61 사이에 남는 오차"
  },
  {
    "id": "chain-rule",
    "title": "9 · 변화가 두 번 이어지면 배율은 어떻게 이어질까"
  },
  {
    "id": "source",
    "title": "10 · 원문 식의 기준점과 중간값에 각각 3과 7을 넣는다"
  },
  {
    "id": "nonsmooth",
    "title": "11 · 모서리에서 코드가 고른 값은 유일한 미분값이 아니다"
  }
],
    component: () =>
      import("@/pages/articles/ai/math-functions-derivatives-gradients"),
  },
  {
    slug: "math-gradients-jacobians",
    title: "Gradient와 Jacobian: 여러 입력의 민감도를 묶는 법",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 바꿀 입력이 여러 개이면 변화의 원인을 어떻게 나눌까"
  },
  {
    "id": "black-box",
    "title": "2 · 두 수를 받아 한 수를 돌려주는 계산을 살펴본다"
  },
  {
    "id": "case",
    "title": "3 · 같은 0.01 이동이 0.0401과 0.03을 만든다"
  },
  {
    "id": "picture",
    "title": "4 · 입력별 기여를 모아 결과별로 합친다"
  },
  {
    "id": "need",
    "title": "5 · 순서와 이동 길이를 맞춰야 방향을 비교할 수 있다"
  },
  {
    "id": "names",
    "title": "6 · 편미분을 모으면 기울기와 야코비안이 된다"
  },
  {
    "id": "partials",
    "title": "7 · 다른 좌표를 고정하면 4와 3이 남는다"
  },
  {
    "id": "gradient-direction",
    "title": "8 · 방향의 두 성분에 4와 3을 곱해 더한다"
  },
  {
    "id": "jacobian",
    "title": "9 · 합과 곱의 변화는 서로 다른 행에서 계산한다"
  },
  {
    "id": "source",
    "title": "10 · 원문의 방향미분 식과 야코비안에 같은 수를 넣는다"
  },
  {
    "id": "boundaries",
    "title": "11 · 좌표별 비율만 있거나 단위를 바꾸면 무엇이 달라질까"
  }
],
    component: () => import("@/pages/articles/ai/math-gradients-jacobians"),
  },
  {
    slug: "math-differential-equations-numerical-solvers",
    title: "미분방정식·수치적분: diffusion의 ODE·SDE를 읽는 최소 수학",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 지금 줄어드는 속도로 잠시 뒤의 양을 계산한다"
  },
  {
    "id": "black-box",
    "title": "2 · 현재 양과 시간을 받아 조금 뒤의 양을 돌려준다"
  },
  {
    "id": "case",
    "title": "3 · 1에서 시작해 0.5, 다시 0.25로 간다"
  },
  {
    "id": "picture",
    "title": "4 · 곡선을 짧은 선분으로 따라가는 모습을 본다"
  },
  {
    "id": "why",
    "title": "5 · 원래 규칙을 고치는 일과 계산 간격을 고치는 일을 나눈다"
  },
  {
    "id": "names",
    "title": "6 · 지금 본 규칙과 계산 방법에 이름을 붙인다"
  },
  {
    "id": "initial-value",
    "title": "7 · 변화율의 단위와 시작값을 정하면 기준 경로를 구할 수 있다"
  },
  {
    "id": "euler-method",
    "title": "8 · 현재 변화율에 간격을 곱하고 현재 값에 더한다"
  },
  {
    "id": "error",
    "title": "9 · 한 번 놓친 굽음과 여러 번 누적된 오차를 구별한다"
  },
  {
    "id": "stability",
    "title": "10 · 줄어드는 원래 문제를 계산이 키우지 않도록 간격을 제한한다"
  },
  {
    "id": "heun-runge-kutta",
    "title": "11 · 예상 끝점의 기울기도 읽어 첫 결과를 고친다"
  },
  {
    "id": "source",
    "title": "12 · 실제 코드의 반환값이 새 상태인지 변화량인지 읽는다"
  },
  {
    "id": "adaptive",
    "title": "13 · 간격을 자동으로 바꿀 때도 무엇을 허용했는지 확인한다"
  },
  {
    "id": "ode-sde-boundary",
    "title": "14 · 무작위 흔들림은 시간의 제곱근 크기로 더한다"
  },
  {
    "id": "noise-variance",
    "title": "15 · 잡음의 합과 최종 상태의 분산은 다를 수 있다"
  },
  {
    "id": "applications",
    "title": "16 · 신경망의 변화율과 이를 따라가는 계산 비용을 따로 잰다"
  },
  {
    "id": "predict",
    "title": "17 · 설정을 바꾸기 전에 결과를 예측한다"
  }
],
    component: () =>
      import("@/pages/articles/ai/math-differential-equations-numerical-solvers"),
  },
  {
    slug: "math-exponents-logarithms",
    title: "지수·로그: 확률과 정보량을 읽는 최소 수학",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 절반으로 줄인 양과 줄인 횟수를 함께 기록한다"
  },
  {
    "id": "black-box",
    "title": "2 · 한 번마다 같은 배율을 받고 남은 양을 돌려준다"
  },
  {
    "id": "case",
    "title": "3 · 세 결과를 확인하는 두 기록은 같은 상황을 나타낸다"
  },
  {
    "id": "picture",
    "title": "4 · 위 막대는 절반씩 줄고 아래 눈금은 한 칸씩 늘어난다"
  },
  {
    "id": "need",
    "title": "5 · 아주 작은 양도 변화의 횟수로 비교할 수 있다"
  },
  {
    "id": "names",
    "title": "6 · 배율, 적용 정도, 거꾸로 묻는 계산에 이름을 붙인다"
  },
  {
    "id": "exponents",
    "title": "7 · 같은 밑의 곱은 적용한 지수를 더한다"
  },
  {
    "id": "logarithms",
    "title": "8 · 결과 1/8에서 필요한 지수 −3을 되찾는다"
  },
  {
    "id": "log-identities",
    "title": "9 · 곱을 합으로 옮겨 같은 세 번을 추적한다"
  },
  {
    "id": "log-bases",
    "title": "10 · 밑 2와 자연로그는 같은 양을 다른 단위로 쓴다"
  },
  {
    "id": "applications",
    "title": "11 · 낮게 예측한 실제 사건에는 큰 비용을 준다"
  },
  {
    "id": "source",
    "title": "12 · 교재의 역관계와 CPython의 실제 나눗셈에 대입한다"
  },
  {
    "id": "numerical",
    "title": "13 · 2000번의 곱은 0이 되지만 로그의 합은 남는다"
  },
  {
    "id": "boundaries",
    "title": "14 · 연산을 바꾸기 전에 입력 조건과 비교 대상을 확인한다"
  }
],
    component: () => import("@/pages/articles/ai/math-exponents-logarithms"),
  },
  {
    slug: "math-probability-expectation-variance",
    title:
      "같은 기록에서 질문을 바꾸기: 확률·조건부확률·독립",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 같은 두 번의 던짐에도 질문에 따라 남길 기록이 다르다"
  },
  {
    "id": "black-box",
    "title": "2 · 절차를 정하고 경우를 나눈 뒤 질문에 맞게 모은다"
  },
  {
    "id": "case",
    "title": "3 · 네 기록에 같은 비중을 주고 두 질문을 겹친다"
  },
  {
    "id": "picture",
    "title": "4 · 지운 기록과 새 전체 안의 비중을 함께 본다"
  },
  {
    "id": "why",
    "title": "5 · 경우의 목록만으로는 비율을 정할 수 없다"
  },
  {
    "id": "names",
    "title": "6 · 절차·기록·질문·비중에 이름을 붙인다"
  },
  {
    "id": "outcomes",
    "title": "7 · 같은 네 기록에서 확률의 합과 중복을 검사한다"
  },
  {
    "id": "conditional-probability",
    "title": "8 · 새 전체의 비중으로 나누면 남은 합이 다시 1이 된다"
  },
  {
    "id": "chain-rule",
    "title": "9 · 조건부 비율에 이전 전체를 곱해 한 경로를 복원한다"
  },
  {
    "id": "source-formulas",
    "title": "10 · 원문에서 조건과 곱의 범위를 같은 기록에 적용한다"
  },
  {
    "id": "independence-boundary",
    "title": "11 · 서로 정보를 주지 않는 것과 함께 일어날 수 없는 것은 다르다"
  },
  {
    "id": "conditional-independence",
    "title": "12 · 같은 네 기록에서 조건을 붙이면 독립도 달라질 수 있다"
  },
  {
    "id": "limits",
    "title": "13 · 정한 모형의 답과 현실에서 확인한 비율을 나눈다"
  },
  {
    "id": "review",
    "title": "14 · 정보를 바꾸기 전에 남을 기록을 고른다"
  }
],
    component: () =>
      import("@/pages/articles/ai/math-probability-expectation-variance"),
  },
  {
    slug: "math-random-variables-expectation",
    title: "기록을 숫자로 바꾸고 평균내기: 확률변수·기댓값",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 두 번의 기록을 앞면 개수 하나로 바꾸면 무엇이 남을까"
  },
  {
    "id": "black-box",
    "title": "2 · 기록·숫자 규칙·비중을 함께 넣어야 평균이 나온다"
  },
  {
    "id": "case",
    "title": "3 · 네 기록을 세 숫자로 모으고 비중을 따라 더한다"
  },
  {
    "id": "picture",
    "title": "4 · 같은 숫자로 모여도 비중은 사라지지 않는다"
  },
  {
    "id": "why",
    "title": "5 · 필요한 질문을 보존하는 만큼만 기록을 줄인다"
  },
  {
    "id": "names",
    "title": "6 · 숫자로 바꾸는 규칙과 그 평균에 이름을 붙인다"
  },
  {
    "id": "mapping",
    "title": "7 · 같은 입력에는 같은 숫자를 주는 함수를 고정한다"
  },
  {
    "id": "distribution",
    "title": "8 · 숫자의 확률은 그 숫자로 가는 기록의 확률을 모은다"
  },
  {
    "id": "expectation",
    "title": "9 · 같은 네 행으로 계산해도 같은 세 값으로 계산해도 평균은 1이다"
  },
  {
    "id": "source-formulas",
    "title": "10 · 원문의 같은 값 모으기와 함수의 평균 식에 직접 넣는다"
  },
  {
    "id": "transform-boundary",
    "title": "11 · 서로 묶인 두 숫자도 합의 기댓값은 나누어 계산한다"
  },
  {
    "id": "product-boundary",
    "title": "12 · 곱에서는 같은 행의 짝이 결과에 남는다"
  },
  {
    "id": "square-boundary",
    "title": "13 · 먼저 제곱한 평균에는 원래 값의 흔들림이 남는다"
  },
  {
    "id": "limits",
    "title": "14 · 평균의 존재와 반복의 조건까지 확인한다"
  },
  {
    "id": "review",
    "title": "15 · 숫자로 줄이거나 계산 순서를 바꾸기 전에 예측한다"
  }
],
    component: () =>
      import("@/pages/articles/ai/math-random-variables-expectation"),
  },
  {
    slug: "math-variance-sampling",
    title: "평균의 흔들림을 계산하기: 분산·표본·학습 방향",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 평균은 같은데 이번에 얻을 값은 얼마나 다를까"
  },
  {
    "id": "black-box",
    "title": "2 · 뽑는 규칙과 모으는 규칙이 결과의 흔들림을 정한다"
  },
  {
    "id": "case",
    "title": "3 · 점수가 다른 네 장을 같은 기회로 뽑는다"
  },
  {
    "id": "picture",
    "title": "4 · 한 장의 값과 두 장의 평균을 같은 중심에 놓는다"
  },
  {
    "id": "why",
    "title": "5 · 중심에서 잰 거리와 반복 방법을 따로 적는다"
  },
  {
    "id": "names",
    "title": "6 · 세 종류의 퍼짐 계산에 이름을 붙인다"
  },
  {
    "id": "variance",
    "title": "7 · 원래 점수의 분산 1/2과 표준편차를 계산한다"
  },
  {
    "id": "sample-estimation",
    "title": "8 · 관측한 세 값의 분모 3과 2는 다른 질문이다"
  },
  {
    "id": "sample-correction",
    "title": "9 · 평균을 먼저 맞추면 제곱 거리 하나 분량을 덜 센다"
  },
  {
    "id": "mean-noise",
    "title": "10 · 평균의 분산은 왜 B가 아니라 B²로 나누나"
  },
  {
    "id": "law-of-large-numbers",
    "title": "11 · 오차가 클 확률의 상한과 실제 확률을 구별한다"
  },
  {
    "id": "gradient-estimator",
    "title": "12 · 같은 네 값을 일부 자료의 학습 방향으로 읽는다"
  },
  {
    "id": "paper-variance-sampling",
    "title": "13 · MIT 원문의 평균과 확률 상한에 같은 값을 넣는다"
  },
  {
    "id": "library-normalization",
    "title": "14 · 실제 라이브러리의 분모를 같은 세 값에 적용한다"
  },
  {
    "id": "paper-robbins-monro",
    "title": "15 · Robbins–Monro의 한 번 갱신과 수렴 정리를 분리한다"
  },
  {
    "id": "boundaries",
    "title": "16 · 복사와 비복원 추출에서는 1/B가 어떻게 바뀌나"
  },
  {
    "id": "sampling-weights",
    "title": "17 · 뽑는 비중이 틀어지거나 한 걸음이 반대로 갈 수 있다"
  },
  {
    "id": "limits",
    "title": "18 · 어떤 평균을 추정할지 정한 뒤 조건을 확인한다"
  },
  {
    "id": "review",
    "title": "19 · 뽑는 방법을 바꾸고 결과를 예측해 본다"
  }
],
    component: () => import("@/pages/articles/ai/math-variance-sampling"),
  },
  {
    slug: "math-optimization-objectives",
    title: "Optimization objective와 feasible set: 문제를 먼저 정의하는 법",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 가장 낮은 점수를 찾아도 쓸 수 없는 답일 수 있다"
  },
  {
    "id": "black-box",
    "title": "2 · 선택을 받아 허용 여부와 점수를 돌려준다"
  },
  {
    "id": "case",
    "title": "3 · 점수 2인 선택을 제외하면 점수 3인 선택이 남는다"
  },
  {
    "id": "picture",
    "title": "4 · 허용된 선택끼리 비교한 뒤 위치와 점수를 기록한다"
  },
  {
    "id": "need",
    "title": "5 · 비교 기준과 필수 규칙은 서로 다른 질문에 답한다"
  },
  {
    "id": "names",
    "title": "6 · 선택·평가·허용 범위에 이름을 붙인다"
  },
  {
    "id": "feasible-set",
    "title": "7 · 제약을 벌점으로 바꾸면 허용되지 않은 값이 다시 후보가 된다"
  },
  {
    "id": "minimizer",
    "title": "8 · 같은 함수를 두 범위에서 풀면 위치와 점수가 함께 바뀐다"
  },
  {
    "id": "source",
    "title": "9 · 실제 교재의 식에 같은 점수와 두 제약을 대입한다"
  },
  {
    "id": "boundaries",
    "title": "10 · 최솟값의 존재와 실제 목표까지 따로 확인한다"
  }
],
    component: () => import("@/pages/articles/ai/math-optimization-objectives"),
  },
  {
    slug: "math-optimization-convexity",
    title: "Convexity·smoothness: 보장을 가능하게 하는 함수 구조",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 지금의 기울기만 보고 얼마나 멀리 움직여도 될까"
  },
  {
    "id": "black-box",
    "title": "2 · 같은 점수 계산에서 위치와 변화율을 함께 읽는다"
  },
  {
    "id": "case",
    "title": "3 · 두 끝의 평균 2보다 중간의 실제 점수 1이 낮다"
  },
  {
    "id": "picture",
    "title": "4 · 곡선의 위치와 예측 오차를 두 번 비교한다"
  },
  {
    "id": "need",
    "title": "5 · 함수 전체의 조건이 있어야 한 위치의 정보를 넓혀 쓸 수 있다"
  },
  {
    "id": "names",
    "title": "6 · 볼록성은 모양을, 매끄러움은 기울기 변화의 상한을 정한다"
  },
  {
    "id": "convexity",
    "title": "7 · 제곱 함수의 현과 곡선 사이 차이는 항상 0 이상이다"
  },
  {
    "id": "smoothness",
    "title": "8 · 기울기 변화 상한 2로 예측 오차 d²를 덮는다"
  },
  {
    "id": "curvature-range",
    "title": "9 · 아래 굽음 1과 위 굽음 100이면 한 보폭으로 맞추기 어렵다"
  },
  {
    "id": "source",
    "title": "10 · 실제 교재의 θ·m·M을 같은 사례의 비율과 경계에 맞춘다"
  },
  {
    "id": "boundaries",
    "title": "11 · 매끈한 그림만으로 전체 학습의 보장을 얻을 수는 없다"
  }
],
    component: () => import("@/pages/articles/ai/math-optimization-convexity"),
  },
  {
    slug: "math-gradient-descent-convergence",
    title: "Gradient descent와 convergence: 보폭·전제·실패 경계",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 낮아지는 방향을 알아도 멀리 가면 점수가 커질 수 있다"
  },
  {
    "id": "black-box",
    "title": "2 · 현재 위치와 기울기로 다음 위치를 만든다"
  },
  {
    "id": "case",
    "title": "3 · 절반씩 빼면 4→2→1→0.5로 움직인다"
  },
  {
    "id": "picture",
    "title": "4 · 평가하고 이동한 뒤 새 위치에서 다시 시작한다"
  },
  {
    "id": "need",
    "title": "5 · 방향·이동 계수·종료 조건을 함께 정해야 한다"
  },
  {
    "id": "names",
    "title": "6 · 경사하강법의 보폭과 수렴의 뜻을 구별한다"
  },
  {
    "id": "update",
    "title": "7 · 현재 위치에서 기울기의 η배를 빼면 (1−η)x가 된다"
  },
  {
    "id": "step-size",
    "title": "8 · 배율의 크기가 1보다 작으면 0까지의 거리가 줄어든다"
  },
  {
    "id": "convergence",
    "title": "9 · 한 번의 감소와 현재 오차를 연결하면 반복 뒤의 경계가 나온다"
  },
  {
    "id": "source",
    "title": "10 · 실제 교재의 한 번 감소 식에 시작값 4를 대입한다"
  },
  {
    "id": "stopping-boundary",
    "title": "11 · 작은 기울기와 작은 이동은 서로 다른 종료 이유다"
  }
],
    component: () =>
      import("@/pages/articles/ai/math-gradient-descent-convergence"),
  },
  {
    slug: "perceptron",
    title: "퍼셉트론: 신경망의 기원",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "선형 결정 경계에서 시작하기" },
      { id: "black-box", title: "두 센서의 네 상태를 한 식으로 판별하기" },
      { id: "names", title: "가중치와 편향, 계단 함수의 역할" },
      { id: "trace", title: "입력 (1, 1)의 오답을 고친 뒤 네 상태 다시 확인하기" },
      { id: "logic-gates", title: "논리 회로 구현" },
      { id: "convergence", title: "수렴 정리의 전제와 분류 여유" },
      { id: "limitation", title: "퍼셉트론의 한계" },
      { id: "multilayer", title: "다층 퍼셉트론" },
    ],
    component: () => import("@/pages/articles/ai/perceptron"),
  },
  {
    slug: "neural-network",
    title: "신경망: 퍼셉트론에서 다층 네트워크로",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "함수 합성으로 새 좌표 학습하기" },
      { id: "black-box", title: "XOR 입력 (1, 0)이 답 1이 되는 과정" },
      { id: "names", title: "아핀 층과 활성화 함수가 만드는 은닉 표현" },
      { id: "activation", title: "비선형 계산이 필요한 이유" },
      { id: "forward", title: "텐서의 모양과 신호의 크기" },
      { id: "output-layer", title: "예측 대상과 확률" },
      { id: "mnist", title: "MNIST 실험과 일반화 진단" },
      { id: "real-code", title: "PyTorch로 확인하는 텐서의 모양과 출력값" },
    ],
    component: () => import("@/pages/articles/ai/neural-network"),
  },
  {
    slug: "activation-functions",
    title: "활성화 함수 기초: Step · Sigmoid · Tanh",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 앞으로 보낼 값과 뒤로 보낼 변화율을 함께 고른다"
  },
  {
    "id": "black-box",
    "title": "2. 숫자를 바꾸는 상자를 양쪽 방향에서 읽기"
  },
  {
    "id": "case",
    "title": "3. 입력을 조금 움직이면 출력은 얼마나 움직일까"
  },
  {
    "id": "parts",
    "title": "4. 출력을 만드는 규칙과 기울기를 읽는 규칙"
  },
  {
    "id": "why-curve",
    "title": "5. 단순한 합성과 딱 잘라 내는 규칙은 왜 한계가 있을까"
  },
  {
    "id": "names",
    "title": "6. 활성함수의 이름은 출력의 의미와 함께 읽는다"
  },
  {
    "id": "trace",
    "title": "7. 입력 2의 앞 계산과 뒤 계산 이어 보기"
  },
  {
    "id": "step-function",
    "title": "8. 계단 함수에서는 작은 입력 변화가 앞쪽 학습으로 이어지지 않는다"
  },
  {
    "id": "sigmoid",
    "title": "9. 공식 정의에 입력 2를 넣으면 값과 기울기를 다시 얻는다"
  },
  {
    "id": "tanh",
    "title": "10. 부호를 남기는 곡선도 양 끝에서는 기울기가 작아진다"
  },
  {
    "id": "comparison",
    "title": "11. 출력의 의미와 학습 경로를 함께 고른다"
  }
],
    component: () => import("@/pages/articles/ai/activation-functions"),
  },
  {
    slug: "rectifier-activations",
    title: "Rectifier 활성화: ReLU · Dying ReLU · SELU",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 음수를 지우면 돌아갈 학습 신호까지 사라진다"
  },
  {
    "id": "black-box",
    "title": "2. 앞에서 통과했는지를 뒤에서 다시 묻는다"
  },
  {
    "id": "case",
    "title": "3. −2를 살짝 옮겨도 0이면 돌아갈 변화율이 없다"
  },
  {
    "id": "parts",
    "title": "4. 부호를 판단하는 일과 관측을 기록하는 일"
  },
  {
    "id": "why-negative-path",
    "title": "5. 음수를 조금 남기면 변화율도 가는 길이 생긴다"
  },
  {
    "id": "names",
    "title": "6. 음수를 다루는 방식마다 이름이 다르다"
  },
  {
    "id": "trace",
    "title": "7. 같은 (−2,3)을 두 규칙에 끝까지 통과시키면"
  },
  {
    "id": "relu",
    "title": "8. 원문 식에서 음수 기울기를 0으로 두면 ReLU다"
  },
  {
    "id": "negative-slope",
    "title": "9. 음수 기울기 a도 학습하면 무엇이 갱신할까?"
  },
  {
    "id": "self-normalization",
    "title": "10. SELU에 같은 값을 넣어도 두 값이 저절로 표준화되지는 않는다"
  },
  {
    "id": "dying-relu",
    "title": "11. 여러 자료에서 닫힌 경로와 다른 갱신 경로"
  },
  {
    "id": "comparison",
    "title": "12. 값의 분포와 비용까지 같은 조건에서 비교한다"
  }
],
    component: () => import("@/pages/articles/ai/rectifier-activations"),
  },
  {
    slug: "gated-activations",
    title: "Smooth·Gated 활성화: GELU · SiLU · SwiGLU",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 전달할 값과 그 값을 조절할 신호를 따로 만든다"
  },
  {
    "id": "black-box",
    "title": "2. 두 경로가 만나는 곱셈은 전체 흐름의 어디에 있을까?"
  },
  {
    "id": "case",
    "title": "3. 0–1 비율에 원래 값을 곱하면 결과는 음수일 수 있다"
  },
  {
    "id": "parts",
    "title": "4. 두 변환을 따로 배우므로 같은 입력에서 다른 역할이 나온다"
  },
  {
    "id": "why-two-paths",
    "title": "5. 구조를 바꾸면 늘어난 계산도 함께 비교해야 한다"
  },
  {
    "id": "names",
    "title": "6. 곡선 하나와 두 경로 결합 구조는 어떤 이름으로 나눌까?"
  },
  {
    "id": "trace",
    "title": "7. 두 경로의 값을 곱하고 마지막 행렬로 섞어 (2.268941, 0)을 구한다"
  },
  {
    "id": "gelu-silu",
    "title": "8. 원문의 한 칸 정의에 −1을 직접 넣는다"
  },
  {
    "id": "gated-ffn",
    "title": "9. 원문 식 (6)의 세 행렬에 같은 숫자를 대응한다"
  },
  {
    "id": "parameter-budget",
    "title": "10. 같은 숫자 수를 맞추면 중간 폭은 3에서 2로 줄어든다"
  },
  {
    "id": "comparison",
    "title": "11. 조절값의 뜻과 실제 실험 조건을 함께 남긴다"
  }
],
    component: () => import("@/pages/articles/ai/gated-activations"),
  },
  {
    slug: "reverse-mode-autodiff",
    title: "Reverse-mode autodiff: Graph · Tape · VJP",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 중간값을 두 번 썼다면 돌아오는 변화율도 두 길에서 더한다"
  },
  {
    "id": "black-box",
    "title": "2. 값을 만드는 계산을 먼저 끝내고 반대 순서로 돌아온다"
  },
  {
    "id": "case",
    "title": "3. 한 길의 기여를 덮어쓰면 26 대신 24 또는 2가 된다"
  },
  {
    "id": "parts",
    "title": "4. 값의 저장 공간, 연산 기록, 돌아오는 기여는 따로 둔다"
  },
  {
    "id": "why-reuse",
    "title": "5. 처음 숫자를 하나씩 바꿔 전체 계산을 반복할 필요가 없다"
  },
  {
    "id": "names",
    "title": "6. 이미 본 기록과 기여에 이름을 붙인다"
  },
  {
    "id": "tape",
    "title": "7. 역전파에 필요한 값만 저장한다"
  },
  {
    "id": "trace",
    "title": "8. 42에서 시작해 13을 합친 뒤 26과 39를 돌려준다"
  },
  {
    "id": "reverse-mode",
    "title": "9. VJP는 필요한 곱만 구하고 모든 편미분 표를 먼저 만들지 않는다"
  },
  {
    "id": "source-forward",
    "title": "10. 공식 LinearFunction 원문에 같은 입력 2와 가중치 3을 넣는다"
  },
  {
    "id": "source-backward",
    "title": "11. 공식 예제의 backward에 13을 넣으면 입력별 기울기 세 개가 나온다"
  },
  {
    "id": "save-recompute",
    "title": "12. 저장한 값을 버리거나 바꾸면 같은 순전파를 재현해야 한다"
  },
  {
    "id": "boundaries",
    "title": "13. 한 그래프에서 기울기를 더하는 규칙과 여러 번 호출할 때의 누적 방식을 구분한다"
  }
],
    component: () => import("@/pages/articles/ai/reverse-mode-autodiff"),
  },
  {
    slug: "softmax",
    title: "Softmax: Logit에서 공동 확률까지",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 서로 다른 점수 두 개를 하나의 확률로 읽으려면"
  },
  {
    "id": "black-box",
    "title": "2. 양수로 바꾸고, 합을 구하고, 각자의 몫을 읽는다"
  },
  {
    "id": "case",
    "title": "3. 점수가 0인 후보도 몫을 가진다"
  },
  {
    "id": "parts",
    "title": "4. 한 후보의 계산 안에 다른 후보도 들어간다"
  },
  {
    "id": "why-exponential",
    "title": "5. 점수의 차이를 비율로 바꾸는 지수"
  },
  {
    "id": "names",
    "title": "6. 소프트맥스는 로짓을 합이 1인 확률로 바꾼다"
  },
  {
    "id": "trace",
    "title": "7. 같은 두 점수에서 큰 공통값을 빼도 답은 같다"
  },
  {
    "id": "source-normalization",
    "title": "8. 원문 식 (6.29)와 (6.33)에 같은 숫자를 대입해 본다"
  },
  {
    "id": "temperature",
    "title": "9. 차이를 줄이면 같은 후보가 더 비슷한 몫을 가진다"
  },
  {
    "id": "output-boundary",
    "title": "10. 합이 1이라는 조건과 실제 정답률은 다른 질문이다"
  }
],
    component: () => import("@/pages/articles/ai/softmax"),
  },
  {
    slug: "backprop-optimization",
    title: "신경망 Backprop: Loss에서 Tensor Gradient까지",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 오답 하나가 공유 값마다 다른 수정 신호를 보낸다"
  },
  {
    "id": "black-box",
    "title": "2. 답과 오차를 만든 뒤 같은 계산을 반대로 따라간다"
  },
  {
    "id": "case",
    "title": "3. 같은 크기로 고쳐도 입력 2에 붙은 값은 점수를 두 배 움직인다"
  },
  {
    "id": "parts",
    "title": "4. 공유 곱셈 값과 자료마다 다른 입력은 무엇이 다를까?"
  },
  {
    "id": "why-reuse",
    "title": "5. 연산의 크기는 여전히 중요하지만 입력마다 전체 계산을 반복할 필요는 없다"
  },
  {
    "id": "names",
    "title": "6. 이미 본 값과 두 작업의 이름"
  },
  {
    "id": "loss-function",
    "title": "7. 오차를 어떻게 정하느냐가 돌아올 신호의 뜻과 크기를 정한다"
  },
  {
    "id": "trace",
    "title": "8. 두 점수의 신호를 입력과 짝지으면 네 가중치의 답이 나온다"
  },
  {
    "id": "tensor-backward",
    "title": "9. 전치 위치와 합산 축은 모양과 미분으로 확인한다"
  },
  {
    "id": "source-paper",
    "title": "10. 1986년 원문 식의 입력과 뒤 기여에 같은 숫자를 넣어 본다"
  },
  {
    "id": "source-code",
    "title": "11. 공식 코드에 맞춰 가중치의 저장 방향을 바꾸면 같은 기울기가 나온다"
  },
  {
    "id": "boundaries",
    "title": "12. 기울기를 구한 뒤에는 학습의 다음 단계도 따로 검증한다"
  }
],
    component: () => import("@/pages/articles/ai/backprop-optimization"),
  },
  {
    slug: "training-memory-budget",
    title: "학습 메모리, 가중치부터 활성값까지",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "모델 파일이 2,000바이트인데 학습에는 왜 더 많은 공간이 필요할까?" },
      { id: "tiny-ledger", title: "1. 가중치 2,000바이트가 학습 중 모델 상태 16,000바이트가 되는 과정" },
      { id: "why-five", title: "2. 다섯 벌을 언제, 어디에 쓸까?" },
      { id: "activation-shape", title: "3. 층마다 저장하는 활성값은 얼마나 클까?" },
      { id: "checkpointing", title: "4. 활성값을 버렸다가 역방향 계산 직전에 다시 만드는 체크포인팅" },
      { id: "scale-out", title: "5. 매개변수를 1,000개에서 75억 개로 늘리면?" },
      { id: "real-code", title: "6. PyTorch가 구간 입력을 남기고 다시 실행하는 곳" },
      { id: "decision", title: "7. 사용량이 늘어난 항목부터 찾아보자" },
      { id: "prediction-questions", title: "8. 조건을 바꾸면 메모리 사용량은 어떻게 달라질까?" },
    ],
    component: () => import("@/pages/articles/ai/training-memory-budget"),
  },
  {
    slug: "spiking-neural-networks",
    title: "SNN: LIF·Surrogate Gradient·저전력의 조건",
    subcategory: "ai-foundations",
    sections: [
      { id: "answer", title: "SNN의 발화 조건과 학습 알고리즘 구분" },
      { id: "lif-dynamics", title: "LIF membrane state와 spike" },
      { id: "names", title: "LIF 뉴런의 누설과 누적, 발화와 리셋" },
      { id: "surrogate-gradient", title: "Hard forward·surrogate backward" },
      { id: "bptt", title: "시간축 unroll과 BPTT" },
      { id: "brain-boundary", title: "뇌·Hebbian learning 비유 경계" },
      { id: "hardware", title: "Event-driven hardware와 PVT" },
      { id: "real-code", title: "snnTorch의 리셋 시점과 대체 기울기 설정" },
      { id: "decision", title: "시간 정보와 학습 신호, 실행 비용으로 SNN 고르기" },
    ],
    component: () => import("@/pages/articles/ai/spiking-neural-networks"),
  },
  {
    slug: "optimizers",
    title: "SGD는 평균 기울기로 값을 어떻게 바꿀까?",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 두 번에 나눠 읽은 자료로 값을 한 번만 고치려면?"
  },
  {
    "id": "black-box",
    "title": "2. 둘째 묶음을 다 읽을 때까지 3을 그대로 두는 이유"
  },
  {
    "id": "case",
    "title": "3. 두 평균을 반씩 섞으면 왜 앞의 두 자료가 더 중요해질까?"
  },
  {
    "id": "parts",
    "title": "4. 현재 값과 변화율 합, 자료 수를 따로 기록한다"
  },
  {
    "id": "why-step-size",
    "title": "5. 방향이 맞는데도 오차가 커질 때"
  },
  {
    "id": "names",
    "title": "6. 기울기 4와 이동량 −0.4는 어떻게 다른가?"
  },
  {
    "id": "gradient-estimate",
    "title": "7. 여덟 자료로 구한 기울기는 전체를 얼마나 잘 나타낼까?"
  },
  {
    "id": "trace",
    "title": "8. 오차 2.5와 기울기 4 중 무엇을 써서 3을 2.6으로 바꿀까?"
  },
  {
    "id": "update-contract",
    "title": "9. PyTorch의 SGD 코드에 3, 4, 0.1을 넣어 보자"
  },
  {
    "id": "effective-batch",
    "title": "10. 두 묶음의 손실을 같은 분모로 나누는 이유"
  },
  {
    "id": "release-boundary",
    "title": "11. 학습을 다시 시작해도 같은 값에 도착할까?"
  }
],
    component: () => import("@/pages/articles/ai/optimizers"),
  },
  {
    slug: "momentum-optimizer",
    title: "모멘텀은 지난 기울기를 어떻게 기억할까?",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 기울기가 음수로 바뀌어도 값이 줄어드는 이유"
  },
  {
    "id": "black-box",
    "title": "2. 직전 기록의 90%를 남기면"
  },
  {
    "id": "case",
    "title": "3. 기울기 1, 1, −1을 두 규칙에 넣어 보자"
  },
  {
    "id": "parts",
    "title": "4. 학습을 재개할 때 2.71만 저장해도 될까?"
  },
  {
    "id": "why-memory",
    "title": "5. 방향을 오래 기억하면 어떤 일이 생길까?"
  },
  {
    "id": "names",
    "title": "6. 모멘텀 버퍼와 학습률의 역할"
  },
  {
    "id": "ema",
    "title": "7. 기울기를 더할 때와 평균을 낼 때의 차이"
  },
  {
    "id": "trace",
    "title": "8. 매개변수와 버퍼를 한 쌍으로 추적하기"
  },
  {
    "id": "velocity",
    "title": "9. PyTorch가 버퍼를 갱신하는 순서"
  },
  {
    "id": "nesterov",
    "title": "10. Nesterov를 켜면 왜 반대로 움직일까?"
  },
  {
    "id": "damping-boundary",
    "title": "11. 최솟값을 지나칠 때"
  }
],
    component: () => import("@/pages/articles/ai/momentum-optimizer"),
  },
  {
    slug: "adam-optimizer",
    title: "Adam은 한 걸음의 크기를 어떻게 정할까?",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 기울기가 2에서 −2로 바뀌면 제자리로 돌아올까?"
  },
  {
    "id": "black-box",
    "title": "2. 기울기 하나로 두 가지 평균을 구한다"
  },
  {
    "id": "case",
    "title": "3. 2와 −2가 남긴 방향과 두 번 더한 4"
  },
  {
    "id": "parts",
    "title": "4. 2.9에서 학습을 이어 가려면"
  },
  {
    "id": "why-two-records",
    "title": "5. 제곱 평균의 제곱근으로 나누는 이유"
  },
  {
    "id": "names",
    "title": "6. 두 장부의 이름과 기호"
  },
  {
    "id": "moments",
    "title": "7. m과 v에 기울기가 남는 방식"
  },
  {
    "id": "bias-correction",
    "title": "8. 편향 보정에서 t는 무엇을 셀까?"
  },
  {
    "id": "trace",
    "title": "9. 두 번째 이동이 약 0.005263에 그친 까닭"
  },
  {
    "id": "source-moments",
    "title": "10. PyTorch의 두 변수에 2와 −2를 넣어 보면"
  },
  {
    "id": "preconditioning",
    "title": "11. 제곱근을 보정한 뒤 ε를 더하는 분모"
  },
  {
    "id": "release-boundary",
    "title": "12. 한 번의 계산이 맞으면 수렴도 보장될까?"
  }
],
    component: () => import("@/pages/articles/ai/adam-optimizer"),
  },
  {
    slug: "matrix-orthogonal-optimizers",
    title: "AdamW 다음: 갱신을 직교화하는 옵티마이저와 그 이득 논쟁",
    subcategory: "ai-foundations",
    sections: [
      { id: "overview", title: "1. 같은 토큰으로 손실을 더 내리고 싶을 때, AdamW를 바꿔도 될까" },
      { id: "why", title: "2. 좌표를 하나씩 나누는 Adam은 행렬의 모양을 보지 않는다" },
      { id: "hand-calc", title: "3. 손으로 따라가는 직교화 한 걸음" },
      { id: "practice", title: "4. 실제로 쓰려면 붙는 조정들" },
      { id: "debate", title: "5. 이득은 얼마인가: 양쪽 근거를 나란히" },
      { id: "sources", title: "6. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "7. 조건을 바꾸면 결과는 어떻게 될까" },
    ],
    component: () => import("@/pages/articles/ai/matrix-orthogonal-optimizers"),
  },
  {
    slug: "cross-entropy",
    title: "확률을 비용으로 바꾸기: 교차 엔트로피와 학습 기울기",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 같은 네 기록을 설명하는 데 왜 더 긴 코드가 필요할까"
  },
  {
    "id": "black-box",
    "title": "2 · 실제로 나온 글자와 미리 정한 예측표를 함께 받는다"
  },
  {
    "id": "case",
    "title": "3 · A, A, B, C를 두 가지 이진 코드로 적는다"
  },
  {
    "id": "picture",
    "title": "4 · 글자는 그대로 두고 길이를 정하는 표만 바꾼다"
  },
  {
    "id": "why",
    "title": "5 · 확률을 곱할 때 비용은 더해지게 만든다"
  },
  {
    "id": "names",
    "title": "6 · 한 사건의 비용과 평균 비용에 이름을 붙인다"
  },
  {
    "id": "log-cost",
    "title": "7 · 한 글자의 확률을 비용으로 바꾼다"
  },
  {
    "id": "expectation",
    "title": "8 · 실제 비중의 평균과 관측한 네 값의 평균을 구별한다"
  },
  {
    "id": "entropy",
    "title": "9 · 원래 규칙에 맞춘 평균 길이는 1.5비트다"
  },
  {
    "id": "cross-entropy",
    "title": "10 · 예측표 Q를 쓰면 평균 비용이 1.75비트다"
  },
  {
    "id": "kl-divergence",
    "title": "11 · 추가된 0.25비트는 어느 방향의 차이일까?"
  },
  {
    "id": "softmax-ce-gradient",
    "title": "12 · 같은 비용을 줄일 로짓의 방향을 구한다"
  },
  {
    "id": "paper-shannon",
    "title": "13 · Shannon의 원래 식에 같은 세 확률을 넣는다"
  },
  {
    "id": "implementation",
    "title": "14 · 실제 PyTorch는 네 행의 정답 열을 고른다"
  },
  {
    "id": "stable-log-softmax",
    "title": "15 · 큰 수를 먼저 빼야 작은 차이가 남는다"
  },
  {
    "id": "reduction",
    "title": "16 · 정답 형식과 가중치가 같아 보여도 분모를 확인한다"
  },
  {
    "id": "ce-vs-mse",
    "title": "17 · 관측값의 모양을 정한 뒤 손실을 고른다"
  },
  {
    "id": "support",
    "title": "18 · 실제로 나오는 글자에 확률 0을 주면 어떻게 될까"
  },
  {
    "id": "limits",
    "title": "19 · 낮은 비용이 무엇을 보장하는지 범위를 남긴다"
  },
  {
    "id": "review",
    "title": "20 · 표와 분모를 바꾸기 전에 결과를 예측한다"
  }
],
    component: () => import("@/pages/articles/ai/cross-entropy"),
  },
  {
    slug: "fft",
    title: "네 숫자로 따라가는 FFT: 회전, 계산 재사용, 실제 코드",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1 · 네 숫자를 다시 쓰면서 같은 계산을 덜 한다"
  },
  {
    "id": "black-box",
    "title": "2 · 순서가 있는 값들을 받아 회전별 합을 돌려준다"
  },
  {
    "id": "case",
    "title": "3 · 1, 2, 3, 4에 네 가지 방향 규칙을 적용한다"
  },
  {
    "id": "picture",
    "title": "4 · 두 묶음의 합과 차이를 만든 뒤 함께 쓴다"
  },
  {
    "id": "why",
    "title": "5 · 반 바퀴 떨어진 두 출력은 같은 중간값을 공유한다"
  },
  {
    "id": "names",
    "title": "6 · 표현, 계산 방법, 측정 조건에 이름을 붙인다"
  },
  {
    "id": "fourier",
    "title": "7 · 모든 복소 계수를 보관하면 네 값을 되찾는다"
  },
  {
    "id": "phase",
    "title": "8 · 막대 높이만 남기면 위치 정보가 사라진다"
  },
  {
    "id": "nyquist-boundary",
    "title": "9 · 주파수 구간의 번호와 실제 진동수를 구별한다"
  },
  {
    "id": "window",
    "title": "10 · 창은 입력을 바꾸고 0 채우기는 평가 자리를 늘린다"
  },
  {
    "id": "algorithm",
    "title": "11 · 짝수와 홀수 위치의 변환을 재사용한다"
  },
  {
    "id": "paper-cooley-tukey",
    "title": "12 · 원 논문의 분해식에 같은 네 값을 넣는다"
  },
  {
    "id": "complexity",
    "title": "13 · 단계마다 N만큼 일하고 단계는 log₂N개다"
  },
  {
    "id": "implementation",
    "title": "14 · 실제 KISS FFT는 네 갈래 계산을 한 번 선택한다"
  },
  {
    "id": "implementation-boundary",
    "title": "15 · 역변환 배율과 메모리 약속도 원문에서 확인한다"
  },
  {
    "id": "convolution",
    "title": "16 · 필터를 적용할 때는 꼬리가 앞쪽으로 돌아오지 않게 한다"
  },
  {
    "id": "ai-usage",
    "title": "17 · 긴 음성은 짧은 구간을 옮겨 가며 변환한다"
  },
  {
    "id": "paper-whisper-frontend",
    "title": "18 · Whisper 원문은 복소 계수 뒤에서 정보를 더 줄인다"
  },
  {
    "id": "paper-fnet",
    "title": "19 · FNet은 같은 변환을 학습 가능한 선택 대신 섞기에 쓴다"
  },
  {
    "id": "paper-hyena",
    "title": "20 · Hyena는 긴 필터의 계산과 입력별 조절을 번갈아 적용한다"
  },
  {
    "id": "limits",
    "title": "21 · 어떤 것을 유지하고 어떤 것을 바꿨는지 먼저 묻는다"
  },
  {
    "id": "review",
    "title": "22 · 조건을 바꾸고 결과를 먼저 예상해 본다"
  }
],
    component: () => import("@/pages/articles/ai/fft"),
  },
  {
    slug: "word2vec",
    title: "다섯 단어로 따라가는 Word2Vec: 번호, 두 표, 이웃 선택",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 단어 하나를 어떻게 계산할 수 있는 수로 바꿀까?"
  },
  {
    "id": "black-box",
    "title": "2. 문장을 넣으면 단어 두 개와 수 두 줄이 나온다"
  },
  {
    "id": "case",
    "title": "3. 같은 saw가 두 번 나오는 다섯 단어"
  },
  {
    "id": "picture",
    "title": "4. 보는 범위를 넓히면 선택이 두 개에서 네 개로 는다"
  },
  {
    "id": "why",
    "title": "5. 번호표, 두 역할, 가까운 범위가 각각 필요한 이유"
  },
  {
    "id": "names",
    "title": "6. 이미 본 역할에 이름 붙이기"
  },
  {
    "id": "lookup",
    "title": "7. ID 2는 곱셈으로도 같은 행을 고른다"
  },
  {
    "id": "dual-tables",
    "title": "8. 같은 ID라도 두 표는 역할이 다르다"
  },
  {
    "id": "pair-trace",
    "title": "9. 위치를 먼저 고르고 번호를 읽는다"
  },
  {
    "id": "window",
    "title": "10. 가까운 이웃이 더 자주 뽑히는 이유"
  },
  {
    "id": "paper-word2vec-original",
    "title": "11. 원 논문의 그림과 식에 같은 cat을 넣어 보면"
  },
  {
    "id": "pytorch-lookup",
    "title": "12. 실제 PyTorch는 0을 곱하지 않고 행을 고른다"
  },
  {
    "id": "source-sentence",
    "title": "13. 저자 C 코드는 실제 문장을 어떻게 읽을까"
  },
  {
    "id": "source-pair",
    "title": "14. C 구현에서는 saw가 입력이고 cat이 대상이다"
  },
  {
    "id": "random-boundary",
    "title": "15. 난수의 출발값만 같아서는 부족하다"
  },
  {
    "id": "pairs",
    "title": "16. 두 실행의 쌍이 다르면 앞에서부터 비교한다"
  },
  {
    "id": "release-check",
    "title": "17. 번호표만 바뀌면 크기가 맞는 표도 틀린 값을 낸다"
  },
  {
    "id": "limits",
    "title": "18. 행을 읽었다고 단어의 뜻을 이해한 것은 아니다"
  },
  {
    "id": "review",
    "title": "19. 같은 문장에서 다음 결과를 예측해 보자"
  }
],
    component: () => import("@/pages/articles/ai/word2vec"),
  },
  {
    slug: "word2vec-prediction-objectives",
    title: "같은 다섯 단어로 배우는 CBOW·Skip-gram과 확률 나무",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 같은 문장이 왜 서로 다른 예측 문제가 될까?"
  },
  {
    "id": "black-box",
    "title": "2. 문장을 고른 뒤 두 갈래로 나뉜다"
  },
  {
    "id": "case",
    "title": "3. 다섯 단어와 수의 표 두 개를 고정한다"
  },
  {
    "id": "picture",
    "title": "4. 두 saw를 합쳐 맞히거나 따로 맞힌다"
  },
  {
    "id": "why",
    "title": "5. 무엇을 묶고 무엇을 나눌지 정하는 이유"
  },
  {
    "id": "names",
    "title": "6. 이제 역할에 이름을 붙인다"
  },
  {
    "id": "cbow",
    "title": "7. 두 이웃의 평균으로 cat의 확률 구하기"
  },
  {
    "id": "mean-gradient",
    "title": "8. 평균으로 들어간 오차는 나뉘어 돌아간다"
  },
  {
    "id": "skipgram",
    "title": "9. 같은 cat으로 이웃 두 번을 예측한다"
  },
  {
    "id": "reduction",
    "title": "10. 합과 평균은 어떤 사례를 더 크게 셀까?"
  },
  {
    "id": "hierarchical",
    "title": "11. 단어 하나를 찾는 길에 확률 붙이기"
  },
  {
    "id": "path-probability",
    "title": "12. cat까지 가는 세 번의 선택을 곱한다"
  },
  {
    "id": "huffman",
    "title": "13. 자주 맞힐 단어에는 짧은 길을 준다"
  },
  {
    "id": "huffman-proof",
    "title": "14. 작은 빈도 두 개부터 합쳐도 되는 이유"
  },
  {
    "id": "paper-word2vec-objectives",
    "title": "15. 논문의 방향과 식에 같은 문장을 넣어 보면"
  },
  {
    "id": "source-tree",
    "title": "16. 실제 C 코드가 만든 cat의 주소는 001이다"
  },
  {
    "id": "source-cbow",
    "title": "17. 평균과 경로 오차를 실제 코드에서 따라가 보면"
  },
  {
    "id": "source-update",
    "title": "18. 원본의 입력 갱신에는 나눗셈 하나가 빠져 있다"
  },
  {
    "id": "source-tree-boundary",
    "title": "19. 코드의 정렬 전제까지 확인해야 한다"
  },
  {
    "id": "limits",
    "title": "20. 품질과 속도는 같은 조건에서 비교한다"
  },
  {
    "id": "review",
    "title": "21. 다음 결과를 예측해 보자"
  }
],
    component: () =>
      import("@/pages/articles/ai/word2vec-prediction-objectives"),
  },
  {
    slug: "word2vec-negative-sampling",
    title: "Word2Vec 음수 표본 추출: 세 번의 비교가 바꾸는 두 표",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 관찰 한 번에 모든 단어를 비교해야 할까?"
  },
  {
    "id": "black-box",
    "title": "2. 문장과 추첨표는 맡은 일이 다르다"
  },
  {
    "id": "case",
    "title": "3. 같은 다섯 단어에서 세 번만 비교한다"
  },
  {
    "id": "picture",
    "title": "4. 관찰 한 건에 비교 두 건을 붙인다"
  },
  {
    "id": "why",
    "title": "5. 계산을 줄이면 묻는 질문도 달라진다"
  },
  {
    "id": "names",
    "title": "6. 이제 역할마다 이름을 붙인다"
  },
  {
    "id": "sgns",
    "title": "7. 세 점수를 손실 하나로 모은다"
  },
  {
    "id": "gradient",
    "title": "8. 오차를 두 표의 해당 행으로 돌려보낸다"
  },
  {
    "id": "noise",
    "title": "9. 자주 나온 단어는 얼마나 자주 뽑아야 할까?"
  },
  {
    "id": "count-prior",
    "title": "10. 뽑는 개수는 학습의 비중까지 바꾼다"
  },
  {
    "id": "duplicates",
    "title": "11. 같은 단어가 다시 뽑히면?"
  },
  {
    "id": "subsampling",
    "title": "12. 문장을 먼저 줄이면 이웃부터 달라진다"
  },
  {
    "id": "paper-negative-sampling",
    "title": "13. 논문의 식과 보고된 실험은 구별한다"
  },
  {
    "id": "source-noise",
    "title": "14. 실제 C 코드의 추첨표 만들기"
  },
  {
    "id": "source-update",
    "title": "15. 같은 세 비교를 원본 갱신으로 돌려 보면"
  },
  {
    "id": "source-policy",
    "title": "16. 중복 네 번과 건너뛴 한 번을 따라가면"
  },
  {
    "id": "source-filter",
    "title": "17. 원본은 다섯 단어 가운데 둘을 남긴다"
  },
  {
    "id": "limits",
    "title": "18. 같은 실행인지와 좋은 표현인지는 따로 확인한다"
  },
  {
    "id": "review",
    "title": "19. 다음 결과를 예측해 보자"
  }
],
    component: () => import("@/pages/articles/ai/word2vec-negative-sampling"),
  },
  {
    slug: "subword-static-embeddings",
    title: "fastText 부분 문자열 임베딩: 처음 보는 단어를 철자 조각으로 계산하기",
    subcategory: "ai-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 배운 적 없는 runs에도 숫자를 붙일 수 있을까?"
  },
  {
    "id": "black-box",
    "title": "2. 문자열을 조각으로 바꿔 저장된 줄을 읽는다"
  },
  {
    "id": "case",
    "title": "3. 세 글자씩 잘라 네 번의 기여를 센다"
  },
  {
    "id": "picture",
    "title": "4. 두 단어가 저장 줄 일부를 함께 쓴다"
  },
  {
    "id": "why",
    "title": "5. 철자 반복을 함께 쓰면 없는 단어에도 계산 경로가 생긴다"
  },
  {
    "id": "names",
    "title": "6. 이미 본 조각과 저장 주소에 이름을 붙인다"
  },
  {
    "id": "ngrams",
    "title": "7. 합과 평균을 식으로 구분한다"
  },
  {
    "id": "collisions",
    "title": "8. 겹친 주소와 되풀이된 조각은 모두 횟수가 남는다"
  },
  {
    "id": "static-contextual",
    "title": "9. 문맥이 바뀌어도 같은 조회 함수의 답은 같다"
  },
  {
    "id": "paper-fasttext",
    "title": "10. 논문의 합 점수에 같은 네 기여를 넣어 보면"
  },
  {
    "id": "source-rows",
    "title": "11. 원문은 run에만 전용 번호를 붙인다"
  },
  {
    "id": "source-hash",
    "title": "12. 실제 바이트 계산에서 2번이 두 번 나온다"
  },
  {
    "id": "source-vector",
    "title": "13. 원래 조회 함수는 합을 4로 나눈다"
  },
  {
    "id": "source-update",
    "title": "14. 평균으로 읽었어도 고칠 때의 배율은 따로 본다"
  },
  {
    "id": "unicode",
    "title": "15. 눈에 같은 글자도 바이트열이 다르면 답이 다르다"
  },
  {
    "id": "release",
    "title": "16. 문자열에서 행까지 가는 규칙도 함께 배포한다"
  },
  {
    "id": "evaluation",
    "title": "17. 없는 단어를 처리한 비율과 잘 처리한 정도는 나눠 본다"
  },
  {
    "id": "limits",
    "title": "18. 숫자를 돌려주는 기능은 어디까지인가"
  },
  {
    "id": "review",
    "title": "19. 다음 입력의 경로를 먼저 예상해 보자"
  }
],
    component: () => import("@/pages/articles/ai/subword-static-embeddings"),
  },
];

/** Combined DL articles: foundations + foundation2 + NLP + vision */
export const dlArticles: Article[] = [
  ...dlFoundationArticles,
  ...dlFoundation2Articles,
  ...dlNlpArticles,
  ...dlVisionArticles,
];
