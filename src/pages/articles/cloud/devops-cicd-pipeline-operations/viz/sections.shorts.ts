import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림. 본문 대응: 각 export 이름의 절. 숫자는 그 절 글에 있는 값이다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });

/* overview */
const O_ACT = N("act", "남의 액션", "빌드 중 호출", C[0], R[0]);
const O_BAD = N("act", "남의 액션", "악성 코드로", C[0], R[0], "warn");
const O_SEC = (tone: Tone = "accent") => N("sec", "비밀값", "메모리에 있음", C[1], R[1], tone);
const O_LOG = (role: string, tone: Tone) => N("log", "빌드 기록", role, C[1], R[2], tone);
const O_MASK = N("mask", "마스킹", "같은 글자만", C[0], R[2], "warn");

export const CICD_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "cicd-symptom",
  tag: "증상",
  question: "비밀값이 왜 찍혔을까?",
  scenes: [
    {
      label: "평소",
      title: "빌드는 남의 액션을 불러 쓴다",
      subtitle: "2만 3천 개가 넘는 저장소",
      diagram: { nodes: [O_ACT, O_SEC("base")], edges: [], highlight: ["act"] },
      takeaway: "**남의 액션**은 비밀값이 있는 기계에서 돈다",
      narration: "저장소는 빌드 중에 남의 액션을 불러 쓴다. 그 액션은 비밀값이 있는 빌드 기계 안에서 함께 돈다.",
      mentions: ["남의 액션", "비밀값"],
    },
    {
      label: "바뀜",
      title: "그 액션이 악성 코드로 바뀌었다",
      subtitle: "저장소는 그대로",
      diagram: { nodes: [O_BAD, O_SEC()], edges: [go("act", "sec")], highlight: ["act"] },
      takeaway: "바꾼 것은 **남의 액션**뿐이다",
      narration: "남의 액션이 악성 코드로 바뀌자 다음 빌드부터 메모리를 긁어 비밀값을 찾았다. 저장소 주인은 아무것도 바꾸지 않았다.",
      mentions: ["남의 액션", "비밀값"],
    },
    {
      label: "출력",
      title: "두 번 인코딩하면 가려지지 않는다",
      subtitle: "마스킹 우회",
      diagram: { nodes: [O_BAD, O_SEC(), O_LOG("그대로 찍힘", "warn"), O_MASK], edges: [go("act", "sec"), go("sec", "log"), go("mask", "log", { dashed: true })], highlight: ["log", "mask"] },
      takeaway: "**마스킹**을 지나 **빌드 기록**에 남았다",
      narration: "악성 코드는 비밀값을 두 번 인코딩해 빌드 기록에 찍었다. 마스킹은 원래 문자열과 정확히 같은 것만 알아봐서 가리지 못했다.",
      mentions: ["빌드 기록", "마스킹"],
    },
  ],
};

/* black-box */
const B_CODE = N("code", "코드 받기", "1·커밋", C[0], R[0]);
const B_DEP = N("dep", "의존성", "2·받기·복원", C[1], R[1]);
const B_BUILD = N("build", "빌드", "3·변환", C[1], R[2]);
const B_TEST = N("test", "테스트", "4·나눠 실행", C[0], R[2]);
const B_PKG = N("pkg", "꾸러미", "5·올리기", C[0], R[3], "accent");
const B_KEY = N("key", "배포 열쇠", "6·클라우드", C[1], R[3], "accent");

export const CICD_SIX_SHORT: ShortExplainerSpec = {
  id: "cicd-six",
  tag: "여섯 칸",
  question: "커밋은 어떻게 꾸러미가 될까?",
  scenes: [
    {
      label: "받기",
      title: "깨끗한 기계가 코드와 의존성을 받는다",
      subtitle: "1·2번째 칸",
      diagram: { nodes: [B_CODE, B_DEP], edges: [go("code", "dep")], highlight: ["code", "dep"] },
      takeaway: "**코드 받기** 다음은 남이 만든 **의존성**이다",
      narration: "빌려 쓴 기계가 코드 받기를 하고, 남이 만든 라이브러리인 의존성을 새로 받거나 지난번 것을 되살린다.",
      mentions: ["코드 받기", "의존성"],
    },
    {
      label: "만들기",
      title: "빌드하고 테스트를 나눠 돌린다",
      subtitle: "3·4번째 칸",
      diagram: { nodes: [B_CODE, B_DEP, B_BUILD, B_TEST], edges: [go("code", "dep"), go("dep", "build"), go("build", "test")], highlight: ["build", "test"] },
      takeaway: "**빌드** 결과를 **테스트**가 여러 기계에서 확인한다",
      narration: "빌드한 뒤 테스트를 여러 기계에 나눠 돌린다. 앞 칸이 오염되면 뒤 칸은 그 결과를 믿고 이어 간다.",
      mentions: ["빌드", "테스트"],
    },
    {
      label: "내보내기",
      title: "꾸러미를 올리고 배포 열쇠를 받는다",
      subtitle: "5·6번째 칸",
      diagram: { nodes: [B_CODE, B_DEP, B_BUILD, B_TEST, B_PKG, B_KEY], edges: [go("code", "dep"), go("dep", "build"), go("build", "test"), go("test", "pkg"), go("pkg", "key")], highlight: ["pkg", "key"] },
      takeaway: "**꾸러미** 뒤에 **배포 열쇠**가 붙어 있다",
      narration: "꾸러미를 만들어 저장소에 올리고, 클라우드에 배포할 배포 열쇠를 받는다. 여섯 칸 모두에 내가 쓰지 않은 것이 끼어 있다.",
      mentions: ["꾸러미", "배포 열쇠"],
    },
  ],
};

