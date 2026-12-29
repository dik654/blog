import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "../isms-aml/trace.ts";
import { CRYPTO_OVERVIEW } from "./crypto.shorts.ts";
import { zoomFrom } from "../tee/zoom.ts";

export const SERVICES_VOLUME = {
  id: "crypto-nav-services", tag: "1권 서비스", question: "누가 어떤 키를 맡을까?",
  scenes: trace("접수 기록", "계약서", {
    title: "계약서에 서명하고 상대에게 보낸다", subtitle: "처리할 일",
    compare: ["처리할 일", "보내는 쪽", "서명", "받는 쪽", "확인"],
    takeaway: "**접수 기록**에는 문서와 담당자가 함께 남는다.",
    narration: "사무실에서는 당사자가 문서에 서명하고 전산팀이 전송 프로그램을 관리한다. 두 사람이 찾는 정보는 다르다.",
    mentions: ["접수 기록"],
  }, [
    {
      target: "key-use", node: ["키의 용도", "보낸 문서", "확인할 일"],
      title: "작성자와 수신자가 따로 있다", subtitle: "두 팀은 각각 무엇을 확인할까?",
      compare: ["사무실 두 곳", "가 팀", "작성", "나 팀", "수신"],
      takeaway: "**키의 용도**는 맡은 일에 따라 다르다.",
      narration: "가 팀이 계약서를 작성하고 나 팀이 받는다. 키의 용도를 살필 때 누가 서명했는지 확인하는 일과 문서를 전달하는 일을 따로 적는다.",
      mentions: ["키의 용도"],
    },
    {
      target: "adoption", node: ["도입 기록", "기능 이름", "지원 제품"],
      title: "새 기능을 어느 제품에서 쓸까?", subtitle: "지금 설치한 판본까지 확인한다",
      compare: ["이름을 찾을 곳", "표준", "기능", "제품", "판본"],
      takeaway: "**도입 기록**에 기능과 제품을 함께 적는다.",
      narration: "같은 서비스를 여러 팀이 쓴다. 도입 기록에서 각 팀이 설치한 제품의 이름과 판본을 확인하면 누가 새 기능을 시험할지 정할 수 있다.",
      mentions: ["도입 기록"],
    },
  ], zoomFrom(CRYPTO_OVERVIEW, "services", "1권 서비스")),
} satisfies ShortExplainerSpec;

export const KEY_USE_PART = {
  id: "crypto-nav-key-use", tag: "1부 키의 용도", question: "문서 관리에 어떤 값이 쓰일까?",
  scenes: trace("계약서", "보낸 파일", {
    title: "두 팀이 계약서 한 건을 주고받는다", subtitle: "문서의 두 이름",
    compare: ["문서의 두 이름", "업무 기록", "계약 번호", "저장소", "파일 이름"],
    takeaway: "**계약서**에 붙는 값마다 용도가 있다.",
    narration: "번호로 문서를 찾고 서명으로 작성자를 확인하는 일을 생각해 보자. 두 팀이 자료를 나눠 관리할 때는 또 다른 기록이 필요하다.",
    mentions: ["계약서"],
  }, [
    {
      target: "key-roles", node: ["문서 전송", "계약서", "수신 확인"],
      title: "다른 팀과 계약서를 주고받는다", subtitle: "작성한 파일이 어디에 도착했을까?",
      compare: ["문서 두 건", "원본", "작성팀", "받은 파일", "수신팀"],
      takeaway: "**문서 전송**에는 서로 다른 두 팀이 참여한다.",
      narration: "문서 전송을 요청한 뒤 한쪽에는 서명 기록이, 다른 쪽에는 수신 기록이 남았다. 각자 어디에 키를 썼는지 살핀다.",
      mentions: ["문서 전송"],
    },
    {
      target: "record-id", node: ["파일 대조", "파일 두 개", "식별값"],
      title: "같은 파일을 한 번 더 보냈다", subtitle: "요청이 두 번이면 파일도 둘일까?",
      compare: ["기록의 범위", "첫 요청", "원본", "둘째 요청", "사본"],
      takeaway: "**파일 대조**와 요청 구분에 쓰는 값이 다르다.",
      narration: "한 파일을 두 번 보내면 요청 기록이 두 건 생긴다. 파일 대조에 쓰는 값과 요청마다 새로 붙는 값을 구분해 보자.",
      mentions: ["파일 대조"],
    },
    {
      target: "team-data", node: ["공동 관리", "두 팀의 자료", "업무 분담"],
      title: "두 팀이 합계 하나를 보고한다", subtitle: "원자료와 최종 보고서를 누가 가질까?",
      compare: ["각자 보관할 것", "가 팀", "가 자료", "나 팀", "나 자료"],
      takeaway: "**공동 관리**에서는 보관할 자료부터 나눈다.",
      narration: "두 팀의 숫자를 합한 결과 한 줄만 필요할 때가 있다. 공동 관리 문서에서 각 팀과 결과를 받는 쪽을 찾아본다.",
      mentions: ["공동 관리"],
    },
  ], zoomFrom(SERVICES_VOLUME, "key-use", "1부 키의 용도")),
} satisfies ShortExplainerSpec;

