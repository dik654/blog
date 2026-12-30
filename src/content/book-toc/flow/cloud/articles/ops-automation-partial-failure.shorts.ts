// 장면 1 overview, 장면 2 run-command, 장면 3 target-state, 장면 4 idempotent-rerun, 장면 5 rotation-order, 장면 6 concurrency,
// 장면 7 secret-leak, 장면 8 secure-random, 장면 9 schedule-lock, 장면 10 config-tool, 장면 11 diagnose, 장면 12 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/ops-automation-partial-failure. 장 흐름의 "일괄 작업" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 배포 대상(C0·R0)이고, 설정을 맞출 서버 100대와 37번째 장비의 사정이 절을 지나며 한 칸씩 붙는다.
 * 숫자(100대, 37번째, 36대, 3회, 10대씩, 5분·7분, 3·97)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_servers-into-operation_contract.md
 */
const ZOOM = { path: ["Cloud", "서버 올리기", "일괄 작업"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "배포 대상", role, C[0], R[0], tone);
const DEV = (role: string, tone: Tone = "base", label = "서버 100대") => N("dev", label, role, C[1], R[0], tone);
const CMD = (role: string, tone: Tone = "base", label = "명령 실행") => N("cmd", label, role, C[1], R[1], tone);
const REC = (role: string, tone: Tone = "store") => N("rec", "상태 기록", role, C[0], R[1], tone);
const READ = (role: string, tone: Tone = "base") => N("read", "장비 읽기", role, C[0], R[2], tone);
const POOL = (role: string, tone: Tone = "base") => N("pool", "작업자 풀", role, C[1], R[2], tone);
const SEC = (role: string, tone: Tone = "base") => N("sec", "비밀", role, C[0], R[3], tone);
const TIMER = (role: string, tone: Tone = "base") => N("timer", "예약 실행", role, C[1], R[3], tone);

const E_CMD: ShortEdge = { from: "cmd", to: "dev" };
const E_REC: ShortEdge = { from: "cmd", to: "rec" };
const E_READ: ShortEdge = { from: "rec", to: "read" };
const E_POOL: ShortEdge = { from: "pool", to: "cmd" };
const E_TIMER: ShortEdge = { from: "timer", to: "pool" };
const ALL: readonly ShortEdge[] = [E_CMD, E_REC, E_READ, E_POOL, E_TIMER];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const send = (from: string, to: string) => ({ from, to, kind: "payload" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-opsauto",
  tag: "일괄 작업",
  question: "다시 돌려도 안전할까?",
  scenes: [
    {
      label: "멈춤",
      title: "100대 중 37번째에서 스크립트가 멈췄다",
      subtitle: "1절 · 일부만 성공",
      diagram: { nodes: [REQ("일부만 완료"), DEV("37번째에서 멈춤", "warn")], marks: [{ x: 144, y: 120, text: "36대는 바뀜 · 37번째는 모름", tone: "muted", anchor: "middle" }, { x: 144, y: 190, text: "나머지 63대는 손대지 않음", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["req", "dev"] },
      takeaway: "**배포 대상**인 **서버 100대** 중 일부만 설정이 바뀌었다",
      narration: "배포 대상인 서버 100대에 설정을 적용하다가 ‘37번째에서 멈춤’이라는 보고를 받았다. 일부만 성공할 수 있으므로 어디까지 바뀌었는지 확인한다.",
      mentions: ["배포 대상", "서버 100대", "37번째에서 멈춤"],
    },
    {
      label: "명령",
      title: "값은 리스트로, 실패는 예외로, 시간에 끝을",
      subtitle: "2절 · 명령 하나",
      diagram: { nodes: [REQ("명령 실행"), DEV("한 대씩"), CMD("리스트·예외", "accent")], edges: [E_CMD], pulses: [ask("cmd", "dev")], zoom: ZOOM, highlight: ["cmd"] },
      takeaway: "**명령 실행** 하나에서 값·실패·시간을 정한다",
      narration: "명령 실행은 리스트·예외를 지킨다. 값은 인자 리스트로 넘기고 종료 코드와 시간 초과를 예외로 올린다.",
      mentions: ["명령 실행", "리스트·예외"],
    },
    {
      label: "기록",
      title: "장비마다 한 줄, 실패는 둘로 나눈다",
      subtitle: "3절 · 대상별 결과",
      diagram: { nodes: [REQ("결과와 오류 기록"), DEV("한 대씩"), CMD("실패 2종류"), REC("장비마다 한 줄", "accent")], edges: [E_CMD, E_REC], pulses: [send("cmd", "rec")], zoom: ZOOM, highlight: ["rec"] },
      takeaway: "**상태 기록**이 있으면 어디서 죽어도 앞의 결과가 남는다",
      narration: "상태 기록에 장비마다 한 줄을 남기고 실패 2종류를 가른다. 일시 오류는 3회까지 다시 하고 영구 오류는 사람에게 넘긴다.",
      mentions: ["상태 기록", "장비마다 한 줄", "실패 2종류"],
    },
    {
      label: "재실행",
      title: "37번은 바뀌었는데 기록이 없다",
      subtitle: "4절 · 멱등",
      diagram: { nodes: [REQ("재실행"), DEV("설정 = 새 값", "base", "장비 37"), CMD("다를 때만"), REC("36대까지만", "warn"), READ("기록 대신", "accent")], edges: [E_CMD, E_REC, E_READ], pulses: [ask("read", "rec")], zoom: ZOOM, highlight: ["read"] },
      takeaway: "**장비 읽기**로 어긋남을 풀면 다시 돌려도 같다",
      narration: "장비 37은 설정 = 새 값인데 상태 기록은 36대까지만이다. 재실행은 기록 대신 장비 읽기를 하고 다를 때만 바꾼다.",
      mentions: ["장비 37", "설정 = 새 값", "36대까지만", "장비 읽기", "다를 때만"],
    },
    {
      label: "교체",
      title: "읽을 수 없는 비밀은 의도를 먼저 적는다",
      subtitle: "5절 · 교체 순서",
      diagram: { nodes: [REQ("설정을 기다린다"), DEV("접속 시험", "base", "장비 37"), CMD("적용·승격"), REC("결과 한 줄"), READ("기록 대신"), SEC("대기 → 현재", "accent")], edges: [E_CMD, E_REC, E_READ], zoom: ZOOM, highlight: ["sec"] },
      takeaway: "새 **비밀**을 먼저 저장하고 접속해 본 뒤 올린다",
      narration: "비밀번호는 다시 읽을 수 없다. 비밀은 대기 → 현재 순서로, 먼저 저장하고 적용·승격 사이에 접속 시험을 둔다.",
      mentions: ["비밀", "대기 → 현재", "적용·승격", "접속 시험"],
    },
    {
      label: "동시",
      title: "먼저 3대, 그다음 10대씩",
      subtitle: "6절 · 동시 실행 수",
      diagram: { nodes: [REQ("동시 실행 범위"), DEV("100대"), CMD("대상마다"), REC("실패를 센다"), READ("기록 대신"), SEC("대기 → 현재"), POOL("3대 → 10대", "accent")], edges: [E_CMD, E_REC, E_READ, E_POOL], pulses: [send("pool", "cmd")], zoom: ZOOM, highlight: ["pool"] },
      takeaway: "**작업자 풀**은 버티는 수만큼만 돌리고 선을 넘으면 멈춘다",
      narration: "작업자 풀은 3대 → 10대 순서다. 한 대 30초(가정)면 100대가 약 5분이고, 실패를 센다. 5대를 넘으면 멈춘다(가정).",
      mentions: ["작업자 풀", "3대 → 10대", "100대", "실패를 센다"],
    },
    {
      label: "누출",
      title: "비밀은 네 갈래로 샌다",
      subtitle: "7절 · 비밀 전달",
      diagram: { nodes: [REQ("설정을 기다린다"), DEV("100대"), CMD("표준 입력"), REC("값은 안 적음"), READ("기록 대신"), SEC("네 갈래 누출", "warn"), POOL("3대 → 10대")], edges: [E_CMD, E_REC, E_READ, E_POOL], marks: [{ x: 222, y: 247, text: "인자·로그·셸·코드", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["sec", "cmd"] },
      takeaway: "**비밀**은 인자 대신 **표준 입력**이나 파일로 넘긴다",
      narration: "비밀은 네 갈래 누출로 샌다. 인자·로그·셸·코드를 피해 표준 입력으로 넘기고 기록에는 값은 안 적음이 원칙이다.",
      mentions: ["비밀", "네 갈래 누출", "표준 입력", "인자·로그·셸·코드", "값은 안 적음"],
    },
    {
      label: "난수",
      title: "새 비밀은 secrets로 만든다",
      subtitle: "8절 · 보안용 난수",
      diagram: { nodes: [REQ("설정을 기다린다"), DEV("100대"), CMD("표준 입력"), REC("값은 안 적음"), READ("기록 대신"), SEC("secrets 43자", "accent"), POOL("3대 → 10대")], edges: [E_CMD, E_REC, E_READ, E_POOL], zoom: ZOOM, highlight: ["sec"] },
      takeaway: "**비밀**은 예측되는 random이 아니라 **secrets**로 만든다",
      narration: "새 비밀은 secrets 43자로 만든다. secrets.token_urlsafe(32)는 운영체제 난수원에서 256비트를 받는다.",
      mentions: ["비밀", "secrets 43자", "secrets"],
    },
    {
      label: "예약",
      title: "5분 주기에 7분 실행이면 겹친다",
      subtitle: "9절 · 잠금과 타이머",
      diagram: { nodes: [REQ("예약 실행"), DEV("100대"), CMD("표준 입력"), REC("값은 안 적음"), READ("기록 대신"), SEC("secrets 43자"), POOL("3대 → 10대"), TIMER("겹치면 잠금", "accent")], edges: ALL, pulses: [ask("timer", "pool")], zoom: ZOOM, highlight: ["timer"] },
      takeaway: "**예약 실행**은 flock이나 timer로 겹침을 막는다",
      narration: "예약 실행은 겹치면 잠금으로 막는다. 5분마다 도는 작업이 7분 걸리면(가정) 2분 겹치므로 flock -n이나 systemd timer를 쓴다.",
      mentions: ["예약 실행", "겹치면 잠금"],
    },
    {
      label: "선언",
      title: "같은 순서를 도구는 선언으로 적는다",
      subtitle: "10절 · 구성 관리 도구",
      diagram: { nodes: [REQ("현재 값 비교"), DEV("바뀜 3 · 그대로", "base", "서버 100대"), CMD("원하는 상태", "accent", "구성 도구"), REC("대상별 보고"), READ("읽고 비교"), SEC("no_log"), POOL("serial 3·10"), TIMER("정기 점검")], edges: ALL, pulses: [ask("cmd", "dev")], zoom: ZOOM, highlight: ["cmd"] },
      takeaway: "**구성 도구**에는 **원하는 상태**를 적는다",
      narration: "구성 도구는 원하는 상태를 받아 읽고 비교한다. 다시 돌렸는데 바뀜 3 · 그대로 97이면(가정) 어긋난 곳이 있다는 신호다.",
      mentions: ["구성 도구", "원하는 상태", "읽고 비교", "바뀜 3 · 그대로"],
    },
    {
      label: "진단",
      title: "한 대인가, 여러 대인가, 매번인가",
      subtitle: "11절 · 고장 좁히기",
      diagram: { nodes: [REQ("실패 원인 확인"), DEV("실패의 모양", "warn", "서버 100대"), CMD("원하는 상태", "base", "구성 도구"), REC("이유를 읽음", "accent"), READ("읽기만 먼저"), SEC("no_log"), POOL("절반으로"), TIMER("LAST 확인")], edges: ALL, pulses: [ask("rec", "read")], zoom: ZOOM, highlight: ["rec", "dev"] },
      takeaway: "**상태 기록**의 이유와 실패의 모양이 원인을 좁힌다",
      narration: "상태 기록에서 이유를 읽음으로 시작해 실패의 모양을 본다. 읽기만 먼저 하고, 고칠 때는 한 대에서 해 본 뒤 넓힌다.",
      mentions: ["상태 기록", "이유를 읽음", "실패의 모양", "읽기만 먼저"],
    },
    {
      label: "한계",
      title: "멱등이어도 틀린 설정은 들어간다",
      subtitle: "12절 · 못 막는 것",
      diagram: { nodes: [REQ("서비스 확인", "warn"), DEV("요청 처리 가능", "warn", "서버 100대"), CMD("원하는 상태", "base", "구성 도구"), REC("이유를 읽음"), READ("읽기만 먼저"), SEC("no_log"), POOL("못 끊음"), TIMER("한 대 안 잠금")], edges: ALL, zoom: ZOOM, highlight: ["req", "dev"] },
      takeaway: "설정을 바꾼 뒤에는 **배포 대상**마다 **서비스 확인**이 필요하다",
      narration: "멱등성은 설정 배포를 반복해도 결과가 같다는 뜻이다. 서비스 확인 단계에서는 배포 대상인 서버 100대의 요청 처리 가능 여부를 따로 점검한다.",
      mentions: ["배포 대상", "서비스 확인", "서버 100대", "요청 처리 가능"],
    },
  ],
};