/* why-two */
const W_NEW = (role: string, tone: Tone = "base") => N("new", "새 기계", role, C[0], R[0], tone);
const W_CACHE = (role: string, tone: Tone = "base") => N("cache", "캐시", role, C[1], R[0], tone);
const W_OLD = N("old", "받은 것", "매번 사라짐", C[0], R[1], "muted");
const W_KEY = N("key", "키", "lock 해시", C[1], R[1], "accent");
const W_S1 = (role: string, tone: Tone = "base") => N("s1", "샤드 1", role, C[0], R[2], tone);
const W_S2 = (role: string, tone: Tone = "base") => N("s2", "샤드 2", role, C[1], R[2], tone);

export const CICD_WHY_SHORT: ShortExplainerSpec = {
  id: "cicd-why",
  tag: "시간",
  question: "시간은 어디서 되찾을까?",
  scenes: [
    {
      label: "새 기계",
      title: "새 기계는 깨끗하지만 빈손이다",
      subtitle: "호스티드 러너",
      diagram: { nodes: [W_NEW("깨끗·빈손", "accent"), W_OLD], edges: [go("new", "old")], highlight: ["new", "old"] },
      takeaway: "**새 기계**는 지난번 라이브러리를 잃는다",
      narration: "작업마다 새 기계가 뜨면 이전 작업의 파일이 결과를 바꾸지 않는다. 대신 받은 라이브러리와 빌드 중간물도 사라진다.",
      mentions: ["새 기계"],
    },
    {
      label: "캐시 키",
      title: "키가 바뀌어야 캐시가 새로 생긴다",
      subtitle: "불변 캐시",
      diagram: { nodes: [W_NEW("깨끗·빈손"), W_OLD, W_CACHE("불변", "store"), W_KEY], edges: [go("cache", "new"), go("key", "cache")], highlight: ["cache", "key"] },
      takeaway: "**캐시**의 **키**에 lock 파일 해시를 넣는다",
      narration: "같은 키로는 캐시를 다시 저장하지 않는다. 키에 lock 파일 해시를 넣으면 의존성이 바뀔 때만 새 캐시가 생긴다.",
      mentions: ["캐시", "키"],
    },
    {
      label: "개수",
      title: "개수로 나누면 14분이 걸린다",
      subtitle: "파일 8·3·3·2·2·2분(가정)",
      diagram: { nodes: [W_NEW("깨끗·빈손", "muted"), W_CACHE("불변", "muted"), W_S1("14분", "warn"), W_S2("6분")], edges: [], highlight: ["s1", "s2"] },
      takeaway: "**샤드 1**이 늦으면 **샤드 2**는 기다린다",
      narration: "앞의 세 파일이 샤드 1에 가면 14분, 나머지 셋인 샤드 2는 6분이다. 완료 시각은 늦은 쪽이 정한다.",
      mentions: ["샤드 1", "샤드 2"],
    },
    {
      label: "시간",
      title: "긴 것부터 넣으면 10분씩이다",
      subtitle: "하한 10분",
      diagram: { nodes: [W_NEW("깨끗·빈손", "muted"), W_CACHE("불변", "muted"), W_S1("10분", "accent"), W_S2("10분", "accent")], edges: [go("s1", "s2", { dir: "both" })], highlight: ["s1", "s2"] },
      takeaway: "**샤드 1**과 **샤드 2**가 함께 끝난다",
      narration: "긴 파일부터 지금 가장 덜 찬 샤드에 넣으면 샤드 1과 샤드 2가 각각 10분이다. 이 사례에서는 하한과 같다.",
      mentions: ["샤드 1", "샤드 2"],
    },
  ],
};