export const ADOPTION_PART = {
  id: "crypto-nav-adoption", tag: "2부 도입 기록", question: "새 표준과 우리 제품은 어디서 만날까?",
  scenes: trace("전환 계획", "제품 한 개", {
    title: "계약서 전송 프로그램을 바꾸려 한다", subtitle: "문서의 범위",
    compare: ["문서의 범위", "표준", "기능 이름", "제품 설명", "지원 항목"],
    takeaway: "**전환 계획**을 세울 때는 제품 기록도 필요하다.",
    narration: "표준이 공개된 날짜와 우리가 쓰는 제품에 그 기능이 들어온 날짜는 다를 수 있다. 문서마다 어느 시점을 가리키는지 살핀다.",
    mentions: ["전환 계획"],
  }, [
    {
      target: "standards", node: ["도입 일정", "안내 문서", "대상 목록"],
      title: "서로 다른 두 날짜가 적혀 있다", subtitle: "지금 쓰는 제품의 일정은 어디 있을까?",
      compare: ["일정 두 개", "표준 안내", "발행일", "사내 계획", "점검일"],
      takeaway: "**도입 일정**은 제품별로 따로 확인한다.",
      narration: "공개된 문서와 사내 계획에서 각 날짜가 가리키는 일을 확인한다. 도입 일정만으로는 실제 설치 여부까지 알 수 없다.",
      mentions: ["도입 일정"],
    },
    {
      target: "interfaces", node: ["제품 명세", "지원 목록", "관련 항목"],
      title: "기능 목록에 이름이 여럿 있다", subtitle: "어떤 항목을 대조할까?",
      compare: ["목록 두 줄", "첫 줄", "키", "둘째 줄", "서명"],
      takeaway: "**제품 명세**에서 필요한 기능의 줄을 찾는다.",
      narration: "제품 명세에서 키를 다루는 부분과 문서에 서명하는 부분을 나란히 본다. 이어서 인증서에 적힌 이름이 어느 부분에 해당하는지 살핀다.",
      mentions: ["제품 명세"],
    },
    {
      target: "links", node: ["연결 환경", "접속 기록", "장비 정보"],
      title: "두 기록을 만든 곳이 다르다", subtitle: "어떤 기록을 먼저 읽을까?",
      compare: ["기록의 출처", "프로그램", "연결 기록", "기기", "제품 명세"],
      takeaway: "**연결 환경**을 설명하는 문서는 한 종류가 아니다.",
      narration: "서비스가 남긴 연결 기록과 장비를 납품할 때 받은 설명서를 구분한다. 연결 환경을 묻는 사람이 어느 쪽을 확인하고 싶은지 알아보자.",
      mentions: ["연결 환경"],
    },
  ], zoomFrom(SERVICES_VOLUME, "adoption", "2부 도입 기록")),
} satisfies ShortExplainerSpec;

