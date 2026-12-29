import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "../isms-aml/trace.ts";
import { TEE_OVERVIEW } from "./tee.shorts.ts";
import { zoomFrom } from "./zoom.ts";

export const SERVICE_VOLUME = {
  id: "tee-nav-service", tag: "3권 서비스", question: "어느 앱이 답했을까?",
  scenes: trace("작업 한 건", "지급액 계산", {
    title: "서비스가 지급액을 돌려줬다", subtitle: "이번 요청에 답한 앱을 찾는다",
    compare: ["담당자가 가진 정보", "요청 내용", "급여 계산", "받은 응답", "지급액"],
    takeaway: "**받은 응답**만으로는 어떤 버전의 앱이 계산했는지 알기 어렵다.",
    narration: "급여 계산을 맡겼더니 지급액이 돌아왔다. 이 작업 한 건을 어떤 서버와 앱이 맡았는지 알아보려면 계산이 시작되기 전의 기록까지 찾아봐야 한다.",
    mentions: ["받은 응답", "작업 한 건"],
  }, [
    {
      target: "run-records", node: ["운영 기록", "서버 시작", "배포한 앱"],
      title: "서버에 앱을 올릴 때 남은 기록을 찾는다", subtitle: "시작한 환경과 올린 앱을 함께 본다",
      compare: ["어떤 기록을 볼까", "서버 시작", "부팅 기록", "프로그램", "배포 기록"],
      takeaway: "**운영 기록**에서 서버의 상태와 배포한 앱을 따로 확인한다.",
      narration: "서버가 시작할 때 남긴 부팅 기록으로 운영 기준을 만족하는지 확인한다. 어떤 앱을 올렸는지는 배포 기록을 봐야 알 수 있다.",
      mentions: ["운영 기록", "부팅 기록", "배포 기록"],
    },
    {
      target: null, node: ["결과 대조", "배포한 앱", "실행한 작업"],
      title: "배포 기록에서 실제 요청으로 돌아온다", subtitle: "이번 요청과 같은 번호가 있는지 확인한다",
      compare: ["같은 작업인지 확인", "요청서", "작업 번호", "완료 기록", "번호와 결과"],
      takeaway: "**작업 번호**를 맞춰 배포한 앱이 처리한 요청과 결과를 연결한다.",
      narration: "이 예에서는 급여 앱이 요청을 받을 때 번호를 붙인다. 완료 기록에서 같은 작업 번호를 찾으면 이 지급액이 어느 요청에 대한 답인지 대조할 수 있다.",
      mentions: ["작업 번호", "완료 기록"],
    },
  ], zoomFrom(TEE_OVERVIEW, "service", "3권 서비스")),
} satisfies ShortExplainerSpec;

export const RECORDS_PART = {
  id: "tee-nav-records", tag: "1부 운영 기록", question: "무슨 기록을 이어 볼까?",
  scenes: trace("작업 한 건", "지급액 계산", {
    title: "계산을 시작하기 전과 끝낸 뒤를 나눈다", subtitle: "같은 요청을 두 시점에서 살핀다",
    compare: ["시점에 따라 다른 질문", "실행 전", "어떤 앱인가", "실행 후", "무엇을 냈나"],
    takeaway: "**작업 한 건**의 출처를 찾으려면 두 시점의 기록이 필요하다.",
    narration: "급여를 처리할 앱이 준비됐다는 사실과 요청이 끝났다는 사실은 확인하는 시점이 다르다. 작업 한 건을 두 시점에 걸쳐 살핀다.",
    mentions: ["작업 한 건"],
  }, [
    {
      target: "deployment", node: ["배포", "부팅 기록", "배포 기록"],
      title: "앱이 실행될 환경과 버전을 찾는다", subtitle: "서버를 먼저 보고 그 위에 올린 앱을 본다",
      compare: ["서버와 앱", "정책 확인", "허용한 상태", "앱 확인", "올린 버전"],
      takeaway: "서버가 정책에 맞는지, 무엇을 올렸는지 **배포 기록**과 함께 살핀다.",
      narration: "급여를 맡길 컴퓨터의 시작 상태를 운영 기준에 비춰 본다. 그 위에서 어떤 프로그램을 쓰기로 했는지는 배포 기록에서 앱의 버전을 찾아 확인한다.",
      mentions: ["배포 기록"],
    },
    {
      target: "execution", node: ["실행", "실행 요청", "처리 결과"],
      title: "이번 요청에서 금액을 구한 곳을 찾는다", subtitle: "계약에 맡긴 계산과 외부 작업을 비교한다",
      compare: ["같은 실행 요청의 두 예", "계약에서", "금액 계산", "외부에서", "작업 처리"],
      takeaway: "**처리 결과**를 읽을 때 계산을 맡은 곳과 답을 받는 쪽을 구분한다.",
      narration: "계약에서 금액을 구하는 경우와 별도의 작업자가 계산을 맡는 경우를 비교한다. 실행 요청을 누가 받고 어떤 처리 결과를 돌려주는지 각각 살핀다.",
      mentions: ["실행 요청", "처리 결과"],
    },
  ], zoomFrom(SERVICE_VOLUME, "run-records", "1부 운영 기록")),
} satisfies ShortExplainerSpec;

