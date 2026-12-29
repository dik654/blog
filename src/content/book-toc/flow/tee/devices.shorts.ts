import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "../isms-aml/trace.ts";
import { TEE_OVERVIEW } from "./tee.shorts.ts";
import { zoomFrom } from "./zoom.ts";

export const DEVICES_VOLUME = {
  id: "tee-nav-devices", tag: "2권 장치", question: "어디까지 따로 실행할까?",
  scenes: trace("급여 계산", "작업 한 건", {
    title: "한 앱이 화면 표시와 금액 계산을 맡는다", subtitle: "원본이 필요한 일은 어느 쪽일까?",
    compare: ["앱이 맡은 두 일", "화면 표시", "지급액", "계산", "급여 원본"],
    takeaway: "이 예에서 급여 원본은 **계산**할 때만 쓰인다.",
    narration: "직원이 화면에서 금액을 확인하기 전에 앱이 급여 계산을 끝내야 한다. 원본을 읽는 일과 화면에 결과를 보여 주는 일을 먼저 구분한다.",
    mentions: ["계산", "급여 원본"],
  }, [
    {
      target: "isolation-units", node: ["격리 단위", "작업 한 건", "분리할 범위"],
      title: "계산에 필요한 부분을 어디까지 묶을까?", subtitle: "같은 작업에 경계를 다르게 그린다",
      compare: ["따로 둘 수 있는 단위", "앱 일부", "계산 코드", "가상 머신", "운영체제 포함"],
      takeaway: "**격리 단위**가 달라지면 계산 코드와 함께 들어가는 부분도 달라진다.",
      narration: "지급액을 구하는 함수와 그 함수가 읽는 값만 따로 둘 수 있다. 가상 머신을 하나의 단위로 고르면 그 안에서 실행되는 운영체제도 경계 안에 들어간다.",
      mentions: ["격리 단위", "가상 머신"],
    },
    {
      target: null, node: ["처리 위치", "분리할 범위", "요청과 응답"],
      title: "계산을 맡긴 쪽에는 무엇이 돌아올까?", subtitle: "장치를 비교할 때 같은 작업을 놓고 본다",
      compare: ["앱과 계산을 나누면", "앱이 요청", "지급액 계산", "앱이 받음", "지급액"],
      takeaway: "**요청과 응답**을 비교하면 어떤 값이 경계를 넘는지 짚을 수 있다.",
      narration: "앱은 계산을 요청하고 처리한 쪽은 지급액을 돌려준다고 하자. 계산에 필요한 내역은 어느 환경에서 읽었는지, 응답으로 보낸 내용은 무엇인지 구분한다.",
      mentions: ["요청과 응답", "지급액"],
    },
  ], zoomFrom(TEE_OVERVIEW, "devices", "2권 장치")),
} satisfies ShortExplainerSpec;

export const UNITS_PART = {
  id: "tee-nav-units", tag: "1부 격리 단위", question: "어느 쪽에서 계산할까?",
  scenes: trace("작업 한 건", "지급액 계산", {
    title: "계산은 같아도 경계를 그리는 곳은 다르다", subtitle: "급여 원본을 읽을 부분을 찾는다",
    compare: ["비교 기준", "필요한 입력", "급여 내역", "같은 결과", "지급액"],
    takeaway: "장치를 비교할 때는 같은 **작업 한 건**을 놓고 본다.",
    narration: "급여 내역을 읽어 지급액을 계산하는 예를 그대로 쓴다. 어느 쪽에서 계산을 요청하고 어느 쪽에서 내역을 읽는지 구분해 보자.",
    mentions: ["작업 한 건", "급여 내역"],
  }, [
    {
      target: "isolation", node: ["격리", "프로그램", "게스트 상태"],
      title: "계산에 쓰는 코드와 메모리를 구분한다", subtitle: "프로그램의 한 부분과 운영체제가 있는 환경",
      compare: ["어디를 둘러쌀까", "코드 일부", "함수와 자료", "가상 머신", "앱과 운영체제"],
      takeaway: "**가상 머신**을 분리하면 그 안에서 운영체제와 앱이 함께 실행된다.",
      narration: "계산이 필요한 코드 일부를 분리하는 방식부터 본다. 이어 가상 머신에서 돌아가는 운영체제와 앱을 한 단위로 보는 경우에 어떤 상태가 보호되는지 확인한다.",
      mentions: ["가상 머신", "코드 일부"],
    },
    {
      target: "arm", node: ["ARM", "앱 요청", "분리한 환경"],
      title: "앱이 보낸 요청은 어디에서 처리할까?", subtitle: "요청을 넘기는 곳과 실행할 공간을 살핀다",
      compare: ["ARM에서 볼 두 곳", "요청을 보냄", "일반 앱", "계산을 맡음", "분리한 환경"],
      takeaway: "**ARM**에서는 앱의 요청이 닿는 곳과 계산에 쓰이는 공간을 비교한다.",
      narration: "일반 앱이 계산을 맡기는 구조부터 읽는다. 또 다른 예로, 작업 자체를 별도의 실행 환경에 두는 방법도 살핀다.",
      mentions: ["ARM", "일반 앱"],
    },
  ], zoomFrom(DEVICES_VOLUME, "isolation-units", "1부 격리 단위")),
} satisfies ShortExplainerSpec;

