import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "../isms-aml/trace.ts";
import { CRYPTO_OVERVIEW } from "./crypto.shorts.ts";
import { zoomFrom } from "../tee/zoom.ts";

export const PRODUCTS_VOLUME = {
  id: "crypto-nav-products", tag: "3권 프로그램", question: "계산 결과에 어떤 자료가 따라올까?",
  scenes: trace("실행 기록", "작업 한 건", {
    title: "작업 보고서에 두 프로그램 이름이 적혔다", subtitle: "기록을 남긴 곳",
    compare: ["기록을 남긴 곳", "실행 쪽", "결과", "확인 쪽", "판정"],
    takeaway: "**실행 기록**에서 프로그램이 맡은 일을 찾는다.",
    narration: "작업을 마친 쪽이 보낸 자료와 상대가 확인한 결과를 놓고 보자. 어느 프로그램이 어느 기록을 남겼을까?",
    mentions: ["실행 기록"],
  }, [
    {
      target: "proof-software", node: ["시스템", "확인할 일", "구성 요소"],
      title: "프로그램 이름을 두 줄로 나눠 본다", subtitle: "설계 이름과 실행한 도구를 구분한다",
      compare: ["다른 두 질문", "설계", "무엇을", "구현", "어디서"],
      takeaway: "**시스템** 문서에는 여러 이름이 함께 나온다.",
      narration: "설계에 붙은 이름이 소프트웨어 이름과 다를 수 있다. 시스템이 하는 일을 읽은 뒤 프로그램 목록에서 해당 구현을 찾는다.",
      mentions: ["시스템"],
    },
    {
      target: "runs", node: ["실행 사례", "입력 기록", "결과 보고"],
      title: "작업 한 건을 골라 끝까지 읽는다", subtitle: "결과와 비용을 어디에 적었을까?",
      compare: ["실행 전후", "시작", "입력", "종료", "출력"],
      takeaway: "**실행 사례**에서는 한 건의 앞뒤를 맞춘다.",
      narration: "실행 사례에서 입력과 출력을 먼저 연결한다. 다른 실행의 시간이나 메모리 사용량을 비교하려면 어떤 작업을 맡겼는지도 확인한다.",
      mentions: ["실행 사례"],
    },
  ], zoomFrom(CRYPTO_OVERVIEW, "products", "3권 프로그램")),
} satisfies ShortExplainerSpec;

export const PROOF_SOFTWARE_PART = {
  id: "crypto-nav-proof-software", tag: "1부 시스템", question: "완료 보고에 적힌 이름은 무엇일까?",
  scenes: trace("완료 보고", "요청 한 건", {
    title: "요청한 계산의 결과가 도착했다", subtitle: "다시 확인할 것",
    compare: ["다시 확인할 것", "요청", "처리 조건", "응답", "결과 자료"],
    takeaway: "**완료 보고**에서 설계와 프로그램 이름을 찾는다.",
    narration: "어떤 조건을 확인했는지부터 읽는다. 그 설명이 들어 있는 설계 문서와 실제 실행한 프로그램을 구분해 보자.",
    mentions: ["완료 보고"],
  }, [
    {
      target: "conditions", node: ["검사 조건", "요청서", "판정 항목"],
      title: "보고서가 다루는 조건을 찾는다", subtitle: "확인할 항목은 어디에 적었을까?",
      compare: ["판정에 쓰는 것", "요청", "조건", "결과", "확인 자료"],
      takeaway: "**검사 조건**마다 대응하는 결과를 찾는다.",
      narration: "작업을 요청할 때 적어 둔 검사 조건을 다시 펼친다. 보고서 한 줄이 그중 어떤 항목에 답하는지 확인한다.",
      mentions: ["검사 조건"],
    },
    {
      target: "systems", node: ["설계 이름", "설명서", "구현 이름"],
      title: "설명서와 프로그램 이름을 잇는다", subtitle: "같은 단어를 두 곳에서 찾는다",
      compare: ["목록 두 개", "설계", "문서 제목", "소프트웨어", "제품 이름"],
      takeaway: "**설계 이름**이 그대로 제품명이 되지는 않는다.",
      narration: "제품 설명서에서 설계 이름이 나오는 줄을 찾는다. 사용한 프로그램의 이름은 설치 기록에서 다시 확인한다.",
      mentions: ["설계 이름"],
    },
    {
      target: "components", node: ["구성 요소", "프로그램", "도구 목록"],
      title: "프로그램에 여러 도구가 들어 있다", subtitle: "어디까지가 한 프로그램일까?",
      compare: ["기록할 단위", "전체", "프로그램", "부분", "라이브러리"],
      takeaway: "**구성 요소**마다 따로 붙은 이름이 있다.",
      narration: "한 프로그램을 실행해도 사용한 도구 목록에는 이름이 여러 개 나온다. 구성 요소마다 어떤 일을 맡았는지 읽는다.",
      mentions: ["구성 요소"],
    },
  ], zoomFrom(PRODUCTS_VOLUME, "proof-software", "1부 시스템")),
} satisfies ShortExplainerSpec;