/* names */
const M_RUN = N("run", "러너", "작업을 돌림", C[0], R[0]);
const M_ARC = N("arc", "1회용", "받고 버림", C[0], R[1]);
const M_KEY = N("ck", "캐시 key", "정확·접두사", C[1], R[0]);
const M_LPT = N("lpt", "LPT", "긴 것부터", C[1], R[1]);
const M_SHA = N("sha", "SHA 고정", "커밋 해시", C[0], R[2], "accent");
const M_OIDC = N("oidc", "OIDC", "단기 자격", C[1], R[2], "accent");
const M_MASK = N("mask", "마스킹", "같은 글자만", C[0], R[3], "warn");
const M_TOK = N("tok", "저장소 토큰", "디스크에 남음", C[1], R[3], "warn");

export const CICD_NAMES_SHORT: ShortExplainerSpec = {
  id: "cicd-names",
  tag: "이름",
  question: "장치 이름은 무엇일까?",
  scenes: [
    {
      label: "기계",
      title: "작업을 돌리는 기계는 러너다",
      subtitle: "호스티드·셀프호스티드",
      diagram: { nodes: [M_RUN, M_ARC], highlight: ["run", "arc"] },
      takeaway: "**러너**를 **1회용**으로 띄우면 흔적이 남지 않는다",
      narration: "CI 작업을 실제로 돌리는 기계가 러너다. 작업 하나만 받고 버리는 1회용 러너는 에페메럴 러너라 부른다.",
      mentions: ["러너", "1회용"],
    },
    {
      label: "시간",
      title: "시간을 줄이는 이름은 key와 LPT다",
      subtitle: "캐시와 샤딩",
      diagram: { nodes: [M_RUN, M_ARC, M_KEY, M_LPT], highlight: ["ck", "lpt"] },
      takeaway: "**캐시 key**로 되살리고 **LPT**로 나눈다",
      narration: "캐시 key는 정확히 맞는 캐시를 찾는 이름이고, LPT는 긴 것부터 가장 덜 찬 기계에 넣는 배정 규칙이다.",
      mentions: ["캐시 key", "LPT"],
    },
    {
      label: "고정",
      title: "남의 것과 열쇠는 SHA와 OIDC로",
      subtitle: "움직이지 않게, 짧게",
      diagram: { nodes: [M_RUN, M_ARC, M_KEY, M_LPT, M_SHA, M_OIDC], highlight: ["sha", "oidc"] },
      takeaway: "**SHA 고정**은 내용을, **OIDC**는 수명을 묶는다",
      narration: "SHA 고정은 태그 대신 40자 커밋 해시로 부르는 방식이고, OIDC는 저장된 키 없이 그 작업에서만 쓰는 자격 증명을 받는 방식이다.",
      mentions: ["SHA 고정", "OIDC"],
    },
    {
      label: "새는 곳",
      title: "마스킹과 저장소 토큰은 빈틈이 있다",
      subtitle: "기본값을 확인",
      diagram: { nodes: [M_RUN, M_ARC, M_KEY, M_LPT, M_SHA, M_OIDC, M_MASK, M_TOK], highlight: ["mask", "tok"] },
      takeaway: "**마스킹**과 **저장소 토큰**은 기본값만 믿지 않는다",
      narration: "마스킹은 원래 문자열과 정확히 같아야 가린다. 저장소 토큰인 GITHUB_TOKEN은 persist-credentials 기본값 때문에 디스크에 남는다.",
      mentions: ["마스킹", "저장소 토큰"],
    },
  ],
};

/* source */
const S_FLAKY = N("flaky", "흔들림", "1.5% 실행", C[0], R[0]);
const S_SHARD = N("shard", "샤딩 측정", "863→392초", C[0], R[1]);
const S_MASK = N("mask", "마스킹", "비보장", C[1], R[0]);
const S_OIDC = N("oidc", "sub 형식", "ID 포함", C[1], R[1]);
const S_MEAS = N("meas", "측정", "다시 잰다", C[0], R[2], "accent");
const S_SPEC = N("spec", "명세", "기본값을 바꿈", C[1], R[2], "accent");