export const ISOLATION_CHAPTER = {
  id: "tee-nav-isolation", tag: "3장 격리", question: "어느 단위를 보호할까?",
  scenes: trace("프로그램", "급여 앱", {
    title: "지급액을 구하는 부분을 표시한다", subtitle: "다른 장치에서 같은 계산을 맡는 세 가지 예",
    compare: ["앱의 두 가지 역할", "화면 코드", "결과 표시", "계산 코드", "내역 읽기"],
    takeaway: "**계산 코드**가 어느 환경에 속하는지를 기준으로 세 방식을 비교한다.",
    narration: "한 프로그램에서 화면 코드가 계산을 요청하고 계산 코드가 급여 내역을 읽는다. 다음 세 장면은 이 일을 서로 다른 장치에 맡긴 독립적인 예다.",
    mentions: ["계산 코드", "프로그램"],
  }, [
    {
      target: "tee/intel-sgx", node: ["인클레이브", "프로그램", "격리한 부분"],
      title: "앱에서 내역을 읽는 부분을 분리한다", subtitle: "인텔 SGX에서 선택한 코드와 자료",
      compare: ["인클레이브 경계", "안쪽", "계산과 내역", "바깥쪽", "화면 표시"],
      takeaway: "선택한 코드와 자료를 따로 보호하는 공간을 **인클레이브**라고 부른다.",
      narration: "급여를 계산하는 함수와 내역을 인클레이브 안에 둔다고 하자. 그 바깥에 둔 화면은 계산을 요청하고 돌려받은 지급액을 표시한다.",
      mentions: ["인클레이브"],
    },
    {
      target: "tee/intel-tdx", node: ["신뢰 도메인", "격리한 부분", "가상 머신"],
      title: "이번에는 운영체제와 앱을 함께 둔다", subtitle: "인텔 TDX에서 가상 머신 단위로 나눈 예",
      compare: ["가상 머신 안의 구성", "게스트", "운영체제", "그 위의 앱", "급여 계산"],
      takeaway: "TDX에서 가상 머신 단위로 분리한 실행 환경을 **신뢰 도메인**이라고 한다.",
      narration: "급여 앱과 앱이 의존하는 운영체제를 함께 둔 가상 머신을 생각해 보자. 이 안에서 실행하는 쪽을 게스트라고 부른다. 신뢰 도메인 안에 무엇을 넣었는지 다시 그려 본다.",
      mentions: ["가상 머신", "신뢰 도메인", "게스트"],
    },
    {
      target: "tee/amd-sev", node: ["게스트 보호", "가상 머신", "게스트 상태"],
      title: "가상 머신 안에서 어떤 상태를 지킬까?", subtitle: "AMD SEV 계열에서 비교할 대상",
      compare: ["보호하는 항목을 확인", "저장된 값", "게스트 메모리", "실행 중 값", "처리기 상태"],
      takeaway: "**게스트 보호**는 장치가 지원하는 방식에 따라 적용 범위가 다르다.",
      narration: "급여 계산에 쓰는 게스트 메모리와 처리기가 작업을 진행하며 가진 상태를 구분한다. SEV 계열에서 각각을 어떤 방식으로 보호하는지 따로 살핀다.",
      mentions: ["게스트 보호", "게스트 메모리"],
    },
  ], zoomFrom(UNITS_PART, "isolation", "3장 격리")),
} satisfies ShortExplainerSpec;

export const ARM_CHAPTER = {
  id: "tee-nav-arm", tag: "4장 ARM", question: "요청을 어디로 보낼까?",
  scenes: trace("앱 요청", "지급액 계산", {
    title: "앱에서 지급액 조회 버튼을 누른다", subtitle: "요청을 보낸 쪽과 처리할 쪽을 구별한다",
    compare: ["버튼을 누른 뒤", "화면", "조회 요청", "계산할 곳", "확인 전"],
    takeaway: "**앱 요청**이 어느 환경에서 처리되는지 따라간다.",
    narration: "화면에서 지급액 조회를 요청했다고 하자. 버튼이 보이는 곳에서 급여 원본까지 읽어야 하는지, 계산을 따로 맡길 수 있는지 살핀다.",
    mentions: ["앱 요청", "화면"],
  }, [
    {
      target: "tee/op-tee", node: ["요청 처리", "앱 요청", "처리 경계"],
      title: "일반 앱이 계산을 맡기고 결과를 받는다", subtitle: "OP-TEE에서 요청을 받는 신뢰 앱",
      compare: ["요청과 반환", "일반 앱", "계산 요청", "신뢰 앱", "지급액 반환"],
      takeaway: "일반 앱과 **신뢰 앱**이 어떤 내용을 주고받는지 확인한다.",
      narration: "일반 앱이 지급액 계산을 요청하면 OP-TEE에서 동작하는 신뢰 앱이 내역을 읽고 결과를 돌려준다고 하자. 두 앱 사이에 오간 값이 처리 경계를 보여 준다.",
      mentions: ["일반 앱", "신뢰 앱", "처리 경계"],
    },
    {
      target: "tee/arm-cca", node: ["영역 분리", "처리 경계", "분리한 환경"],
      title: "계산할 프로그램을 별도 영역에서 실행한다", subtitle: "ARM CCA에서 따로 마련한 공간",
      compare: ["두 환경의 역할", "일반 환경", "작업 요청", "Realm", "계산 수행"],
      takeaway: "CCA의 **Realm**은 다른 환경과 분리해 작업을 실행하는 공간이다.",
      narration: "이번에는 지급액을 구할 프로그램이 별도 실행 영역(Realm)에서 실행된다고 하자. 앞서 본 앱 간 요청과 달리 여기서는 프로그램이 메모리를 쓰는 영역을 어디까지 분리하는지 본다.",
      mentions: ["Realm"],
    },
  ], zoomFrom(UNITS_PART, "arm", "4장 ARM")),
} satisfies ShortExplainerSpec;