export const RUNS_PART = {
  id: "crypto-nav-runs", tag: "2부 실행 사례", question: "비교할 두 실행은 같은 일을 했을까?",
  scenes: trace("실행 환경", "작업 번호", {
    title: "서로 다른 컴퓨터에서 보고서가 왔다", subtitle: "보고서 두 장",
    compare: ["보고서 두 장", "첫째", "실행 시간", "둘째", "메모리"],
    takeaway: "**실행 환경**과 단위를 맞춘 뒤 기록을 읽는다.",
    narration: "작업 번호가 같아도 보고서에 나온 값은 서로 다른 양을 나타낼 수 있다. 실행한 프로그램과 측정 항목을 먼저 적는다.",
    mentions: ["실행 환경"],
  }, [
    {
      target: "reports", node: ["결과 보고", "작업 한 건", "보고서"],
      title: "받은 결과에서 어떤 점을 볼까?", subtitle: "표 한 줄이 가리키는 대상을 살핀다",
      compare: ["받은 결과", "표", "조회한 값", "설명", "값의 의미"],
      takeaway: "**결과 보고**를 읽을 때 질문도 함께 본다.",
      narration: "결과 보고에는 값의 범위나 작업의 순서 또는 조회 조건이 적혀 있다. 무엇을 물었는지 확인하면 필요한 항목을 찾을 수 있다.",
      mentions: ["결과 보고"],
    },
    {
      target: "workload", node: ["자원 기록", "작업 번호", "사용량"],
      title: "실행한 작업의 사용량을 본다", subtitle: "서로 다른 단위를 구별한다",
      compare: ["같은 작업", "시작할 때", "요청 자료", "마친 뒤", "측정값"],
      takeaway: "**자원 기록**에 작업 번호를 함께 적는다.",
      narration: "자원 기록에서 한 줄은 시간이고 다른 줄은 사용한 메모리의 크기일 수 있다. 어떤 작업을 실행했는지 확인한 뒤 단위를 맞춘다.",
      mentions: ["자원 기록"],
    },
    {
      target: "environments", node: ["가상 머신", "실행 파일", "실행 결과"],
      title: "세 도구의 기록을 나란히 본다", subtitle: "어떤 프로그램을 실행했을까?",
      compare: ["실행 전후", "도구", "프로그램", "기록", "출력"],
      takeaway: "**가상 머신**의 이름과 실행한 파일을 구분한다.",
      narration: "가상 머신 이름이 같아도 실행한 프로그램은 다를 수 있다. 결과를 비교할 때는 파일 이름과 입력이 같은지 먼저 본다.",
      mentions: ["가상 머신"],
    },
  ], zoomFrom(PRODUCTS_VOLUME, "runs", "2부 실행 사례")),
} satisfies ShortExplainerSpec;