export const CICD_SOURCE_SHORT: ShortExplainerSpec = {
  id: "cicd-source",
  tag: "원문",
  question: "어떤 숫자를 믿을까?",
  scenes: [
    {
      label: "측정",
      title: "흔들림과 샤딩은 회사의 측정이다",
      subtitle: "구글·Pinterest",
      diagram: { nodes: [S_FLAKY, S_SHARD], highlight: ["flaky", "shard"] },
      takeaway: "**흔들림**과 **샤딩 측정**은 비교 조건을 함께 읽는다",
      narration: "흔들림 비율은 구글의 2016년 글에서, 샤딩 측정 863→392초는 Pinterest의 같은 시점 비교에서 왔다.",
      mentions: ["흔들림", "샤딩 측정"],
    },
    {
      label: "명세",
      title: "마스킹과 sub는 도구 문서가 정한다",
      subtitle: "GitHub 문서",
      diagram: { nodes: [S_FLAKY, S_SHARD, S_MASK, S_OIDC], highlight: ["mask", "oidc"] },
      takeaway: "**마스킹**은 보장이 아니고 **sub 형식**은 바뀌었다",
      narration: "GitHub 문서는 자동 마스킹을 보장하지 않는다고 적고, 2026년 7월 15일 이후 만든 저장소의 sub 형식에는 숫자 ID가 들어간다.",
      mentions: ["마스킹", "sub 형식"],
    },
    {
      label: "경계",
      title: "측정은 다시 재고 명세는 바꾼다",
      subtitle: "쓰임의 차이",
      diagram: { nodes: [S_FLAKY, S_SHARD, S_MASK, S_OIDC, S_MEAS, S_SPEC], edges: [go("meas", "spec", { dashed: true, dir: "none" })], highlight: ["meas", "spec"] },
      takeaway: "**측정**은 내 저장소에서, **명세**는 설정에서 확인한다",
      narration: "측정은 자기 저장소에서 다시 재야 하고, 도구의 명세는 기본값을 확인해 설정으로 바꿀 수 있다.",
      mentions: ["측정", "명세"],
    },
  ],
};

/* operations */
const P_TOK = N("tok", "토큰", "읽기만", C[0], R[0], "accent");
const P_SHA = N("sha", "액션", "해시로", C[0], R[1], "accent");
const P_OIDC = N("oidc", "클라우드", "OIDC 역할", C[1], R[0], "accent");
const P_LOG = N("log", "실행 기록", "시간·송신", C[1], R[1]);
const P_Q = N("q", "격리", "주인에게", C[0], R[2]);
const P_CHECK = N("check", "점검표", "분기마다", C[1], R[2]);

export const CICD_OPS_SHORT: ShortExplainerSpec = {
  id: "cicd-ops",
  tag: "운영",
  question: "매일 무엇을 지킬까?",
  scenes: [
    {
      label: "설정",
      title: "기본값을 설정 파일에서 뒤집는다",
      subtitle: "토큰·액션·키",
      diagram: { nodes: [P_TOK, P_SHA], highlight: ["tok", "sha"] },
      takeaway: "**토큰**은 읽기만, **액션**은 해시로 부른다",
      narration: "토큰 권한은 읽기만 주고, 액션은 커밋 해시로 부르되 버전은 주석에 남긴다.",
      mentions: ["토큰", "액션"],
    },
    {
      label: "열쇠",
      title: "장기 키를 빼고 기록을 본다",
      subtitle: "OIDC와 실행 기록",
      diagram: { nodes: [P_TOK, P_SHA, P_OIDC, P_LOG], highlight: ["oidc", "log"] },
      takeaway: "**실행 기록**은 성공해도 시간과 송신을 본다",
      narration: "클라우드에는 OIDC 역할을 쓴다. 실행 기록이 성공이어도 캐시 복원 시간, 늦은 샤드, 예상 밖 송신을 확인한다.",
      mentions: ["클라우드", "실행 기록"],
    },
    {
      label: "사람",
      title: "흔들리는 테스트는 주인에게 간다",
      subtitle: "격리와 점검표",
      diagram: { nodes: [P_TOK, P_SHA, P_OIDC, P_LOG, P_Q, P_CHECK], highlight: ["q", "check"] },
      takeaway: "**격리**하고 **점검표**로 분기마다 돌아본다",
      narration: "흔들리는 테스트는 격리해 담당 팀 티켓으로 넘기고, 남은 장기 키와 태그 참조는 점검표로 분기마다 확인한다.",
      mentions: ["격리", "점검표"],
    },
  ],
};

/* limits */
const L_BR = N("br", "브랜치 이름", "셸 명령 삽입", C[0], R[0], "warn");
const L_SIG = N("sig", "출처 증명", "정상으로 붙음", C[1], R[1]);
const L_PKG = N("pkg", "악성 배포", "8.3.41·42", C[1], R[2], "warn");
const L_XZ = N("xz", "xz 백도어", "테스트 통과", C[0], R[3], "warn");
const L_LAG = N("lag", "SSH 지연", "0.3→0.8초", C[1], R[3], "accent");

