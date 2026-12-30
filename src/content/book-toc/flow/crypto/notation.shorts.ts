import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "../isms-aml/trace.ts";
import { CRYPTO_OVERVIEW } from "./crypto.shorts.ts";
import { zoomFrom } from "../tee/zoom.ts";

export const NOTATION_VOLUME = {
  id: "crypto-nav-notation", tag: "2권 기호", question: "기호 하나로 무엇을 나타낼까?",
  scenes: trace("낯선 표기", "기호 한 개", {
    title: "숫자 3에 서로 다른 설명이 붙었다", subtitle: "무엇을 세었을까",
    compare: ["무엇을 세었을까", "위치", "셋째 칸", "수량", "세 개"],
    takeaway: "**낯선 표기** 옆에서 이름과 단위를 찾는다.",
    narration: "표에 적힌 3이 순서일 때와 수량일 때는 읽는 방법이 다르다. 문서에 먼저 나온 정의를 찾아보자.",
    mentions: ["낯선 표기"],
  }, [
    {
      target: "values", node: ["수의 표현", "값 하나", "표기 방식"],
      title: "10과 1010이 같은 값을 가리킨다", subtitle: "무엇을 기준으로 읽었을까?",
      compare: ["같은 값", "십진 표기", "10", "이진 표기", "1010"],
      takeaway: "**수의 표현**은 어떤 진법을 쓰는지에 달렸다.",
      narration: "십진 표기의 10을 이진 표기로 쓰면 1010이다. 수의 표현을 읽을 때는 숫자가 몇 자인지와 그 값이 얼마인지 나눠 본다.",
      mentions: ["수의 표현"],
    },
    {
      target: "symbols", node: ["도표 읽기", "표의 한 줄", "기호의 뜻"],
      title: "여러 칸 중 하나를 고른다", subtitle: "이 칸을 설명하는 말은 어디 있을까?",
      compare: ["한 칸의 위치", "행", "사례", "열", "항목"],
      takeaway: "**도표 읽기**의 출발점은 행과 열의 이름이다.",
      narration: "표에서 한 줄을 고른 뒤 맨 위에 적힌 열 이름을 읽는다. 도표 읽기를 마치고 본문으로 돌아가면 어떤 기호가 그 항목을 나타냈는지 찾을 수 있다.",
      mentions: ["도표 읽기"],
    },
  ], zoomFrom(CRYPTO_OVERVIEW, "notation", "2권 기호")),
} satisfies ShortExplainerSpec;

export const VALUES_PART = {
  id: "crypto-nav-values", tag: "1부 수의 표현", question: "같은 숫자를 어떻게 다르게 쓸까?",
  scenes: trace("자료형", "정수 하나", {
    title: "프로그램에서 값 하나를 읽는다", subtitle: "숫자 옆의 정보",
    compare: ["숫자 옆의 정보", "표기", "숫자 3", "단위", "바이트"],
    takeaway: "**자료형**에 따라 값을 적는 방법이 달라진다.",
    narration: "화면에 보이는 숫자와 파일에 기록된 자릿수를 구분한다. 문서에 값의 범위가 나오면 어디에 쓰이는지도 본다.",
    mentions: ["자료형"],
  }, [
    {
      target: "range", node: ["값의 범위", "표기 한 줄", "허용된 값"],
      title: "기호 옆 주석에서 범위를 찾는다", subtitle: "숫자를 어디까지 쓸 수 있을까?",
      compare: ["문서의 두 칸", "표시", "값", "주석", "범위"],
      takeaway: "**값의 범위**가 표시된 곳을 먼저 읽는다.",
      narration: "표시된 수 하나만 보면 그 자리에 들어갈 수 있는 값의 범위를 알기 어렵다. 주석과 자료형 설명을 같이 읽는다.",
      mentions: ["값의 범위"],
    },
    {
      target: "elements", node: ["구성 단위", "기호 하나", "여러 칸"],
      title: "한 값을 여러 칸에 적는다", subtitle: "문서마다 무엇을 한 개로 셌을까?",
      compare: ["두 가지 보기", "요약", "한 값", "상세", "구성 단위"],
      takeaway: "**구성 단위**와 전체 값의 개수를 구분한다.",
      narration: "자료형 설명에는 구성 단위 하나의 크기와 전체 값의 크기가 같이 적힐 수 있다. 각각 어떤 수를 센 것인지 구별한다.",
      mentions: ["구성 단위"],
    },
    {
      target: "sizes", node: ["곱셈 표기", "두 항목", "연산 이름"],
      title: "같은 기호가 다른 표에 나온다", subtitle: "표의 제목이 가리키는 대상은 무엇일까?",
      compare: ["문서의 두 부분", "식", "연산 기호", "목록", "항목 이름"],
      takeaway: "**곱셈 표기** 옆의 항목 이름을 읽는다.",
      narration: "곱셈 표기가 같은 문서라도 수와 식, 자료형 가운데 무엇을 설명하는지 다를 수 있다. 목차에서 필요한 항목을 고른다.",
      mentions: ["곱셈 표기"],
    },
  ], zoomFrom(NOTATION_VOLUME, "values", "1부 수의 표현")),
} satisfies ShortExplainerSpec;

