import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. overview(DCM_FILE), black-box(DCM_STEPS), names(DCM_NAMES), source(DCM_SOURCE),
 * operations(DCM_OPS), limits(DCM_LIMITS), prediction-questions(DCM_QUIZ).
 * small-case·why-two·trace는 같은 폴더의 기존 Viz를 절 머리로 올려 쓴다. 숫자는 모두 본문에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const E = (from: string, to: string): ShortEdge => ({ from, to });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const DCM_FILE_SHORT: ShortExplainerSpec = {
  id: "dcm-file",
  tag: "Cloudflare 2025-11",
  question: "파일 하나가 왜 전 세계로?",
  scenes: [
    {
      label: "원인",
      title: "권한 하나가 파일을 두 배로 키웠다",
      subtitle: "권한 변경",
      diagram: { nodes: [N("perm", "권한 변경", "DB 하나", 0, 0, "accent"), N("file", "규칙 파일", "두 배로", 1, 0, "warn")], edges: [E("perm", "file")], pulses: [ask("perm", "file")], marks: [{ x: 144, y: 108, text: "2025년 11월 18일", tone: "muted" }], highlight: ["file"] },
      takeaway: "**권한 변경** 하나에 **규칙 파일**이 두 배가 됐다",
      narration: "데이터베이스 권한 변경 하나가 나쁜 봇을 가려내는 규칙 파일을 두 배로 키웠다.",
      mentions: ["권한 변경", "규칙 파일", "두 배로"],
    },
    {
      label: "배포",
      title: "그 파일은 몇 분마다 전부에 깔린다",
      subtitle: "전 네트워크",
      diagram: { nodes: [N("perm", "권한 변경", "DB 하나", 0, 0), N("file", "규칙 파일", "두 배로", 1, 0, "warn"), N("net", "전 네트워크", "몇 분마다", 1, 1, "accent")], edges: [E("perm", "file"), E("file", "net")], pulses: [ask("file", "net")], highlight: ["net"] },
      takeaway: "**규칙 파일**은 **전 네트워크**에 곧장 깔린다",
      narration: "커진 규칙 파일은 몇 분마다 전 네트워크에 새로 깔렸다.",
      mentions: ["규칙 파일", "전 네트워크", "몇 분마다"],
    },
    {
      label: "증상",
      title: "읽던 프로그램이 멈췄다",
      subtitle: "서버 오류",
      diagram: { nodes: [N("perm", "권한 변경", "DB 하나", 0, 0), N("file", "규칙 파일", "두 배로", 1, 0), N("net", "전 네트워크", "몇 분마다", 1, 1), N("read", "읽는 쪽", "프로그램 멈춤", 0, 1, "warn")], edges: [E("perm", "file"), E("file", "net"), E("net", "read")], pulses: [ask("net", "read")], highlight: ["read"] },
      takeaway: "**읽는 쪽**이 멈춰 서버 오류가 약 3시간 이어졌다",
      narration: "읽는 쪽에서 프로그램 멈춤이 생겨 핵심 트래픽에 서버 오류가 났고, 주된 영향은 약 3시간 이어졌다.",
      mentions: ["읽는 쪽", "프로그램 멈춤"],
    },
    {
      label: "빠진 길",
      title: "일부에게 먼저 가는 길은 있었다",
      subtitle: "타지 않은 길",
      diagram: { nodes: [N("perm", "권한 변경", "DB 하나", 0, 0), N("file", "규칙 파일", "그 길 밖", 1, 0, "warn"), N("net", "전 네트워크", "몇 분마다", 1, 1), N("read", "읽는 쪽", "프로그램 멈춤", 0, 1), N("can", "일부 먼저", "코드는 이 길", 0, 2, "accent")], edges: [E("perm", "file"), E("file", "net"), E("net", "read")], highlight: ["can"] },
      takeaway: "코드는 **일부 먼저** 갔지만 **규칙 파일**은 아니었다",
      narration: "코드는 이 길을 따라 일부 먼저 나갔지만, 규칙 파일은 그 길 밖에 있었다.",
      mentions: ["일부 먼저", "규칙 파일", "코드는 이 길"],
    },
  ],
};