export const KEY_ROLES_CHAPTER = {
  id: "crypto-nav-key-roles", tag: "1장 문서 전송", question: "같은 파일에 두 가지 기록이 필요한 이유는?",
  scenes: trace("서명한 파일", "계약서 한 건", {
    title: "계약서를 보내고 처리 내역을 읽는다", subtitle: "두 가지 일",
    compare: ["두 가지 일", "작성", "서명", "전달", "수신"],
    takeaway: "**서명한 파일**에도 수신 기록이 따로 남는다.",
    narration: "서명한 파일을 보낸 다음 작성자가 남긴 서명과 수신자에게 파일이 도착했을 때 남은 기록을 구분한다.",
    mentions: ["서명한 파일"],
  }, [
    {
      target: "crypto/crypto-primitives", node: ["기능 구분", "업무 한 건", "필요한 기능"],
      title: "파일을 확인하는 이유가 다르다", subtitle: "어떤 기능이 필요한지 먼저 적는다",
      compare: ["확인할 두 가지", "자료", "문서", "질문", "작성자"],
      takeaway: "**기능 구분**은 확인할 질문에서 시작한다.",
      narration: "문서를 받았을 때 누가 작성했는지 묻는 경우와 내용이 바뀌었는지 묻는 경우가 있다. 기능 구분부터 해 두면 설명서를 읽기 쉽다.",
      mentions: ["기능 구분"],
    },
    {
      target: "crypto/diffie-hellman", node: ["키 합의", "두 참여자", "공유한 키"],
      title: "두 사람이 함께 쓸 키를 정한다", subtitle: "문서에 나온 디피와 헬먼의 이름",
      compare: ["참여자", "한쪽", "발신자", "다른 쪽", "수신자"],
      takeaway: "**키 합의**에 참여하는 두 쪽을 찾는다.",
      narration: "연결 설명서에서 디피와 헬먼의 이름을 만났다. 키 합의 항목에서는 두 참여자가 함께 쓸 키를 정하는 일을 다룬다.",
      mentions: ["키 합의"],
    },
    {
      target: "crypto/elgamal", node: ["문서 전달", "수신자", "전달할 자료"],
      title: "수신자에게 보낼 문서가 있다", subtitle: "엘가말이라는 이름이 나온 문서를 찾는다",
      compare: ["두 사람", "보내는 쪽", "발신자", "받는 쪽", "수신자"],
      takeaway: "**문서 전달**의 목적지는 수신자다.",
      narration: "엘가말 항목에서 문서 전달에 참여하는 두 사람을 찾는다. 누가 보내고 누가 받을지 표시해 두고 각 사람이 맡은 일을 읽는다.",
      mentions: ["문서 전달"],
    },
  ], zoomFrom(KEY_USE_PART, "key-roles", "1장 문서 전송")),
} satisfies ShortExplainerSpec;

export const RECORD_ID_CHAPTER = {
  id: "crypto-nav-record-id", tag: "2장 파일 대조", question: "두 기록이 같은 파일을 가리킬까?",
  scenes: trace("두 번 전송", "같은 파일", {
    title: "보내기 버튼을 두 번 눌렀다", subtitle: "전송한 시각",
    compare: ["전송한 시각", "처음", "세 시", "다음", "네 시"],
    takeaway: "**두 번 전송**해도 파일 내용은 같을 수 있다.",
    narration: "두 번 전송한 내역이 서로 다른 줄에 적혔다. 이번에는 요청과 파일에 각각 붙는 값을 살핀다.",
    mentions: ["두 번 전송"],
  }, [
    {
      target: "crypto/csprng", node: ["난수", "새 요청", "새 값"],
      title: "새 요청이 올 때마다 값을 뽑는다", subtitle: "매번 새로 정할 값은 무엇일까?",
      compare: ["시점 두 곳", "세 시", "첫째 요청", "네 시", "둘째 요청"],
      takeaway: "**난수**는 새로 뽑아 쓰는 값이다.",
      narration: "전송 요청을 두 번 받았다. 그때마다 뽑아 쓰는 난수와 파일에 저장된 자료를 구분해 기록한다.",
      mentions: ["난수"],
    },
    {
      target: "crypto/hash-theory", node: ["해시", "파일 내용", "요약값"],
      title: "파일을 보낼 때 남긴 값을 읽는다", subtitle: "문서에 나온 해시라는 말",
      compare: ["같은 자료", "보낸 쪽", "요약값 가", "받은 쪽", "요약값 나"],
      takeaway: "**해시** 항목에서 파일 내용과 요약값을 구분한다.",
      narration: "파일을 보낸 쪽과 받은 쪽이 남긴 두 줄을 찾는다. 해시라는 이름 옆에 어떤 파일을 대상으로 한 값인지 기록해 둔다.",
      mentions: ["해시"],
    },
    {
      target: "crypto/poseidon-hash", node: ["함수 이름", "기능 목록", "구현 문서"],
      title: "제품 설명서에 포세이돈이 보인다", subtitle: "기능과 이름이 적힌 줄을 찾는다",
      compare: ["문서의 분류", "기능", "해시", "이름", "포세이돈"],
      takeaway: "**함수 이름**까지 적어야 같은 항목을 찾기 쉽다.",
      narration: "기능 목록에 해시가 여러 줄 있다. 함수 이름이 포세이돈인 항목에 표시한 뒤 그 구현의 문서를 찾는다.",
      mentions: ["함수 이름"],
    },
  ], zoomFrom(KEY_USE_PART, "record-id", "2장 파일 대조")),
} satisfies ShortExplainerSpec;