export const SYMBOLS_PART = {
  id: "crypto-nav-symbols", tag: "2부 도표 읽기", question: "식과 그림을 어떻게 오갈까?",
  scenes: trace("표 한 장", "자료 세 칸", {
    title: "문서 한 쪽에 식과 표가 같이 있다", subtitle: "표를 읽는 순서",
    compare: ["표를 읽는 순서", "맨 위", "열 이름", "아래쪽", "각 값"],
    takeaway: "**표 한 장**을 읽을 때도 먼저 열 이름을 확인한다.",
    narration: "자료가 어느 시점의 어떤 값을 가리키는지 확인한다. 식과 그림을 오가면서 같은 대상을 부르는 표기가 있는지 찾는다.",
    mentions: ["표 한 장"],
  }, [
    {
      target: "tables", node: ["값과 식", "표의 열", "사용한 식"],
      title: "표와 식이 한 화면에 있다", subtitle: "두 곳에서 같은 대상을 찾아본다",
      compare: ["화면 두 곳", "왼쪽", "표", "오른쪽", "식"],
      takeaway: "**값과 식**을 연결하는 이름을 찾는다.",
      narration: "값과 식이 함께 나온 표에서 각 열이 무엇을 가리키는지 읽는다. 식에 나온 글자를 열 이름과 맞춰 본다.",
      mentions: ["값과 식"],
    },
    {
      target: "objects", node: ["기호 사전", "낯선 기호", "용어 이름"],
      title: "기호의 이름을 찾아 읽는다", subtitle: "본문의 단어를 도표와 맞춰 본다",
      compare: ["확인할 곳", "도표", "범례", "문장", "정의"],
      takeaway: "**기호 사전**에서 찾은 이름을 범례와 대조한다.",
      narration: "기호 사전에서 먼저 용어를 찾고 그 용어가 나왔던 문장으로 돌아온다. 도표에 같은 이름이 있는지 확인한다.",
      mentions: ["기호 사전"],
    },
    {
      target: "statements", node: ["설명 자료", "질문", "확인 항목"],
      title: "확인할 질문을 한 줄로 적는다", subtitle: "무엇을 보여 주려는 문서일까?",
      compare: ["문서 두 곳", "첫머리", "주장", "결과표", "확인 자료"],
      takeaway: "**설명 자료**의 첫머리와 결과표를 연결한다.",
      narration: "설명 자료에서 확인하려는 주장을 찾아보자. 그 주장과 함께 남긴 자료가 같은 대상을 가리키는지 본다.",
      mentions: ["설명 자료"],
    },
  ], zoomFrom(NOTATION_VOLUME, "symbols", "2부 도표 읽기")),
} satisfies ShortExplainerSpec;