export const DCM_STEPS_SHORT: ShortExplainerSpec = {
  id: "dcm-steps",
  tag: "네 걸음",
  question: "변경은 어떻게 걸을까?",
  scenes: [
    {
      label: "만들기",
      title: "바꾼 것을 만든다",
      subtitle: "첫 걸음",
      diagram: { nodes: [N("make", "만든다", "바꾼 것", 0, 0, "accent"), N("first", "일부 먼저", "먼저 보낸다", 1, 0, "muted")], edges: [E("make", "first")], marks: [{ x: 144, y: 108, text: "코드·설정·표·명령", tone: "muted" }], highlight: ["make"] },
      takeaway: "먼저 **만든다**. 다음은 **일부 먼저**다",
      narration: "코드든 설정이든 바꾼 것을 만든다. 그다음 일부 먼저 보낸다.",
      mentions: ["만든다", "일부 먼저", "바꾼 것"],
    },
    {
      label: "지켜보기",
      title: "일부만 떼어 지켜본다",
      subtitle: "둘째·셋째 걸음",
      diagram: { nodes: [N("make", "만든다", "바꾼 것", 0, 0), N("first", "일부 먼저", "먼저 보낸다", 1, 0, "accent"), N("watch", "떼어 본다", "그 몫만", 1, 1, "accent")], edges: [E("make", "first"), E("first", "watch")], pulses: [ask("first", "watch")], highlight: ["watch"] },
      takeaway: "**떼어 본다**는 **일부 먼저** 받은 몫만 본다는 뜻이다",
      narration: "일부 먼저 받은 쪽을 따로 떼어 본다. 전체에 섞어 보지 않고 그 몫만 본다.",
      mentions: ["떼어 본다", "일부 먼저", "그 몫만"],
    },
    {
      label: "결정",
      title: "넓히거나 되돌린다",
      subtitle: "넷째 걸음",
      diagram: { nodes: [N("make", "만든다", "바꾼 것", 0, 0), N("first", "일부 먼저", "먼저 보낸다", 1, 0), N("watch", "떼어 본다", "그 몫만", 1, 1), N("decide", "넓힘·되돌림", "결과로 정한다", 0, 1, "accent")], edges: [E("make", "first"), E("first", "watch"), E("watch", "decide")], pulses: [ask("watch", "decide")], highlight: ["decide"] },
      takeaway: "**넓힘·되돌림**까지 가야 네 걸음이 끝난다",
      narration: "넓힘·되돌림은 감이 아니라 지켜본 결과로 정한다. 되돌리는 것도 또 하나의 변경이다.",
      mentions: ["넓힘·되돌림"],
    },
    {
      label: "건너뜀",
      title: "코드 밖의 변경은 자주 건너뛴다",
      subtitle: "설정·표·명령",
      diagram: { nodes: [N("make", "만든다", "바꾼 것", 0, 0), N("first", "일부 먼저", "먼저 보낸다", 1, 0, "warn"), N("watch", "떼어 본다", "그 몫만", 1, 1, "warn"), N("decide", "넓힘·되돌림", "결과로 정한다", 0, 1), N("skip", "건너뛰는 것", "설정·표·명령", 0, 2, "warn")], edges: [E("make", "first"), E("first", "watch"), E("watch", "decide")], highlight: ["skip"] },
      takeaway: "**설정·표·명령**은 걸음을 **건너뛰는 것**이 많다",
      narration: "설정·표·명령은 빨라야 하거나 한 벌뿐이거나 일부라는 개념이 없어 걸음을 건너뛰는 것이 많다.",
      mentions: ["설정·표·명령", "건너뛰는 것"],
    },
  ],
};

