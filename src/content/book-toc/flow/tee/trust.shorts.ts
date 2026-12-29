import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "../isms-aml/trace.ts";
import { TEE_OVERVIEW } from "./tee.shorts.ts";
import { zoomFrom } from "./zoom.ts";

export const TRUST_VOLUME = {
  id: "tee-nav-trust", tag: "1권 신뢰", question: "어디까지 믿어야 할까?",
  scenes: trace("급여 계산", "작업 한 건", {
    title: "직원이 받을 금액만 화면에 보인다", subtitle: "계산에 쓴 원본은 어디에 있을까?",
    compare: ["앱이 다루는 두 값", "입력", "세부 내역", "출력", "지급액"],
    takeaway: "결과 화면에 보이지 않아도 **세부 내역**은 계산에 쓰인다.",
    narration: "직원에게 지급할 금액을 구하는 앱을 떠올려 보자. 화면에 금액 하나만 띄워도 앱이 급여 계산에 쓴 원본은 메모리에 잠시 남는다.",
    mentions: ["세부 내역", "급여 계산"],
  }, [
    {
      target: "run-conditions", node: ["실행 조건", "원본과 키", "허용한 환경"],
      title: "자료를 읽을 수 있는 환경을 정한다", subtitle: "실행할 프로그램과 그 프로그램이 쓸 공간",
      compare: ["함께 정할 조건", "코드", "급여 계산용", "보호 공간", "메모리"],
      takeaway: "**실행 조건**에는 어떤 프로그램이 어느 공간을 쓰는지가 들어간다.",
      narration: "작업에 필요한 원본과 키를 맡길 곳을 고른다. 내역을 읽는 코드와 읽은 값을 담아 둘 메모리의 보호 조건을 함께 정한다.",
      mentions: ["실행 조건", "메모리"],
    },
    {
      target: null, node: ["다시 열기", "저장한 내역", "조건 대조"],
      title: "앱을 다시 시작하면 무엇을 확인할까?", subtitle: "처음 정한 조건을 복구할 때도 적용한다",
      compare: ["시점이 달라진다", "저장 당시", "허용 조건", "복구 시점", "현재 환경"],
      takeaway: "저장 당시의 조건과 **현재 환경**을 다시 대조한다.",
      narration: "어제 작업을 멈췄다가 오늘 이어 한다고 하자. 파일이 남아 있어도 오늘 실행한 프로그램이 원래 정한 조건에 맞는지 살펴야 한다.",
      mentions: ["현재 환경"],
    },
  ], zoomFrom(TEE_OVERVIEW, "trust", "1권 신뢰")),
} satisfies ShortExplainerSpec;

export const CONDITIONS_PART = {
  id: "tee-nav-conditions", tag: "1부 실행 조건", question: "자료를 언제 맡길까?",
  scenes: trace("작업 한 건", "급여 계산", {
    title: "급여 내역을 다른 컴퓨터에서 처리한다", subtitle: "보내는 쪽에서 먼저 정할 것",
    compare: ["누가 무엇을 하나", "업무 앱", "계산 요청", "실행 환경", "내역 읽기"],
    takeaway: "요청하는 쪽에서 **실행 환경**에 필요한 조건을 먼저 정한다.",
    narration: "업무 앱이 계산을 맡길 곳을 찾는다. 상대가 요청을 받았다는 응답만으로는 어느 프로그램이 자료를 읽을지 알 수 없다.",
    mentions: ["실행 환경", "업무 앱"],
  }, [
    {
      target: "boundary", node: ["경계", "작업 한 건", "보호할 메모리"],
      title: "원본을 읽는 순간에 경계를 그린다", subtitle: "자료가 놓이는 자리까지 따라간다",
      compare: ["읽을 때의 구분", "보호할 값", "내역과 키", "쓰는 곳", "계산 메모리"],
      takeaway: "**경계**를 정할 때는 파일을 열어 둔 메모리까지 포함한다.",
      narration: "급여 내역과 키가 프로그램에 들어간 뒤 어느 메모리에 놓이는지 살핀다. 그 값을 지키는 데 필요한 구성 요소가 어디까지인지도 드러난다.",
      mentions: ["경계", "내역과 키"],
    },
    {
      target: "check", node: ["확인", "실행 환경", "보호 한계"],
      title: "정해 둔 조건과 실제 실행을 대조한다", subtitle: "이번 확인에서 알 수 있는 범위",
      compare: ["확인할 시점", "맡기기 전", "실행 환경", "다시 열 때", "복구 조건"],
      takeaway: "지금의 실행 환경을 확인해도 **복구 조건**은 따로 점검해야 한다.",
      narration: "지금 자료를 보낼 환경이 조건에 맞는지 확인한다. 작업을 이어 할 때도 같은 근거만으로 충분한지 따져 보고 보호 한계를 정리한다.",
      mentions: ["복구 조건", "보호 한계"],
    },
  ], zoomFrom(TRUST_VOLUME, "run-conditions", "1부 실행 조건")),
} satisfies ShortExplainerSpec;