export const CICD_LIMITS_SHORT: ShortExplainerSpec = {
  id: "cicd-limits",
  tag: "한계",
  question: "고정해도 뚫리는 곳은?",
  scenes: [
    {
      label: "주입",
      title: "브랜치 이름에 셸 명령이 들어갔다",
      subtitle: "Ultralytics, 2024년 12월",
      diagram: { nodes: [L_BR, L_SIG], edges: [go("br", "sig", { dashed: true })], highlight: ["br"] },
      takeaway: "**브랜치 이름**도 빌드 입력이다",
      narration: "Ultralytics는 브랜치 이름에 넣은 셸 명령으로 뚫렸다. 그 빌드에도 출처 증명은 정상으로 붙었다.",
      mentions: ["브랜치 이름", "출처 증명"],
    },
    {
      label: "서명",
      title: "서명된 채 악성 버전이 올라갔다",
      subtitle: "서명의 범위",
      diagram: { nodes: [L_BR, L_SIG, L_PKG], edges: [go("br", "sig", { dashed: true }), go("sig", "pkg")], highlight: ["pkg"] },
      takeaway: "**출처 증명**은 오염 여부를 말하지 않는다",
      narration: "채굴 코드가 든 악성 배포가 출처 증명을 달고 PyPI에 올라갔다. 서명은 이 CI가 만들었다는 것만 보증한다.",
      mentions: ["악성 배포", "출처 증명"],
    },
    {
      label: "우회",
      title: "테스트가 못 잡은 것을 지연이 알렸다",
      subtitle: "xz-utils, 2024년",
      diagram: { nodes: [L_BR, L_SIG, L_PKG, L_XZ, L_LAG], edges: [go("br", "sig", { dashed: true }), go("sig", "pkg"), go("xz", "lag")], highlight: ["xz", "lag"] },
      takeaway: "**xz 백도어**는 **SSH 지연**으로 드러났다",
      narration: "xz 백도어는 테스트로 잡히지 않게 만들어졌고, SSH 지연이 약 0.3초에서 약 0.8초로 늘어난 것이 단서였다.",
      mentions: ["xz 백도어", "SSH 지연"],
    },
  ],
};

/* prediction-questions */
const Q_BASE = N("base", "지금 값", "63.2%·10분", C[0], R[1], "muted");
const Q_T = N("t", "테스트 두 배", "2,000개", C[1], R[0], "accent");
const Q_F = N("f", "새 파일", "기록 없음", C[1], R[1], "accent");
const Q_PIN = N("p", "고정과 OIDC", "그날이라면", C[1], R[2], "accent");

export const CICD_REVIEW_SHORT: ShortExplainerSpec = {
  id: "cicd-review",
  tag: "예측",
  question: "바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "개수",
      title: "테스트가 두 배면 빨간불은?",
      subtitle: "첫째 문제",
      diagram: { nodes: [Q_BASE, Q_T], edges: [go("base", "t")], highlight: ["t"] },
      takeaway: "**테스트 두 배**의 빨간불과 재시도를 함께 따진다",
      narration: "지금 값은 빨간불 63.2%다. 테스트 두 배인 2,000개면 확률과 실패한 것만 재시도하는 정책의 신호는 어떻게 될까?",
      mentions: ["지금 값", "테스트 두 배"],
    },
    {
      label: "샤드",
      title: "기록 없는 새 파일은 어디로?",
      subtitle: "둘째 문제",
      diagram: { nodes: [Q_BASE, Q_T, Q_F], edges: [go("base", "t"), go("base", "f")], highlight: ["f"] },
      takeaway: "**새 파일** 하나에 두 배정 방식이 다르게 반응한다",
      narration: "기록 없는 새 파일이 더해지면, 개수로 나누는 방식과 최악값을 가정하는 시간 기반 방식 중 어느 쪽이 덜 늘릴까?",
      mentions: ["새 파일"],
    },
    {
      label: "열쇠",
      title: "고정과 OIDC였다면 무엇이 남을까?",
      subtitle: "셋째 문제",
      diagram: { nodes: [Q_BASE, Q_T, Q_F, Q_PIN], edges: [go("base", "t"), go("base", "f"), go("base", "p")], highlight: ["p"] },
      takeaway: "**고정과 OIDC**로 달라지는 것과 그대로인 것을 나눈다",
      narration: "6절의 PR이 액션을 해시로 고정하고 클라우드 키를 OIDC로 바꿨다면 고정과 OIDC가 막는 것과 남는 것은 무엇일까?",
      mentions: ["고정과 OIDC"],
    },
  ],
};