export const CONDITIONS_CHAPTER = {
  id: "crypto-nav-conditions", tag: "13장 검사 조건", question: "작업을 의뢰한 쪽은 어떤 답을 받을까?",
  scenes: trace("처리 요청", "작업 번호", {
    title: "계산이 끝나고 받은 문서를 연다", subtitle: "한 건의 앞뒤",
    compare: ["한 건의 앞뒤", "시작", "요청", "끝", "결과"],
    takeaway: "**처리 요청**과 보고서의 번호를 맞춘다.",
    narration: "받은 결과를 읽기 전에 처리 요청을 찾는다. 작업 번호가 같은 두 문서에서 어떤 조건을 확인하려 했는지 살핀다.",
    mentions: ["처리 요청"],
  }, [
    {
      target: "crypto/snark-overview", node: ["완료 문서", "요청 한 건", "응답 자료"],
      title: "작업이 끝났다는 응답이 온다", subtitle: "계산 결과와 함께 받은 자료",
      compare: ["응답에 든 것", "작업", "계산 결과", "근거", "증명"],
      takeaway: "**완료 문서**에 결과와 증명이 같이 들어 있다.",
      narration: "앱에서 맡긴 계산이 끝나고 응답이 돌아왔다고 하자. 계산의 결과와 그 결과를 확인하는 데 쓸 증명이 각각 어디에 적혀 있는지 살핀다.",
      mentions: ["완료 문서"],
    },
    {
      target: "crypto/constraint-systems", node: ["조건 목록", "작업 설명", "확인할 조건"],
      title: "어떤 답을 받아야 할까?", subtitle: "두 값이 같은지 묻는 의뢰를 받았다",
      compare: ["요청서의 두 줄", "입력", "값 두 개", "관계", "같아야 함"],
      takeaway: "**조건 목록**은 어떤 답을 인정할지 정한다.",
      narration: "두 값이 같은지 확인해 달라는 요청을 받았다. 요청에 쓰인 숫자 두 개와 그 두 수가 같아야 한다는 조건을 나눠 읽는다.",
      mentions: ["조건 목록"],
    },
    {
      target: "crypto/groth16", node: ["방식 이름", "증명 한 건", "문서 제목"],
      title: "증명에 붙은 이름을 확인한다", subtitle: "설명서를 찾을 때 볼 항목",
      compare: ["기록의 이름", "구분", "증명 방식", "사례", "Groth16"],
      takeaway: "**방식 이름**으로 해당 문서를 찾는다.",
      narration: "결과를 확인할 때 읽을 문서가 여러 편이라면 어떤 증명 방식을 사용했는지 먼저 찾는다. 여기서는 Groth16이라는 이름을 살핀다.",
      mentions: ["방식 이름"],
    },
  ], zoomFrom(PROOF_SOFTWARE_PART, "conditions", "13장 검사 조건")),
} satisfies ShortExplainerSpec;

export const SYSTEMS_CHAPTER = {
  id: "crypto-nav-systems", tag: "14장 설계 이름", question: "목록에서 어떤 이름을 찾아야 할까?",
  scenes: trace("문서 대조", "이름 세 개", {
    title: "설계 문서 옆에 설치 기록을 둔다", subtitle: "자료의 차이",
    compare: ["자료의 차이", "설계", "문서 번호", "설치", "판본"],
    takeaway: "**문서 대조**를 할 때 같은 항목끼리 짝짓는다.",
    narration: "문서 대조의 첫 단계는 제목을 확인하는 일이다. 프로그램의 판본과 설계의 문서 번호는 따로 기록한다.",
    mentions: ["문서 대조"],
  }, [
    {
      target: "crypto/plonk", node: ["설계 문서", "방식 이름", "문서 한 건"],
      title: "표지에서 설계 이름을 찾는다", subtitle: "어느 방식을 설명하는 문서일까?",
      compare: ["두 곳의 표기", "표지", "PLONK", "본문", "설계 설명"],
      takeaway: "**설계 문서**의 제목에서 PLONK를 찾는다.",
      narration: "제품에 들어간 기능의 이름을 찾는 데서 시작한다. 설계 문서에서 PLONK라는 이름이 어느 대상을 가리키는지 확인한다.",
      mentions: ["설계 문서"],
    },
    {
      target: "crypto/hyperplonk", node: ["관련 설계", "제목 두 개", "문서 두 건"],
      title: "비슷한 이름의 문서가 두 편이다", subtitle: "두 표지를 대조한다",
      compare: ["문서의 표제", "앞 문서", "기본 이름", "이번 글", "긴 이름"],
      takeaway: "**관련 설계**의 이름을 끝까지 적는다.",
      narration: "문서 목록에 PLONK와 HyperPLONK가 함께 보인다. 참고한 문서를 다시 찾을 수 있도록 각각 표제와 발행 정보를 기록한다.",
      mentions: ["관련 설계"],
    },
    {
      target: "crypto/halo2", node: ["개발 도구", "프로그램", "판본 기록"],
      title: "설치 내역에서 도구를 찾는다", subtitle: "같은 이름 아래 여러 판본이 있다",
      compare: ["기록할 이름", "도구", "Halo2", "설치 내역", "판본"],
      takeaway: "**개발 도구**를 적을 때 판본도 남긴다.",
      narration: "어느 프로그램을 썼는지 확인하려고 설치 내역을 연다. Halo2 이름을 찾은 뒤 실제로 사용한 판본을 함께 적어 둔다.",
      mentions: ["개발 도구"],
    },
  ], zoomFrom(PROOF_SOFTWARE_PART, "systems", "14장 설계 이름")),
} satisfies ShortExplainerSpec;