export const DCM_NAMES_SHORT: ShortExplainerSpec = {
  id: "dcm-names",
  tag: "현장의 이름",
  question: "걸음마다 뭐라 부를까?",
  scenes: [
    {
      label: "비교",
      title: "먼저 받는 쪽과 나머지",
      subtitle: "카나리와 대조군",
      diagram: { nodes: [N("can", "카나리", "5%·500건", 0, 0, "accent"), N("ctl", "대조군", "9,500건", 1, 0, "accent")], edges: [{ from: "can", to: "ctl", dir: "both" }], marks: [{ x: 144, y: 108, text: "20% 대 0%", tone: "warn" }], highlight: ["can", "ctl"] },
      takeaway: "**카나리**와 **대조군**을 같은 시간에 견준다",
      narration: "새 버전을 먼저 받는 쪽이 카나리, 이전 버전을 받는 나머지가 대조군이다.",
      mentions: ["카나리", "대조군"],
    },
    {
      label: "공정하게",
      title: "비교 상대도 새로 띄우고 데운다",
      subtitle: "기준선과 웜업",
      diagram: { nodes: [N("can", "카나리", "5%·500건", 0, 0), N("ctl", "대조군", "9,500건", 1, 0), N("warm", "웜업", "캐시를 데움", 0, 1, "accent"), N("base", "기준선", "같이 새로 띄움", 1, 1, "accent")], edges: [{ from: "can", to: "ctl", dir: "both" }, E("warm", "can")], highlight: ["warm", "base"] },
      takeaway: "**웜업** 없이 견주면 **카나리**가 억울하게 느려 보인다",
      narration: "트래픽 전에 웜업을 하고, 같은 시점에 띄운 이전 버전 묶음을 기준선으로 삼아 카나리를 견준다.",
      mentions: ["웜업", "기준선", "카나리"],
    },
    {
      label: "지키기",
      title: "기다리는 조건과 고정 방식",
      subtitle: "굽는 시간과 해시",
      diagram: { nodes: [N("can", "카나리", "5%·500건", 0, 0), N("ctl", "대조군", "9,500건", 1, 0), N("warm", "웜업", "캐시를 데움", 0, 1), N("base", "기준선", "같이 새로 띄움", 1, 1), N("bake", "굽는 시간", "최소 요청 수", 0, 2, "accent"), N("hash", "버전 고정", "해시 mod 100", 1, 2, "accent")], edges: [{ from: "can", to: "ctl", dir: "both" }, E("warm", "can")], highlight: ["bake", "hash"] },
      takeaway: "**굽는 시간**은 시간과 요청 수를 함께 본다",
      narration: "다음 단계 전에 기다리는 것이 굽는 시간이고, 사용자 해시로 버전을 고정하는 것이 버전 고정이다.",
      mentions: ["굽는 시간", "버전 고정"],
    },
    {
      label: "되돌림",
      title: "롤백도 변경이고 표는 순서로",
      subtitle: "롤백과 확장·축소",
      diagram: { nodes: [N("can", "카나리", "5%·500건", 0, 0), N("ctl", "대조군", "9,500건", 1, 0), N("warm", "웜업", "캐시를 데움", 0, 1), N("base", "기준선", "같이 새로 띄움", 1, 1), N("bake", "굽는 시간", "최소 요청 수", 0, 2), N("hash", "버전 고정", "해시 mod 100", 1, 2), N("back", "롤백", "이전 상태로", 0, 3, "accent"), N("exp", "확장·축소", "표 구조 3단계", 1, 3, "accent")], edges: [{ from: "can", to: "ctl", dir: "both" }, E("warm", "can")], highlight: ["back", "exp"] },
      takeaway: "**롤백**은 또 하나의 변경이고 표는 **확장·축소**다",
      narration: "이전 상태로 돌아가는 것이 롤백이고, 표 구조 3단계를 따로 배포하는 방법이 확장·축소다.",
      mentions: ["롤백", "이전 상태로", "확장·축소", "표 구조 3단계"],
    },
  ],
};