export const DEPLOYMENT_CHAPTER = {
  id: "tee-nav-deployment", tag: "5장 배포", question: "어떤 앱이 올라갔을까?",
  scenes: trace("부팅 기록", "서버 시작", {
    title: "급여 앱을 올릴 서버가 켜졌다", subtitle: "운영자가 먼저 살필 근거",
    compare: ["서버가 시작할 때", "운영 기준", "기대 상태", "실제 기록", "시작한 상태"],
    takeaway: "**부팅 기록**은 서버가 어떤 상태로 시작했는지 살필 자료다.",
    narration: "서버가 켜질 때 남은 부팅 기록이 있다. 앱을 올려도 되는 곳인지 판단하려면 그 기록과 대조할 기준이 필요하다.",
    mentions: ["부팅 기록"],
  }, [
    {
      target: "tee/keylime", node: ["정책 확인", "부팅 기록", "정책 판정"],
      title: "서버가 운영 기준에 맞게 시작했을까?", subtitle: "Keylime으로 부팅 상태를 평가하는 예",
      compare: ["운영 기준과 대조", "기준", "허용할 상태", "판정", "조건에 맞음"],
      takeaway: "어떤 상태를 허용하기로 했는지에 따라 **정책 판정**이 달라진다.",
      narration: "운영자는 미리 허용할 부팅 상태를 정해 둔다. Keylime의 검증기가 관련 기록을 확인해 조건에 맞는다고 판정했다고 하자. 아직 어느 앱을 올렸는지는 알 수 없다.",
      mentions: ["정책 판정"],
    },
    {
      target: "tee/dstack", node: ["앱 배포", "정책 판정", "배포 기록"],
      title: "이번에는 급여 앱을 올린 기록을 본다", subtitle: "dstack에서 실행할 앱과 환경을 확인하는 예",
      compare: ["배포한 대상", "앱", "지정한 버전", "실행할 곳", "가상 머신"],
      takeaway: "**배포 기록**에는 환경과 그곳에서 실행할 앱을 연결할 단서가 있다.",
      narration: "정책 판정에 이어 앱과 환경을 대조할 때는 어떤 기록이 필요할까? 별도의 dstack 사례에서 가상 머신에 배포한 앱을 어떻게 식별하는지 살핀다.",
      mentions: ["배포 기록", "가상 머신"],
    },
  ], zoomFrom(RECORDS_PART, "deployment", "5장 배포")),
} satisfies ShortExplainerSpec;

export const EXECUTION_CHAPTER = {
  id: "tee-nav-execution", tag: "6장 실행", question: "누가 계산을 마쳤을까?",
  scenes: trace("실행 요청", "지급액 계산", {
    title: "요청 한 건에서 계산할 곳을 찾는다", subtitle: "같은 질문을 두 서비스 구조에 적용한다",
    compare: ["요청에서 찾을 정보", "앱이 맡긴 일", "지급액 계산", "돌려받을 값", "지급액"],
    takeaway: "**실행 요청**을 받은 곳과 계산을 끝내는 곳을 찾아본다.",
    narration: "지급액을 구한다는 요청이 있다고 하자. 계산을 맡은 곳에서 자료를 어떻게 다루고 어느 쪽으로 답을 돌려주는지 두 사례로 비교한다.",
    mentions: ["실행 요청"],
  }, [
    {
      target: "tee/oasis", node: ["기밀 계약", "실행 요청", "계약 실행"],
      title: "계약 안에서 계산할 때 무엇을 공개할까?", subtitle: "Oasis에서 자료를 다루는 예",
      compare: ["계약이 다룰 값", "내부 상태", "세부 내역", "요청자 응답", "허용한 결과"],
      takeaway: "**기밀 계약** 안에서 읽는 자료와 요청자에게 줄 값을 따로 정한다.",
      narration: "Oasis의 기밀 계약처럼 입력과 상태를 보호하며 실행하는 프로그램을 생각해 보자. 예시에서는 세부 내역을 읽어 계산하고 허용한 결과만 요청자에게 돌려준다.",
      mentions: ["기밀 계약", "세부 내역"],
    },
    {
      target: "tee/phala", node: ["외부 연산", "계약 실행", "처리 결과"],
      title: "계산을 맡은 작업자는 어디에 있을까?", subtitle: "Phala에서 체인 밖의 작업자가 처리하는 예",
      compare: ["일과 결과의 구분", "외부 작업자", "계산 수행", "요청한 쪽", "결과 수신"],
      takeaway: "**외부 연산**으로 얻은 처리 결과를 원래 요청과 대조한다.",
      narration: "이번에는 Phala의 사례에서 체인 밖의 작업자가 계산을 맡는 구조를 본다. 어떤 일을 맡겼고 어느 처리 결과가 그 요청에 해당하는지 확인하면 처음의 작업 한 건으로 돌아올 수 있다.",
      mentions: ["외부 연산", "처리 결과"],
    },
  ], zoomFrom(RECORDS_PART, "execution", "6장 실행")),
} satisfies ShortExplainerSpec;