export const TEAM_DATA_CHAPTER = {
  id: "crypto-nav-team-data", tag: "3장 공동 관리", question: "합계 하나를 내면 원자료는 누가 가질까?",
  scenes: trace("공동 보고", "팀 두 곳", {
    title: "서울팀과 부산팀의 자료로 보고서 하나를 만든다", subtitle: "자료를 가진 곳",
    compare: ["자료를 가진 곳", "서울팀", "서울 수치", "부산팀", "부산 수치"],
    takeaway: "**공동 보고**에서 원자료와 합계를 구분한다.",
    narration: "공동 보고에는 서울팀과 부산팀의 수치를 더한 값이 들어간다. 원자료를 어느 팀에서 맡을지, 합계를 누구와 나눌지는 별개로 정한다.",
    mentions: ["공동 보고"],
  }, [
    {
      target: "crypto/mpc", node: ["공동 계산", "각 팀의 값", "공동 결과"],
      title: "두 팀의 합계를 확인한다", subtitle: "입력과 최종 보고서를 구분한다",
      compare: ["보고서", "각 팀", "원자료", "두 팀", "합계"],
      takeaway: "**공동 계산**에 참여한 두 팀을 적는다.",
      narration: "서울과 부산에서 각자 수치를 낸다. 공동 계산의 대상은 두 수치의 합계다. 결과를 누가 받을지 확인한다.",
      mentions: ["공동 계산"],
    },
    {
      target: "crypto/shamir-secret-sharing", node: ["분할 보관", "보관할 값", "보관 조각"],
      title: "하나의 값을 나누어 맡긴다", subtitle: "샤미르라는 이름이 쓰인 보관 문서",
      compare: ["맡은 부분", "한 담당자", "한 조각", "다른 담당자", "다른 조각"],
      takeaway: "**분할 보관**에서는 조각마다 담당자가 있다.",
      narration: "분할 보관 기록에는 담당자와 맡은 조각이 나온다. 한 사람이 보관한 조각과 전체 자료를 구분해 본다.",
      mentions: ["분할 보관"],
    },
    {
      target: "crypto/paillier-cryptosystem", node: ["합계 요청", "두 수치", "합계"],
      title: "입력한 수치와 합계를 구분한다", subtitle: "파이예 설명에서 예시가 나온 곳",
      compare: ["작업 기록", "입력", "개별 수치", "결과", "합계"],
      takeaway: "**합계 요청**의 결과는 한 줄이다.",
      narration: "파이예를 설명하는 글에서 합계 요청이 어떤 예로 나오는지 찾는다. 계산에 넣은 개별 수치와 보고서의 합계 한 줄을 구별한다.",
      mentions: ["합계 요청"],
    },
  ], zoomFrom(KEY_USE_PART, "team-data", "3장 공동 관리")),
} satisfies ShortExplainerSpec;