export const DCM_SOURCE_SHORT: ShortExplainerSpec = {
  id: "dcm-source",
  tag: "원문의 무게",
  question: "어디까지가 사실일까?",
  scenes: [
    {
      label: "경험치",
      title: "70%는 한 회사의 경험치다",
      subtitle: "Google SRE 책",
      diagram: { nodes: [N("sre", "Google 70%", "내부 경험치", 0, 0, "accent"), N("how", "측정 방법", "원문에 없음", 1, 0, "warn")], edges: [{ from: "sre", to: "how", dir: "none", dashed: true }], marks: [{ x: 144, y: 108, text: "장애와 변경", tone: "muted" }], highlight: ["sre"] },
      takeaway: "**Google 70%**는 **내부 경험치**다",
      narration: "Google 70%는 내부 경험치이고 측정 방법은 원문에 없다.",
      mentions: ["Google 70%", "내부 경험치", "측정 방법"],
    },
    {
      label: "설문",
      title: "41%와 2.6배는 설문이다",
      subtitle: "Uptime과 DORA",
      diagram: { nodes: [N("sre", "Google 70%", "내부 경험치", 0, 0), N("how", "측정 방법", "원문에 없음", 1, 0), N("up", "Uptime 41%", "운영자 설문", 0, 1, "accent"), N("dora", "DORA 2.6배", "설문 상관", 1, 1, "accent")], edges: [{ from: "sre", to: "how", dir: "none", dashed: true }], highlight: ["up", "dora"] },
      takeaway: "**Uptime 41%**와 **DORA 2.6배**는 인과의 증명이 아니다",
      narration: "Uptime 41%는 운영자 설문이고 DORA 2.6배는 설문 상관이다.",
      mentions: ["Uptime 41%", "DORA 2.6배", "운영자 설문", "설문 상관"],
    },
    {
      label: "실측",
      title: "사고 기록은 직접 잰 사실이다",
      subtitle: "Knight와 락 대기",
      diagram: { nodes: [N("sre", "Google 70%", "내부 경험치", 0, 0), N("how", "측정 방법", "원문에 없음", 1, 0), N("up", "Uptime 41%", "운영자 설문", 0, 1), N("dora", "DORA 2.6배", "설문 상관", 1, 1), N("knight", "Knight 사고", "롤백이 키움", 0, 2, "accent"), N("lock", "락 대기", "API 15초 정지", 1, 2, "accent")], edges: [{ from: "sre", to: "how", dir: "none", dashed: true }], highlight: ["knight", "lock"] },
      takeaway: "**Knight 사고**와 **락 대기**는 기록에 남은 사실이다",
      narration: "Knight 사고에서는 롤백이 장애를 키웠고, 락 대기는 API를 15초 멈춘 것으로 기록됐다.",
      mentions: ["Knight 사고", "락 대기"],
    },
    {
      label: "규칙",
      title: "운영 규칙은 사실 위에 세운다",
      subtitle: "쓰임새",
      diagram: { nodes: [N("sre", "Google 70%", "내부 경험치", 0, 0, "muted"), N("how", "측정 방법", "원문에 없음", 1, 0, "muted"), N("up", "Uptime 41%", "운영자 설문", 0, 1, "muted"), N("dora", "DORA 2.6배", "설문 상관", 1, 1, "muted"), N("knight", "Knight 사고", "롤백이 키움", 0, 2), N("lock", "락 대기", "API 15초 정지", 1, 2), N("rule", "운영 규칙", "사실 위에", 0, 3, "accent")], edges: [E("knight", "rule")], highlight: ["rule"] },
      takeaway: "**운영 규칙**은 **사실 위에** 세운다",
      narration: "경험치와 설문은 방향을 알려 주고, 운영 규칙은 직접 잰 사실 위에 세운다.",
      mentions: ["운영 규칙", "사실 위에"],
    },
  ],
};