export const RANGE_CHAPTER = {
  id: "crypto-nav-range", tag: "7장 값의 범위", question: "같은 숫자가 적힌 두 칸은 무엇이 다를까?",
  scenes: trace("정수 표기", "숫자 3", {
    title: "값 셋과 셋째 줄을 구분한다", subtitle: "같은 숫자",
    compare: ["같은 숫자", "값", "세 개", "위치", "셋째 줄"],
    takeaway: "**정수 표기**만으로 그 수의 역할을 알기 어렵다.",
    narration: "정수 표기를 읽을 때는 어떤 값이 들어올 수 있는지 살핀다. 표의 열 이름과 설명서의 자료형도 단서다.",
    mentions: ["정수 표기"],
  }, [
    {
      target: "crypto/finite-field-theory", node: ["값의 범위", "정수 하나", "허용 범위"],
      title: "어떤 수를 적을 수 있는 칸일까?", subtitle: "숫자 하나와 그 숫자가 속한 집합",
      compare: ["기호 옆 설명", "예시", "숫자 3", "정의", "값의 범위"],
      takeaway: "**값의 범위**는 예시 하나로 정해지지 않는다.",
      narration: "수 하나가 적힌 칸 옆에 작은 글씨로 설명이 붙어 있다. 그 자리에는 어떤 값이 들어갈 수 있는지 정의를 살핀다.",
      mentions: ["값의 범위"],
    },
    {
      target: "crypto/crt", node: ["나머지 표", "표 한 줄", "두 열 이름"],
      title: "표의 두 열에 같은 숫자가 보인다", subtitle: "숫자를 읽기 전에 열 이름을 확인한다",
      compare: ["표의 머리", "기준", "나누는 수", "기록", "나머지"],
      takeaway: "**나머지 표**에서 기준과 기록을 구분한다.",
      narration: "표 한 줄에는 나누는 수와 나머지가 함께 있다. 같은 숫자도 어느 열에서 읽었는지에 따라 가리키는 대상이 달라진다.",
      mentions: ["나머지 표"],
    },
    {
      target: "crypto/field-arithmetic", node: ["자료형", "숫자 한 개", "형식 이름"],
      title: "값 한 개가 파일에서 차지하는 공간", subtitle: "설명서의 단위를 함께 읽는다",
      compare: ["문서의 단위", "값", "한 개", "저장 공간", "바이트"],
      takeaway: "**자료형** 이름 옆에서 저장 단위를 찾는다.",
      narration: "한 칸에 쓴 정수가 파일에 몇 바이트로 저장되는지 설명서를 읽어 보자. 값의 개수와 그 값이 차지하는 공간을 구별한다.",
      mentions: ["자료형"],
    },
  ], zoomFrom(VALUES_PART, "range", "7장 값의 범위")),
} satisfies ShortExplainerSpec;

export const ELEMENTS_CHAPTER = {
  id: "crypto-nav-elements", tag: "8장 구성 단위", question: "값 하나를 적는 데 몇 칸을 썼을까?",
  scenes: trace("기호 하나", "한 값", {
    title: "한 글자에 여러 칸이 대응한다", subtitle: "두 가지 표현",
    compare: ["두 가지 표현", "식", "한 기호", "표", "여러 칸"],
    takeaway: "**기호 하나**가 가리키는 범위를 확인한다.",
    narration: "기호 하나를 식에서 찾은 뒤 같은 자료를 담은 표로 돌아온다. 한 줄 전체를 뜻하는지 한 칸을 뜻하는지 구분해 보자.",
    mentions: ["기호 하나"],
  }, [
    {
      target: "crypto/extension-field-theory", node: ["원소 표기", "기호 한 개", "표현 한 줄"],
      title: "한 문자 아래에 계수 여러 개가 있다", subtitle: "한 줄이 가리키는 대상",
      compare: ["두 적는 법", "간단히", "문자 하나", "풀어서", "계수 목록"],
      takeaway: "**원소 표기** 한 줄이 값 하나에 해당한다.",
      narration: "기호 하나에 이름 하나가 붙어 있는데 설명에는 계수가 여러 개 나온다. 어떤 목록이 한 원소를 나타내는지 표시한다.",
      mentions: ["원소 표기"],
    },
    {
      target: "crypto/extension-fields", node: ["필드 이름", "값 한 개", "항목 이름"],
      title: "프로그램에서 한 값을 열어 본다", subtitle: "값을 구성하는 항목을 읽는 순서",
      compare: ["문서의 구분", "형식", "자료형", "내용", "세부 항목"],
      takeaway: "**필드 이름**과 그 안에 든 값을 함께 읽는다.",
      narration: "프로그램에서 여러 칸으로 나뉜 값을 펼쳐 본다. 같은 이름을 문서에서 찾아 어떤 칸에 대응하는지 적는다.",
      mentions: ["필드 이름"],
    },
    {
      target: "crypto/binary-field-proving", node: ["비트 단위", "기록 한 줄", "비트 수"],
      title: "표 제목 옆에 적힌 단위를 읽는다", subtitle: "기록 한 줄의 길이는 어떻게 쟀을까?",
      compare: ["두 단위", "개수", "값의 수", "길이", "비트 수"],
      takeaway: "**비트 단위**로 적힌 길이와 값의 수를 구분한다.",
      narration: "표 한 줄에 숫자가 두 개 나온다. 몇 개의 값을 담았는지와 그 값을 적는 데 몇 비트를 썼는지를 나눠 읽는다.",
      mentions: ["비트 단위"],
    },
  ], zoomFrom(VALUES_PART, "elements", "8장 구성 단위")),
} satisfies ShortExplainerSpec;

