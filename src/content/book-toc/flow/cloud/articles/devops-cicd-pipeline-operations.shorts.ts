// 장면 1 overview, 2 black-box, 3 small-case, 4 why-two, 5 names, 6 trace, 7 source, 8 operations,
// 장면 9 limits (prediction-questions 절은 장면 없이 절 머리 그림만 둔다)
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/devops-cicd-pipeline-operations. 장 흐름(cl-devops-change)의 "파이프라인" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 장 층과 같은 "변경 하나"(C0·R0)이고 role만 바뀐다. 커밋 하나를 받아 배포할 수 있는 꾸러미를 넘긴다.
 * 숫자(1,000개, 63.2%, 10분, 863초, 392초)와 이름은 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_devops-change_contract.md
 */
const ZOOM = { path: ["배포의 길", "바꾸고 배포", "파이프라인"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "변경 하나", role, C[0], R[0], tone);
const MACH = (role: string, tone: Tone = "base") => N("mach", "빌린 기계", role, C[1], R[0], tone);
const LOG = (role: string, tone: Tone = "base") => N("log", "빌드 기록", role, C[0], R[1], tone);
const EXT = (role: string, tone: Tone = "base") => N("ext", "남의 액션", role, C[1], R[1], tone);
const CACHE = (role: string, tone: Tone = "base") => N("cache", "캐시·샤드", role, C[0], R[2], tone);
const TEST = (role: string, tone: Tone = "base") => N("test", "테스트", role, C[1], R[2], tone);
const KEY = (role: string, tone: Tone = "base") => N("key", "배포 열쇠", role, C[0], R[3], tone);
const OUT = (role: string, tone: Tone = "base") => N("out", "꾸러미", role, C[1], R[3], tone);

const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const CORE = [go("req", "mach"), go("mach", "ext"), go("ext", "log")];
const MID = [...CORE, go("ext", "test"), go("test", "out")];
const ALL = [...MID, go("test", "cache"), go("cache", "key")];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-cl-cicd",
  tag: "파이프라인",
  question: "안 바꿨는데 왜 달라질까?",
  scenes: [
    {
      label: "증상",
      title: "아무것도 안 바꿨는데 비밀값이 찍혔다",
      subtitle: "1절 · 2025년 3월",
      diagram: {
        nodes: [REQ("커밋 하나"), EXT("악성으로 바뀜", "warn"), LOG("비밀값 찍힘", "warn")],
        edges: [go("req", "ext", { dashed: true }), go("ext", "log")],
        zoom: ZOOM,
        highlight: ["ext", "log"],
      },
      takeaway: "**변경 하나**가 부른 **남의 액션**이 비밀값을 **빌드 기록**에 찍었다",
      narration: "커밋이라는 변경 하나를 따라간다. 2025년 3월에는 저장소 주인이 아무것도 바꾸지 않았는데, 빌드 중에 부르던 남의 액션이 악성 코드가 되어 비밀값을 빌드 기록에 찍었다.",
      mentions: ["변경 하나", "남의 액션", "빌드 기록"],
    },
    {
      label: "여섯 칸",
      title: "빌린 기계에서 여섯 칸을 지난다",
      subtitle: "2절 · 길",
      diagram: {
        nodes: [REQ("커밋 하나"), MACH("새로 켜짐", "accent"), EXT("받아서 실행"), LOG("결과를 남김"), OUT("저장소에", "accent")],
        edges: [go("req", "mach"), go("mach", "ext"), go("ext", "log"), go("ext", "out", { dashed: true })],
        pulses: [ask("req", "mach")],
        zoom: ZOOM,
        highlight: ["mach", "out"],
      },
      takeaway: "**빌린 기계**가 여섯 칸을 지나 **꾸러미**를 만든다",
      narration: "받기, 의존성, 빌드, 검사, 올리기, 열쇠 받기의 여섯 칸이다. 빌린 기계와 남의 액션처럼 칸마다 내가 쓰지 않은 것이 끼어 있고, 끝에 꾸러미가 나온다.",
      mentions: ["빌린 기계", "남의 액션", "꾸러미"],
    },
    {
      label: "흔들림",
      title: "0.1%가 1,000개면 63.2%다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("빨간불 63.2%", "warn"), MACH("새로 켜짐"), EXT("받아서 실행"), LOG("결과를 남김"), TEST("1,000개", "accent"), OUT("저장소에")],
        edges: MID,
        zoom: ZOOM,
        highlight: ["test"],
      },
      takeaway: "**테스트**가 조금씩 흔들리면 PR은 셋 중 둘이 빨갛다",
      narration: "테스트 1,000개가 저마다 0.1%씩 흔들린다고 가정하면 변경 하나가 빨간불을 볼 확률은 63.2%다. 다시 돌리기는 빨간불을 줄이는 대신 진짜 버그도 덮는다.",
      mentions: ["테스트", "변경 하나"],
    },
    {
      label: "시간",
      title: "새 기계의 손실은 캐시와 샤드로 메운다",
      subtitle: "4절 · 그 모양인 이유",
      diagram: {
        nodes: [REQ("빨간불 63.2%", "muted"), MACH("매번 빈손", "warn"), EXT("받아서 실행"), LOG("결과를 남김"), TEST("두 샤드 10분"), CACHE("키와 시간", "accent"), OUT("저장소에")],
        edges: [...MID, go("test", "cache")],
        pulses: [ask("test", "cache")],
        zoom: ZOOM,
        highlight: ["cache"],
      },
      takeaway: "**캐시·샤드**는 키가 바뀌고 시간이 맞아야 이득이다",
      narration: "빌린 기계는 매번 빈손이라 캐시로 되살리고 테스트는 샤드로 나눈다. 캐시는 키가 바뀌어야 갱신되고, 샤드는 개수가 아니라 걸리는 시간으로 나눈다.",
      mentions: ["빌린 기계", "캐시·샤드"],
    },
    {
      label: "이름",
      title: "고정, 마스킹, OIDC로 이름을 맞춘다",
      subtitle: "5절 · 표준 이름",
      diagram: {
        nodes: [REQ("커밋 하나", "muted"), MACH("러너"), EXT("SHA 고정", "accent"), LOG("마스킹"), TEST("flaky·LPT"), CACHE("key"), KEY("OIDC", "accent"), OUT("저장소에")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["ext", "key"],
      },
      takeaway: "**남의 액션**은 SHA로, **배포 열쇠**는 OIDC로 부른다",
      narration: "빌린 기계는 러너, 남의 액션을 묶는 방법은 SHA 고정, 배포 열쇠를 작업마다 새로 받는 방법은 OIDC다. 같은 이름으로 변경 하나를 끝까지 따라간다.",
      mentions: ["빌린 기계", "남의 액션", "배포 열쇠", "OIDC", "변경 하나"],
    },
    {
      label: "추적",
      title: "@v45로 부른 PR이 그날 돌았다면",
      subtitle: "6절 · 2025년 3월 15일(가정)",
      diagram: {
        nodes: [REQ("@v45 PR"), MACH("토큰 남김", "warn"), EXT("태그가 옮겨짐", "warn"), LOG("base64 두 번", "warn"), TEST("하나가 흔들림"), CACHE("28초 복원"), KEY("장기 키면 남음", "warn"), OUT("저장소에", "muted")],
        edges: ALL,
        pulses: [ask("ext", "log")],
        zoom: ZOOM,
        highlight: ["ext", "log", "key"],
      },
      takeaway: "**남의 액션**의 태그가 옮겨지면 **배포 열쇠**까지 위험하다",
      narration: "태그로 부른 남의 액션이 악성 커밋을 돌려 빌드 기록에 시크릿을 두 번 인코딩해 찍는다. 배포 열쇠가 장기 키였다면 교체하기 전까지 계속 유효하다.",
      mentions: ["남의 액션", "빌드 기록", "배포 열쇠"],
    },
    {
      label: "원문",
      title: "명세는 확인하고 측정은 다시 잰다",
      subtitle: "7절 · 문서와 원문",
      diagram: {
        nodes: [REQ("원문 대조"), MACH("러너", "muted"), EXT("lockfile"), LOG("마스킹 비보장"), TEST("1.5% 흔들림"), CACHE("863→392초", "accent"), KEY("sub에 ID"), OUT("저장소에", "muted")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["cache", "test"],
      },
      takeaway: "**캐시·샤드**의 샤딩 효과와 **테스트** 흔들림은 저마다 한 회사의 측정이다",
      narration: "흔들림 비율과 863→392초는 저마다 한 회사의 측정이라 자기 저장소에서 다시 재야 한다. 캐시 규칙과 마스킹 한계는 도구의 명세다.",
      mentions: ["캐시·샤드", "테스트"],
    },
    {
      label: "운영",
      title: "기본값을 뒤집고 시간과 송신을 본다",
      subtitle: "8절 · 매일 점검",
      diagram: {
        nodes: [REQ("설정 파일"), MACH("읽기 토큰", "accent"), EXT("해시로 고정", "accent"), LOG("송신 감시"), TEST("격리와 주인"), CACHE("칸마다 시간"), KEY("OIDC 역할", "accent"), OUT("저장소에", "muted")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["mach", "ext", "key"],
      },
      takeaway: "**남의 액션**은 고정하고 **배포 열쇠**는 짧게 살린다",
      narration: "빌린 기계의 저장소 토큰은 읽기만 주고, 남의 액션은 해시로 부르고, 배포 열쇠는 OIDC 역할로 바꾼다. 성공 여부보다 빌드 기록의 시간과 송신 목적지를 본다.",
      mentions: ["빌린 기계", "남의 액션", "배포 열쇠", "빌드 기록"],
    },
    {
      label: "한계",
      title: "서명된 꾸러미도 오염될 수 있다",
      subtitle: "9절 · 막지 못하는 것",
      diagram: {
        nodes: [REQ("브랜치 이름", "warn"), MACH("읽기 토큰", "muted"), EXT("안쪽 태그", "warn"), LOG("송신 감시"), TEST("못 잡기도"), CACHE("오염 의심", "warn"), KEY("조건 좁히기"), OUT("서명은 있음", "warn")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["out", "cache"],
      },
      takeaway: "서명은 **꾸러미**를 만든 곳만 보증한다",
      narration: "Ultralytics의 악성 꾸러미는 정상 출처 증명을 단 채 올라갔다. 빌드 캐시 오염은 정황 추론이고, 남의 액션 안쪽 태그는 내 고정이 덮지 못한다.",
      mentions: ["꾸러미", "남의 액션"],
    },
  ],
};