export const DCM_OPS_SHORT: ShortExplainerSpec = {
  id: "dcm-ops",
  tag: "매일의 규칙",
  question: "코드 밖은 어떻게 막을까?",
  scenes: [
    {
      label: "같은 문",
      title: "설정도 코드처럼 검증을 지난다",
      subtitle: "설정과 데이터",
      diagram: { nodes: [N("conf", "설정·데이터", "자주 빠른 길", 0, 0, "warn"), N("gate", "건강 검증", "코드와 같은 문", 1, 0, "accent")], edges: [E("conf", "gate")], pulses: [ask("conf", "gate")], marks: [{ x: 144, y: 108, text: "2025년 12월 사후 조치", tone: "muted" }], highlight: ["gate"] },
      takeaway: "**설정·데이터**도 **건강 검증**을 지난다",
      narration: "자주 빠른 길로 새던 설정·데이터가 코드와 같은 문인 건강 검증을 지나게 한다.",
      mentions: ["설정·데이터", "건강 검증", "코드와 같은 문"],
    },
    {
      label: "되돌림",
      title: "기준은 세 겹으로 건다",
      subtitle: "자동 되돌리기",
      diagram: { nodes: [N("conf", "설정·데이터", "자주 빠른 길", 0, 0), N("gate", "건강 검증", "코드와 같은 문", 1, 0), N("auto", "자동 되돌림", "세 겹 기준", 1, 1, "accent")], edges: [E("conf", "gate"), E("gate", "auto")], pulses: [ask("gate", "auto")], highlight: ["auto"] },
      takeaway: "**자동 되돌림**은 상대·절대·데이터 조건을 함께 본다",
      narration: "자동 되돌림에는 세 겹 기준을 건다. 대조군 비교, SLO 같은 절대 기준, 최소 데이터 조건이다.",
      mentions: ["자동 되돌림", "세 겹 기준"],
    },
    {
      label: "표시",
      title: "바뀐 것을 그래프에 찍는다",
      subtitle: "배포 표시",
      diagram: { nodes: [N("conf", "설정·데이터", "자주 빠른 길", 0, 0), N("gate", "건강 검증", "코드와 같은 문", 1, 0), N("auto", "자동 되돌림", "세 겹 기준", 1, 1), N("mark", "배포 표시", "설정·권한도", 0, 1, "accent")], edges: [E("conf", "gate"), E("gate", "auto")], highlight: ["mark"] },
      takeaway: "**배포 표시**에는 **설정·권한도** 찍는다",
      narration: "방금 무엇이 바뀌었는지 보이도록 배포 표시에는 설정·권한도 남긴다.",
      mentions: ["배포 표시", "설정·권한도"],
    },
    {
      label: "승인",
      title: "승인은 조건을 확인하게 한다",
      subtitle: "승인과 동결",
      diagram: { nodes: [N("conf", "설정·데이터", "자주 빠른 길", 0, 0), N("gate", "건강 검증", "코드와 같은 문", 1, 0), N("auto", "자동 되돌림", "세 겹 기준", 1, 1), N("mark", "배포 표시", "설정·권한도", 0, 1), N("appr", "승인", "조건 확인", 0, 2, "accent"), N("freeze", "동결 해제", "작게·천천히", 1, 2, "warn")], edges: [E("conf", "gate"), E("gate", "auto")], highlight: ["appr", "freeze"] },
      takeaway: "**승인**은 **조건 확인**, **동결 해제**는 작게",
      narration: "승인은 서명이 아니라 조건 확인이 되게 하고, 동결 해제 직후에는 작게·천천히 내보낸다.",
      mentions: ["승인", "조건 확인", "동결 해제", "작게·천천히"],
    },
  ],
};

export const DCM_LIMITS_SHORT: ShortExplainerSpec = {
  id: "dcm-limit",
  tag: "경계",
  question: "언제 못 되돌릴까?",
  scenes: [
    {
      label: "원격",
      title: "안 켜지는 기기는 원격이 닿지 않는다",
      subtitle: "CrowdStrike",
      diagram: { nodes: [N("btn", "비율 0%", "되돌리기 버튼", 0, 0, "accent"), N("boot", "부팅 실패", "원격 불가", 1, 0, "warn")], edges: [{ from: "btn", to: "boot", dashed: true }], marks: [{ x: 144, y: 108, text: "약 30명이 손 복구", tone: "muted" }], highlight: ["boot"] },
      takeaway: "**부팅 실패**에는 **비율 0%**가 닿지 않는다",
      narration: "비율 0%라는 되돌리기 버튼은 부팅 실패 기기에는 닿지 않는다. 원격 불가 상태이기 때문이다.",
      mentions: ["비율 0%", "부팅 실패", "원격 불가", "되돌리기 버튼"],
    },
    {
      label: "경로",
      title: "되돌릴 경로가 아예 없기도 하다",
      subtitle: "정상 파일을 못 넣음",
      diagram: { nodes: [N("btn", "비율 0%", "되돌리기 버튼", 0, 0), N("boot", "부팅 실패", "원격 불가", 1, 0), N("queue", "배포 대기열", "넣을 방법 없음", 1, 1, "warn")], edges: [{ from: "btn", to: "boot", dashed: true }], highlight: ["queue"] },
      takeaway: "**배포 대기열**에 정상 파일을 **넣을 방법 없음**",
      narration: "Cloudflare는 2025년 11월, 정상 파일을 배포 대기열에 넣을 방법 없음이라는 벽에 부딪혔다.",
      mentions: ["배포 대기열", "넣을 방법 없음"],
    },
    {
      label: "복구",
      title: "복구도 천천히 나눠서 한다",
      subtitle: "한꺼번에 몰림",
      diagram: { nodes: [N("btn", "비율 0%", "되돌리기 버튼", 0, 0), N("boot", "부팅 실패", "원격 불가", 1, 0), N("queue", "배포 대기열", "넣을 방법 없음", 1, 1), N("slow", "단계 복구", "몰림 방지", 0, 1, "accent")], edges: [{ from: "btn", to: "boot", dashed: true }], highlight: ["slow"] },
      takeaway: "**단계 복구**는 **몰림 방지**의 방법이다",
      narration: "재시작이 한꺼번에 저장소로 몰리지 않게 나눠 켜는 단계 복구가 몰림 방지책이다.",
      mentions: ["단계 복구", "몰림 방지"],
    },
    {
      label: "숫자",
      title: "계산에 쓴 숫자는 가정이다",
      subtitle: "10,000건과 3%",
      diagram: { nodes: [N("btn", "비율 0%", "되돌리기 버튼", 0, 0), N("boot", "부팅 실패", "원격 불가", 1, 0), N("queue", "배포 대기열", "넣을 방법 없음", 1, 1), N("slow", "단계 복구", "몰림 방지", 0, 1), N("num", "가정한 값", "1만 건·3%", 0, 2, "warn"), N("src", "설문 숫자", "설문·경험치", 1, 2, "warn")], edges: [{ from: "btn", to: "boot", dashed: true }], highlight: ["num", "src"] },
      takeaway: "**가정한 값**과 **설문 숫자**는 법칙처럼 읽지 않는다",
      narration: "1만 건·3% 같은 가정한 값과, 41%·2.6배 같은 설문 숫자는 법칙처럼 읽지 않는다.",
      mentions: ["가정한 값", "설문 숫자", "1만 건·3%"],
    },
  ],
};