export const STANDARDS_CHAPTER = {
  id: "crypto-nav-standards", tag: "4장 도입 일정", question: "문서에 나온 날짜는 누구의 일정일까?",
  scenes: trace("제품 목록", "설치 기록", {
    title: "공지에 나온 제품을 사내 목록에서 찾는다", subtitle: "기록의 주체",
    compare: ["기록의 주체", "공개 자료", "발표자", "사내 자료", "운영팀"],
    takeaway: "**제품 목록**에는 설치한 판본이 필요하다.",
    narration: "공개 자료의 발행일과 우리 팀의 점검일을 구분한다. 제품 목록에서 설치된 버전을 알아야 소식이 우리 팀과도 관련 있는지 확인할 수 있다.",
    mentions: ["제품 목록"],
  }, [
    {
      target: "crypto/quantum-computing-and-cryptographic-risk", node: ["문서 범위", "안내 자료", "대상과 시기"],
      title: "공개 자료의 제목과 날짜를 본다", subtitle: "어떤 시점을 다룬 문서일까?",
      compare: ["읽을 항목", "첫 줄", "대상", "마지막 줄", "일자"],
      takeaway: "**문서 범위**에는 대상과 시점이 모두 들어간다.",
      narration: "양자 계산을 언급한 안내를 찾았다. 문서 범위를 확인할 때 자료를 낸 곳과 날짜도 함께 적어 둔다.",
      mentions: ["문서 범위"],
    },
    {
      target: "crypto/pqc-standards-map-and-families", node: ["표준 이름", "문서 번호", "정식 명칭"],
      title: "표준 문서에 번호가 붙어 있다", subtitle: "목록과 표지에서 같은 번호를 찾는다",
      compare: ["대조할 항목", "목록", "문서 번호", "표지", "제목"],
      takeaway: "**표준 이름**과 발행처를 함께 기록한다.",
      narration: "표준 이름을 줄여 적은 표가 있다. 약칭만 남겨 두면 나중에 찾기 힘드니 문서 번호와 정식 명칭을 함께 적는다.",
      mentions: ["표준 이름"],
    },
    {
      target: "crypto/pqc-migration-timelines-and-inventory", node: ["자산 목록", "설치 제품", "관리 책임자"],
      title: "문서를 읽은 뒤 우리 제품을 찾는다", subtitle: "어느 팀이 관리하는지 확인한다",
      compare: ["제품 한 개", "운영팀", "설치 기록", "담당자", "점검일"],
      takeaway: "**자산 목록**은 제품을 담당자와 연결한다.",
      narration: "자산 목록에서 제품 하나와 설치한 판본을 찾고 운영팀에 연결한다. 이 기록에 담당자가 확인할 날짜를 적는다.",
      mentions: ["자산 목록"],
    },
  ], zoomFrom(ADOPTION_PART, "standards", "4장 도입 일정")),
} satisfies ShortExplainerSpec;

export const INTERFACES_CHAPTER = {
  id: "crypto-nav-interfaces", tag: "5장 제품 명세", question: "설명서에서 어느 항목을 찾을까?",
  scenes: trace("설정 화면", "두 줄", {
    title: "두 이름이 한 화면에 보인다", subtitle: "설정 항목",
    compare: ["설정 항목", "첫 줄", "키", "둘째 줄", "서명"],
    takeaway: "**설정 화면**의 항목 이름을 먼저 읽는다.",
    narration: "설정 화면에는 여러 종류의 이름이 함께 보인다. 이름을 그대로 옮겨 적고 해당하는 문서와 맞춰 본다.",
    mentions: ["설정 화면"],
  }, [
    {
      target: "crypto/ml-kem-and-noisy-equations", node: ["키 항목", "사양서", "기능 이름"],
      title: "설명서의 약칭을 대조한다", subtitle: "설정표의 첫 번째 항목을 읽는다",
      compare: ["두 표기", "제품 표", "약칭", "문서", "정식 이름"],
      takeaway: "**키 항목**에서 제품이 쓴 이름을 확인한다.",
      narration: "설명서의 키 항목을 찾는다. 표에 약칭만 있다면 문서 제목을 함께 기록해 두면 다음에 같은 항목을 다시 찾기 쉽다.",
      mentions: ["키 항목"],
    },
    {
      target: "crypto/post-quantum-signatures", node: ["서명 항목", "서명 기록", "방식 이름"],
      title: "서명 기록에 어떤 이름이 있을까?", subtitle: "서명한 사람과 사용한 방식을 구분한다",
      compare: ["서명한 문서", "기록", "방식", "담당자", "작성자"],
      takeaway: "**서명 항목**에는 사용한 방식도 적는다.",
      narration: "서명 항목에서 문서에 서명한 사람과 프로그램이 기록한 방식 이름을 따로 읽어 본다. 두 정보는 답하는 질문이 다르다.",
      mentions: ["서명 항목"],
    },
    {
      target: "crypto/pq-certificates-and-signature-size", node: ["문서 크기", "인증서", "바이트 수"],
      title: "표에 크기 두 개가 적혔다", subtitle: "인증서 전체와 그 안의 서명을 구분한다",
      compare: ["범위를 맞춘다", "전체", "인증서", "일부", "서명"],
      takeaway: "**문서 크기**를 비교할 때 측정 범위를 맞춘다.",
      narration: "인증서의 한 항목과 파일 전체에 붙은 바이트 수가 다르게 나온다. 문서 크기를 보고할 때 무엇을 셌는지 이름을 붙인다.",
      mentions: ["문서 크기"],
    },
  ], zoomFrom(ADOPTION_PART, "interfaces", "5장 제품 명세")),
} satisfies ShortExplainerSpec;