export const BOUNDARY_CHAPTER = {
  id: "tee-nav-boundary", tag: "1장 경계", question: "계산할 때 무엇을 지킬까?",
  scenes: trace("작업 한 건", "급여 계산", {
    title: "지급액을 계산하려고 파일을 연다", subtitle: "원본이 읽히는 순간을 찾는다",
    compare: ["같은 내역의 두 상태", "보관 중", "잠긴 파일", "계산 중", "읽을 수 있음"],
    takeaway: "**작업 한 건**을 따라가며 급여 내역을 읽는 순간을 찾는다.",
    narration: "저장해 둔 파일을 열면 프로그램에서 급여 내역을 읽을 수 있다. 이 순간에는 파일을 보관할 때와 다른 보호가 필요하다.",
    mentions: ["작업 한 건"],
  }, [
    {
      target: "tee/hw-security", node: ["보호 대상", "작업 한 건", "보호 범위"],
      title: "읽을 수 있는 급여 내역과 키를 찾는다", subtitle: "급여를 계산하는 동안 함께 지킬 값",
      compare: ["작업에 필요한 값", "급여 평문", "읽을 수 있음", "작업용 키", "파일 열기"],
      takeaway: "프로그램이 읽는 **급여 평문**과 작업용 키가 보호 대상이다.",
      narration: "계산에 바로 쓸 수 있게 읽어 낸 급여 내역을 평문이라고 한다. 이 값을 읽는 곳과 작업용 키를 쓰는 곳을 표시하면 보호 범위를 그릴 수 있다.",
      mentions: ["급여 평문", "작업용 키", "보호 범위"],
    },
    {
      target: "tee/tee-tcb", node: ["신뢰 범위", "보호 범위", "신뢰한 구성"],
      title: "그 값이 지켜지려면 무엇이 제대로 작동해야 할까?", subtitle: "보호할 자료에서 보호를 맡은 구성으로",
      compare: ["두 역할의 차이", "계산 코드", "내역 읽기", "장치", "접근 구분"],
      takeaway: "보호가 성립하려면 제대로 작동해야 하는 구성 요소가 **신뢰 범위**다.",
      narration: "계산 코드는 급여 내역을 읽는다. 장치는 어떤 코드가 그 내역에 접근할 수 있는지 구분한다. 이처럼 보호가 의존하는 구성 요소의 묶음을 신뢰 기반(TCB)이라고 한다.",
      mentions: ["계산 코드", "신뢰 범위"],
    },
    {
      target: "tee/tee-memory", node: ["메모리", "신뢰한 구성", "보호할 메모리"],
      title: "프로그램이 읽어 온 값은 어디에 놓일까?", subtitle: "실행 중인 자료의 자리를 확인한다",
      compare: ["저장과 실행", "저장 장치", "급여 파일", "메모리", "계산할 값"],
      takeaway: "**메모리**에서 급여 내역을 읽고 쓰는 동안의 보호도 확인한다.",
      narration: "계산할 값이 저장 장치에서 메모리로 옮겨 왔다. 이 값이 놓인 공간에 접근할 수 있는 주체와 장치가 제공하는 보호를 함께 살핀다.",
      mentions: ["메모리", "저장 장치"],
    },
  ], zoomFrom(CONDITIONS_PART, "boundary", "1장 경계")),
} satisfies ShortExplainerSpec;