export const COMPONENTS_CHAPTER = {
  id: "crypto-nav-components", tag: "15장 구성 요소", question: "한 프로그램의 자료가 왜 여러 쪽일까?",
  scenes: trace("도구 목록", "제품 한 개", {
    title: "제품 설명서와 부품 목록을 받았다", subtitle: "문서의 크기",
    compare: ["문서의 크기", "전체", "제품 소개", "부분", "도구 설명"],
    takeaway: "**도구 목록**을 먼저 펼치면 설명을 찾기 쉽다.",
    narration: "제품 한 개에 사용한 도구 목록을 옆에 둔다. 제품 전체를 소개하는 쪽과 부분별로 설명한 쪽을 나란히 읽자.",
    mentions: ["도구 목록"],
  }, [
    {
      target: "crypto/stark-theory", node: ["방식 소개", "제품 설명", "방식 이름"],
      title: "제품 소개에서 한 항목을 고른다", subtitle: "어떤 증명에 관한 설명일까?",
      compare: ["문서의 대상", "방식", "STARK", "제품", "도구 이름"],
      takeaway: "**방식 소개**에서 STARK라는 용어를 찾는다.",
      narration: "제품 이름과 함께 어떤 증명 방식을 쓰는지 적힌 설명서를 펼쳐 보자. STARK라는 표기를 만났다면 이를 소개하는 글로 갈 수 있다.",
      mentions: ["방식 소개"],
    },
    {
      target: "crypto/libiop", node: ["라이브러리", "도구 목록", "설명서"],
      title: "여러 이름 사이에서 하나를 찾는다", subtitle: "어디에 쓰는 도구일까?",
      compare: ["목록의 한 줄", "이름", "libiop", "문서", "사용 안내"],
      takeaway: "**라이브러리** 이름으로 사용 안내를 찾는다.",
      narration: "프로그램에서 불러 쓰는 코드 묶음을 라이브러리라고 부른다. 목록에 libiop가 보이면 그 도구를 소개하는 글을 펼친다.",
      mentions: ["라이브러리"],
    },
    {
      target: "crypto/plonky3", node: ["도구 구성", "도구 한 개", "구성 목록"],
      title: "도구 하나를 자세히 본다", subtitle: "전체 설명과 구성 목록을 나란히 둔다",
      compare: ["읽을 순서", "전체", "Plonky3", "부분", "구성 요소"],
      takeaway: "**도구 구성**은 목록에 적힌 이름부터 읽는다.",
      narration: "목록에서 Plonky3이라는 이름을 찾는다. 전체 도구를 설명하는 쪽과 각 구성 요소를 소개하는 쪽을 나눠 읽는다.",
      mentions: ["도구 구성"],
    },
  ], zoomFrom(PROOF_SOFTWARE_PART, "components", "15장 구성 요소")),
} satisfies ShortExplainerSpec;