export const LINKS_CHAPTER = {
  id: "crypto-nav-links", tag: "6장 연결 환경", question: "프로그램 기록과 장비 명세는 어디서 볼까?",
  scenes: trace("연결 기록", "두 지점", {
    title: "두 지점을 이은 그림을 받았다", subtitle: "그림에 나온 것",
    compare: ["그림에 나온 것", "첫째", "프로그램", "둘째", "장비"],
    takeaway: "**연결 기록**에는 관찰한 지점이 있다.",
    narration: "연결 기록을 만든 프로그램의 이름을 찾아보자. 장비에 관한 내용은 별도 목록에서 찾을 수 있다.",
    mentions: ["연결 기록"],
  }, [
    {
      target: "crypto/hybrid-key-exchange-tls-ssh", node: ["접속 방식", "연결 한 건", "방식 기록"],
      title: "두 프로그램의 연결 기록을 찾는다", subtitle: "어느 프로그램이 남겼을까?",
      compare: ["접속 종류", "웹", "브라우저", "원격 작업", "터미널"],
      takeaway: "**접속 방식**은 각 프로그램의 기록에서 읽는다.",
      narration: "브라우저와 터미널에서 남긴 기록을 나란히 둔다. 접속 방식을 나타내는 이름은 기록을 만든 프로그램과 함께 읽는다.",
      mentions: ["접속 방식"],
    },
    {
      target: "crypto/quantum-key-distribution", node: ["장치 연결", "두 지점", "장치 한 쌍"],
      title: "장치 두 대가 서로 떨어져 있다", subtitle: "양자 키 분배 문서의 장비 이름",
      compare: ["두 위치", "한쪽", "송신 장치", "다른 쪽", "수신 장치"],
      takeaway: "**장치 연결** 그림에서 양쪽 끝을 찾는다.",
      narration: "장치 연결 그림에 표시된 두 지점에 어떤 장비가 있는지 각각 읽는다. 프로그램에서 보던 접속 이름과 장비 이름을 구분한다.",
      mentions: ["장치 연결"],
    },
    {
      target: "crypto/qkd-distance-nodes-and-device-attacks", node: ["설치 문서", "장비 명세", "설치 정보"],
      title: "장비가 놓인 장소를 확인한다", subtitle: "목록과 배치도에서 같은 기기를 찾는다",
      compare: ["설치 기록", "장소", "위치", "기기", "모델명"],
      takeaway: "**설치 문서**에 위치와 모델명이 함께 나온다.",
      narration: "설치 문서에서 장비 한 대를 찾고 모델명과 설치 위치를 기록한다. 장비의 표기와 장소에 붙인 이름을 나눠 읽는다.",
      mentions: ["설치 문서"],
    },
  ], zoomFrom(ADOPTION_PART, "links", "6장 연결 환경")),
} satisfies ShortExplainerSpec;