export const SIZES_CHAPTER = {
  id: "crypto-nav-sizes", tag: "9장 곱셈 표기", question: "같은 기호가 어떤 글에 쓰였을까?",
  scenes: trace("곱셈 기호", "두 항목", {
    title: "자료형마다 곱을 적은 문서가 있다", subtitle: "설명할 대상",
    compare: ["설명할 대상", "첫째 글", "수", "둘째 글", "식"],
    takeaway: "**곱셈 기호**가 나온 문서의 제목을 확인한다.",
    narration: "곱셈 기호가 들어 있는 글들을 모았다. 정수와 다항식, 특정 자료형 가운데 어떤 항목을 설명하는지 확인하고 고르면 된다.",
    mentions: ["곱셈 기호"],
  }, [
    {
      target: "crypto/karatsuba", node: ["정수 곱", "1234와 5678", "7,006,652"],
      title: "두 자리씩 나눈 수를 세 번만 곱한다", subtitle: "1234×5678",
      compare: ["작은 곱의 수", "하나씩 곱할 때", "네 번", "합을 이용할 때", "세 번"],
      takeaway: "한 번 덜 곱해도 **정수 곱**은 7,006,652로 같다.",
      narration: "정수 곱을 구하려고 두 수를 앞뒤 두 자리씩 나눈다. 두 조각의 합을 이용하면 작은 곱 네 개 중 하나를 덜 계산해도 된다.",
      mentions: ["정수 곱", "7,006,652"],
    },
    {
      target: "crypto/sparse-multiplication", node: ["식의 곱", "식 한 쌍", "항의 목록"],
      title: "곱셈 기호 옆의 식을 읽는다", subtitle: "각 항이 적힌 표에는 두 열이 있다",
      compare: ["식의 표기", "표에 쓴 값", "계수", "옆의 번호", "차수"],
      takeaway: "**식의 곱**을 설명하는 표에서 두 열을 찾는다.",
      narration: "다항식을 다루는 글이라면 각 항을 적은 표가 함께 나올 수 있다. 표에서 계수가 든 열과 차수를 적은 열을 구분한다.",
      mentions: ["식의 곱"],
    },
    {
      target: "crypto/frobenius-optimization", node: ["연산 이름", "기호 한 개", "용어 이름"],
      title: "연산에 붙은 이름을 찾는다", subtitle: "목차와 본문에 나온 표기를 대조한다",
      compare: ["이름이 나올 곳", "본문", "용어", "목차", "소제목"],
      takeaway: "**연산 이름**으로 설명이 있는 절을 찾는다.",
      narration: "본문의 기호와 글 제목에 적힌 이름을 나란히 적어 본다. 설명이 필요한 용어를 골라 해당 절로 간다.",
      mentions: ["연산 이름"],
    },
  ], zoomFrom(VALUES_PART, "sizes", "9장 곱셈 표기")),
} satisfies ShortExplainerSpec;