export const REPORTS_CHAPTER = {
  id: "crypto-nav-reports", tag: "16장 결과 보고", question: "표 한 줄로 무엇을 확인할 수 있을까?",
  scenes: trace("보고서", "표 한 줄", {
    title: "세 업무에서 받은 표를 비교한다", subtitle: "무엇을 물었나",
    compare: ["무엇을 물었나", "자료", "값의 범위", "작업", "순서"],
    takeaway: "**보고서**마다 대답하는 질문이 다르다.",
    narration: "보고서에 숫자가 한 줄만 있어도 그 숫자가 가리키는 것은 다를 수 있다. 어떤 질문을 보냈는지 먼저 찾아본다.",
    mentions: ["보고서"],
  }, [
    {
      target: "crypto/bulletproofs", node: ["범위 확인", "값 한 개", "해당 여부"],
      title: "정해 둔 구간에 들어갈까?", subtitle: "개별 금액을 묻는 경우와 구별한다",
      compare: ["두 가지 질문", "정확한 값", "얼마인가", "범위", "들어가나"],
      takeaway: "**범위 확인**에 필요한 질문을 한 줄로 쓴다.",
      narration: "금액이 정한 구간에 드는지만 알고 싶다고 하자. 금액 자체를 묻는 문장과 구간에 드는지 묻는 문장을 나눠 적어 보자.",
      mentions: ["범위 확인"],
    },
    {
      target: "crypto/nova", node: ["작업 순서", "작업 여러 건", "차례 기록"],
      title: "작업이 이어지는 사례를 읽는다", subtitle: "첫 기록과 마지막 기록의 시점을 본다",
      compare: ["기록한 시점", "앞줄", "이전 작업", "다음 줄", "다음 작업"],
      takeaway: "**작업 순서**에 맞춰 기록을 줄마다 읽는다.",
      narration: "앞 작업에 이어서 다음 작업을 마친 사례를 살핀다. 각 단계에 번호를 적어 두면 한 줄의 결과가 언제까지 한 일인지 알 수 있다.",
      mentions: ["작업 순서"],
    },
    {
      target: "crypto/proofofsql", node: ["조회 결과", "조회 조건", "결과 표"],
      title: "하루 동안 들어온 요청은 몇 건일까?", subtitle: "표에서 날짜와 건수를 찾는다",
      compare: ["요청과 응답", "요청", "해당 날짜", "응답", "그날의 건수"],
      takeaway: "**조회 결과**는 요청한 날짜와 짝을 이룬다.",
      narration: "하루 동안 들어온 요청의 수를 물어보았다. 결과에 숫자가 한 개만 있어도 물어본 날짜가 달라지면 그 숫자가 가리키는 범위도 달라진다.",
      mentions: ["조회 결과"],
    },
  ], zoomFrom(RUNS_PART, "reports", "16장 결과 보고")),
} satisfies ShortExplainerSpec;

export const WORKLOAD_CHAPTER = {
  id: "crypto-nav-workload", tag: "17장 자원 기록", question: "작업을 시작하고 끝낸 기록은 어디에 있을까?",
  scenes: trace("작업 내역", "요청 한 건", {
    title: "같은 번호를 두 문서에서 찾는다", subtitle: "수집 시점",
    compare: ["수집 시점", "시작", "요청 내역", "종료", "측정 결과"],
    takeaway: "**작업 내역**에서 같은 번호의 줄을 맞춘다.",
    narration: "작업 내역에 시작한 시각과 마친 시각을 적는다. 프로그램과 입력이 같아도 측정한 항목이 다르면 표를 따로 읽는다.",
    mentions: ["작업 내역"],
  }, [
    {
      target: "crypto/circom", node: ["작성 파일", "작업 설명", "소스 파일"],
      title: "프로그램에 맡길 일을 적는다", subtitle: "작성한 파일과 실행할 때 넣는 값",
      compare: ["한 작업의 자료", "작성할 때", "소스", "실행할 때", "입력값"],
      takeaway: "**작성 파일**은 무엇을 계산할지 담는다.",
      narration: "계산할 내용을 Circom으로 적은 파일을 찾는다. 파일에 적어 둔 내용과 실행할 때 그 프로그램에 건넬 값을 구분해 둔다.",
      mentions: ["작성 파일"],
    },
    {
      target: "crypto/scroll-zkevm", node: ["처리 기록", "요청 묶음", "실행 내역"],
      title: "여러 요청을 한꺼번에 처리한다", subtitle: "표에서 한 줄이 가리키는 범위",
      compare: ["실행 범위", "작은 단위", "요청 한 건", "큰 단위", "묶음 한 개"],
      takeaway: "**처리 기록**마다 집계 단위를 확인한다.",
      narration: "여러 요청을 한 묶음으로 처리한 사례를 읽는다. 기록 한 줄이 한 요청에 해당하는지, 묶음 전체의 기록인지 확인한다.",
      mentions: ["처리 기록"],
    },
    {
      target: "crypto/prover-memory-and-verifier-cost", node: ["자원 사용", "실행 내역", "측정값"],
      title: "보고서에 나온 숫자 두 개를 읽는다", subtitle: "단위가 다른 측정값을 구분한다",
      compare: ["측정한 양", "시간", "초", "메모리", "바이트"],
      takeaway: "**자원 사용** 기록은 단위와 함께 읽는다.",
      narration: "실행하는 데 걸린 시간과 실행 중 사용한 메모리를 함께 기록했다고 하자. 초와 바이트가 각각 어느 숫자 옆에 붙었는지 살핀다.",
      mentions: ["자원 사용"],
    },
  ], zoomFrom(RUNS_PART, "workload", "17장 자원 기록")),
} satisfies ShortExplainerSpec;