export const CHECK_CHAPTER = {
  id: "tee-nav-check", tag: "2장 확인", question: "내역을 다시 열어도 될까?",
  scenes: trace("실행 환경", "급여 앱", {
    title: "어제 멈춘 계산을 다른 곳에서 이어 한다", subtitle: "자료를 보내기 전과 다시 열 때의 차이",
    compare: ["앞뒤로 남은 일", "어제 작업", "내역 저장", "오늘 작업", "계속 계산"],
    takeaway: "오늘의 **실행 환경**이 내역을 맡겨도 되는 곳인지부터 살핀다.",
    narration: "어제 하던 급여 계산을 저장했다. 오늘 요청을 받을 컴퓨터가 어제와 같다는 보장은 없다. 무엇을 확인해야 이어서 작업할 수 있을까?",
    mentions: ["실행 환경"],
  }, [
    {
      target: "tee/tee-attestation", node: ["원격 확인", "실행 환경", "확인 결과"],
      title: "보내기 전에 상대 환경을 확인한다", subtitle: "원격 증명이 알려 주는 내용",
      compare: ["같은 항목을 대조", "기대값", "허용한 앱", "확인 자료", "실행한 앱"],
      takeaway: "**원격 확인**은 실행 환경이 내놓은 근거를 미리 정한 조건과 대조하는 일이다.",
      narration: "급여 앱을 실행한 쪽이 환경을 확인할 자료를 보낸다. 이를 받아 검사하는 쪽에서 실제로 실행한 앱이 허용한 앱에 해당하는지 판단한다.",
      mentions: ["원격 확인", "허용한 앱"],
    },
    {
      target: "tee/tee-sealing", node: ["저장과 복구", "확인 결과", "복구 조건"],
      title: "저장할 때 다시 열 조건을 정한다", subtitle: "오늘의 실행 환경이 그 조건에 맞을까?",
      compare: ["자료를 다시 열 때", "저장할 때", "조건 지정", "복구할 때", "일치 확인"],
      takeaway: "저장한 자료를 여는 데에는 처음에 정한 **복구 조건**이 쓰인다.",
      narration: "어떤 환경에서 다시 열 수 있는지 정해 자료를 보호하는 일을 봉인이라고 한다. 오늘 확인한 환경이 어제 정한 복구 조건까지 만족해야 작업을 이어 갈 수 있다.",
      mentions: ["복구 조건"],
    },
    {
      target: "tee/tee-sidechannel", node: ["한계 점검", "복구 조건", "보호 한계"],
      title: "확인한 범위는 어디까지일까?", subtitle: "일을 마친 뒤에 남는 질문",
      compare: ["확인한 범위", "저장 자료", "조건 확인", "서비스 전체", "별도 점검"],
      takeaway: "확인한 조건을 넘어서는 부분이 어디인지 **보호 한계**를 적어 둔다.",
      narration: "저장한 자료를 다시 열 조건을 확인했다. 이 결과로 서비스 전체가 안전하다고 판단할 수는 없다. 확인한 범위와 별도 점검이 필요한 범위를 나눠 둔다.",
      mentions: ["보호 한계", "서비스 전체"],
    },
  ], zoomFrom(CONDITIONS_PART, "check", "2장 확인")),
} satisfies ShortExplainerSpec;