export const DCM_QUIZ_SHORT: ShortExplainerSpec = {
  id: "dcm-quiz",
  tag: "예측 문제",
  question: "조건을 바꾸면 무엇이?",
  scenes: [
    {
      label: "경보선",
      title: "경보선을 낮추면 무엇을 잃을까",
      subtitle: "첫 문제",
      diagram: { nodes: [N("line", "경보선", "3% → 1%", 0, 0, "accent"), N("res1", "무엇이 잡힘", "직접 따져 봄", 1, 0)], edges: [E("line", "res1")], marks: [{ x: 144, y: 108, text: "5% 카나리 20% 결함", tone: "muted" }], highlight: ["line"] },
      takeaway: "**경보선**을 낮출 때 **무엇이 잡힘**인지 따져 본다",
      narration: "경보선을 3% → 1%로 낮추면 '무엇이 잡힘'인지, 대신 무엇을 잃을지 먼저 생각한다.",
      mentions: ["경보선", "3% → 1%", "무엇이 잡힘"],
    },
    {
      label: "옛 칸",
      title: "옛 칸까지 지우면 누가 맞을까",
      subtitle: "둘째 문제",
      diagram: { nodes: [N("line", "경보선", "3% → 1%", 0, 0), N("res1", "무엇이 잡힘", "직접 따져 봄", 1, 0), N("col", "옛 칸 삭제", "같은 릴리스", 0, 1, "accent"), N("res2", "오류 사용자", "몇 %일까", 1, 1)], edges: [E("line", "res1"), E("col", "res2")], highlight: ["col"] },
      takeaway: "**옛 칸 삭제** 뒤 되돌리면 **오류 사용자**는 몇 %일까",
      narration: "같은 릴리스에서 옛 칸 삭제를 함께 했다면 10% 단계에서 자동 되돌리기가 돈 순간 오류 사용자는 몇 %일까.",
      mentions: ["옛 칸 삭제", "오류 사용자"],
    },
    {
      label: "해시",
      title: "요청마다 버전을 고르면",
      subtitle: "셋째 문제",
      diagram: { nodes: [N("line", "경보선", "3% → 1%", 0, 0), N("res1", "무엇이 잡힘", "직접 따져 봄", 1, 0), N("col", "옛 칸 삭제", "같은 릴리스", 0, 1), N("res2", "오류 사용자", "몇 %일까", 1, 1), N("per", "요청마다", "버전을 고름", 0, 2, "accent"), N("ux", "사용자 경험", "어떻게 달라질까", 1, 2)], edges: [E("line", "res1"), E("col", "res2"), E("per", "ux")], highlight: ["per"] },
      takeaway: "**요청마다** 고르면 **사용자 경험**은 어떨까",
      narration: "해시 대신 요청마다 버전을 고르면 판정은 같아도 사용자 경험은 어떻게 달라질까.",
      mentions: ["요청마다", "사용자 경험"],
    },
  ],
};