export const ENVIRONMENTS_CHAPTER = {
  id: "crypto-nav-environments", tag: "18장 가상 머신", question: "같은 일을 맡긴 두 기록을 어떻게 읽을까?",
  scenes: trace("실행 파일", "프로그램", {
    title: "한 프로그램을 세 환경에서 실행한다", subtitle: "이름이 붙는 곳",
    compare: ["이름이 붙는 곳", "실행 대상", "파일", "실행한 곳", "환경"],
    takeaway: "**실행 파일**과 환경 이름을 따로 적는다.",
    narration: "비교하려는 두 기록에서 실행 파일 이름을 먼저 맞춘다. 이어서 각 환경에서 입력과 출력을 어디에 기록했는지 본다.",
    mentions: ["실행 파일"],
  }, [
    {
      target: "crypto/sp1", node: ["실행 대상", "실행 요청", "파일 이름"],
      title: "어떤 프로그램을 실행했을까?", subtitle: "실행 환경과 파일 이름을 구분한다",
      compare: ["기록의 항목", "환경", "SP1", "대상", "프로그램"],
      takeaway: "**실행 대상**은 파일 이름에서 찾는다.",
      narration: "SP1에서 프로그램 하나를 실행한 사례를 본다. 어느 환경에서 무엇을 실행했는지 요청서에 적힌 이름을 하나씩 짚어 본다.",
      mentions: ["실행 대상"],
    },
    {
      target: "crypto/risc0", node: ["실행 결과", "프로그램", "출력 기록"],
      title: "프로그램이 남긴 기록을 확인한다", subtitle: "실행한 뒤 어느 값을 읽을 수 있을까?",
      compare: ["실행의 앞뒤", "처음", "입력 자료", "끝", "공개 출력"],
      takeaway: "**실행 결과**에서 공개한 출력을 찾는다.",
      narration: "RISC Zero에서 실행한 프로그램의 기록을 살핀다. 시작할 때 건넨 자료와 실행을 마친 뒤에 공개한 출력을 구별한다.",
      mentions: ["실행 결과"],
    },
    {
      target: "crypto/jolt", node: ["비교 기록", "실행 두 건", "공통 항목"],
      title: "두 번 다 같은 일을 했을까?", subtitle: "두 실행에 붙은 이름을 대조한다",
      compare: ["대조할 조건", "첫째", "프로그램", "둘째", "입력 자료"],
      takeaway: "**비교 기록**에는 같은 조건을 따로 표시한다.",
      narration: "Jolt에서 실행한 사례와 앞에서 살펴본 실행 기록를 나란히 놓아 보자. 비교에 앞서 프로그램과 입력 자료가 같은지 항목별로 표시한다.",
      mentions: ["비교 기록"],
    },
  ], zoomFrom(RUNS_PART, "environments", "18장 가상 머신")),
} satisfies ShortExplainerSpec;