export const TABLES_CHAPTER = {
  id: "crypto-nav-tables", tag: "10장 값과 식", question: "표의 빈칸을 어떻게 되찾을까?",
  scenes: trace("식과 표", "같은 규칙", {
    title: "식을 읽으면 표가 생기고 표를 읽으면 식이 보인다", subtitle: "위치와 값은 쌍이다",
    compare: ["표의 첫 줄", "넣은 수", "0", "나온 수", "1"],
    takeaway: "**식과 표**를 오가려면 값마다 어느 위치에서 읽었는지 알아야 한다.",
    narration: "표의 첫 줄에서 0을 넣어 1을 얻었다. 몇 줄을 더 읽으면 같은 규칙을 식으로 쓸 수 있을까?",
    mentions: ["식과 표"],
  }, [
    {
      target: "crypto/lagrange", node: ["세 점", "표의 세 줄", "2차 이하 식"],
      title: "표에 맞는 식을 찾는다", subtitle: "라그랑주 보간",
      compare: ["입력 3의 값", "표에 없던 칸", "빈칸", "식에 대입", "16"],
      takeaway: "서로 다른 위치의 **세 점**으로 2차 이하의 식 하나가 정해진다.",
      narration: "0, 1, 2를 넣으면 차례로 1, 4, 9가 나온다. 이 세 점을 지나는 2차 이하의 식은 (x+1)²이다. 3을 넣으면 16이 나온다.",
      mentions: ["세 점", "16"],
    },
    {
      target: "crypto/fft", node: ["네 위치", "식의 계수", "위치별 값"],
      title: "계수를 읽어 표의 여러 칸을 계산한다", subtitle: "계산을 공유하는 변환",
      compare: ["같은 식의 두 모습", "계수", "1·2·3·4", "위치별 값", "10·7·15·6"],
      takeaway: "**네 위치**를 짝지어 계산한 값을 원래 순서에 맞춰 적는다.",
      narration: "이번에는 낮은 차수부터 계수가 1, 2, 3, 4인 식을 쓴다. 네 위치 1, 4, 16, 13을 차례로 대입하고 결과를 17로 나눈 나머지를 적는다.",
      mentions: ["네 위치", "계수"],
    },
    {
      target: "crypto/reed-solomon", node: ["전송 기록", "번호 붙은 값", "원본 두 수"],
      title: "도착한 두 줄로 원본을 찾는다", subtitle: "리드·솔로몬 부호",
      compare: ["전송 전과 후", "보낸 값", "2·5·1·4", "남은 값", "빈칸·5·빈칸·4"],
      takeaway: "**전송 기록**을 더 만들어 두면 빈칸 두 개를 채울 수 있다.",
      narration: "원본 2와 3으로 네 칸의 전송 기록을 만들었다. 위치 1의 값 5와 위치 3의 값 4가 정확히 남아 있어 원본 2와 3을 되찾는다.",
      mentions: ["전송 기록"],
    },
  ], zoomFrom(SYMBOLS_PART, "tables", "10장 값과 식")),
} satisfies ShortExplainerSpec;

export const OBJECTS_CHAPTER = {
  id: "crypto-nav-objects", tag: "11장 기호 사전", question: "어떤 그림과 용어를 대조할까?",
  scenes: trace("용어 메모", "기호 세 개", {
    title: "세 글에서 쓰는 용어를 모았다", subtitle: "표기 위치",
    compare: ["표기 위치", "도표", "범례", "본문", "첫 문장"],
    takeaway: "**용어 메모**에 그림과 문장의 위치를 남긴다.",
    narration: "용어 메모에는 단어와 함께 그 단어가 처음 나온 쪽을 적는다. 기호를 찾아 문맥으로 돌아갈 수 있다.",
    mentions: ["용어 메모"],
  }, [
    {
      target: "crypto/elliptic-curves", node: ["그림 범례", "그림 한 장", "기호 이름"],
      title: "그림 위 문자 하나는 어디에 붙었을까?", subtitle: "설명에서 같은 표기를 찾는다",
      compare: ["같은 그림", "위치", "점", "이름", "문자"],
      takeaway: "**그림 범례**에서 점에 붙은 이름을 읽는다.",
      narration: "점 옆에 문자가 적혀 있다. 그림 범례에서 그 이름을 확인한 뒤 설명에서 같은 문자가 가리키는 것을 찾는다.",
      mentions: ["그림 범례"],
    },
    {
      target: "crypto/pairing", node: ["표기 순서", "문자 두 개", "기호 한 쌍"],
      title: "괄호 안에 문자가 두 개 있다", subtitle: "설명이 나오는 순서에 맞춰 읽는다",
      compare: ["나열된 자리", "첫째", "왼쪽", "둘째", "오른쪽"],
      takeaway: "**표기 순서**를 지켜 기호 두 개를 기록한다.",
      narration: "두 기호를 나란히 적은 문장에는 앞의 것과 뒤의 것을 따로 가리키는 말이 나온다. 어느 쪽을 읽고 있는지 순서를 표시해 두자.",
      mentions: ["표기 순서"],
    },
    {
      target: "crypto/discrete-log", node: ["용어 찾기", "용어 메모", "용어 이름"],
      title: "메모한 단어가 제목에 보인다", subtitle: "그 단어가 쓰인 문장으로 돌아간다",
      compare: ["찾아볼 곳", "목차", "제목", "본문", "첫 문단"],
      takeaway: "**용어 찾기**에는 처음 나온 쪽도 적어 둔다.",
      narration: "용어 메모에서 단어 하나를 고른다. 해당 글의 제목을 확인하고 그 단어를 읽은 문단에 표시를 남긴다.",
      mentions: ["용어 찾기"],
    },
  ], zoomFrom(SYMBOLS_PART, "objects", "11장 기호 사전")),
} satisfies ShortExplainerSpec;

export const STATEMENTS_CHAPTER = {
  id: "crypto-nav-statements", tag: "12장 설명 자료", question: "무엇을 확인했다는 말일까?",
  scenes: trace("확인 문서", "주장 한 줄", {
    title: "문서 첫 줄과 첨부 목록을 읽는다", subtitle: "문서 두 부분",
    compare: ["문서 두 부분", "본문", "확인할 말", "첨부", "참고 자료"],
    takeaway: "**확인 문서**에 적힌 질문부터 읽는다.",
    narration: "확인 문서에 질문 하나와 자료 여러 건이 있다. 어떤 문장과 어떤 자료가 짝을 이루는지 표시한다.",
    mentions: ["확인 문서"],
  }, [
    {
      target: "crypto/zk-theory", node: ["확인할 말", "질문 한 줄", "주장 한 줄"],
      title: "두 사람의 대화를 한 줄씩 읽는다", subtitle: "어느 문장을 확인하려는 걸까?",
      compare: ["대화의 역할", "말한 쪽", "주장", "들은 쪽", "질문"],
      takeaway: "**확인할 말**을 한 문장으로 적는다.",
      narration: "상대에게 건넨 말과 상대가 되물은 내용을 나눠 적는다. 어떤 주장의 옳고 그름을 확인하려는지 먼저 정리한다.",
      mentions: ["확인할 말"],
    },
    {
      target: "crypto/polycommit", node: ["첨부 자료", "문서 한 쪽", "자료 이름"],
      title: "두 번에 걸쳐 자료가 도착했다", subtitle: "각 문서의 날짜와 제목을 읽는다",
      compare: ["전달한 때", "처음", "보낸 기록", "나중", "확인 자료"],
      takeaway: "**첨부 자료**가 어느 기록에 딸렸는지 본다.",
      narration: "먼저 도착한 문서와 나중에 받은 첨부 자료를 따로 펼친다. 두 번에 걸쳐 받은 자료가 어떤 주장을 뒷받침하는지 확인한다.",
      mentions: ["첨부 자료"],
    },
    {
      target: "crypto/fri", node: ["검사 항목", "확인 문서", "검사 대상"],
      title: "검사한 항목에 표시를 남긴다", subtitle: "어느 질문에 대한 기록일까?",
      compare: ["두 문장", "질문", "확인 대상", "기록", "검사 결과"],
      takeaway: "**검사 항목**과 각 항목의 결과를 나눠 읽는다.",
      narration: "긴 보고서에 결론 한 줄만 적혀 있다면 어떤 검사를 했는지 더 살펴야 한다. 결론이 가리키는 범위를 항목 이름에서 찾는다.",
      mentions: ["검사 항목"],
    },
  ], zoomFrom(SYMBOLS_PART, "statements", "12장 설명 자료")),
} satisfies ShortExplainerSpec;
