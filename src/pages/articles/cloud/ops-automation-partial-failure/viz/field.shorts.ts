import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: diagnose(실패의 모양 여섯 가지) → limits(방법마다 막지 못하는 것).
 * 숫자: 대상별 요약 37 + 61 + 2 = 100, 먼저 3대, timer 정확도 창 1분. 모두 본문 값이다.
 */

type Tone = ShortNode["tone"];
const box = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

// ── j. 고장 좁히기: 위는 요약, 아래는 모양마다 볼 곳 ───────────────────────────
const sum = (label: string, role: string, tone: Tone = "store"): ShortNode => ({ id: "sum", label, role, x: 2, y: R[0], w: 284, tone });
const ALL_FAIL = (tone: Tone = "base") => box("all", "전부 실패", "함께 쓰는 것", C[0], R[1], tone);
const SAME_DEV = (tone: Tone = "base") => box("same", "같은 장비", "권한·버전·디스크", C[1], R[1], tone);
const MOVING = (tone: Tone = "base") => box("move", "다른 장비", "동시 실행 수", C[0], R[2], tone);
const CHANGED = (tone: Tone = "base") => box("changed", "매번 바뀜", "멱등 아닌 단계", C[1], R[2], tone);
const SILENT = (tone: Tone = "base") => box("silent", "조용히 안 돎", "LAST·서비스 상태", C[0], R[3], tone);
const DIFF = (tone: Tone = "base") => box("diff", "기록≠장비", "다시 돌려 읽기", C[1], R[3], tone);
const SUM = sum("대상별 요약", "37 + 61 + 2 = 100인가");

export const DIAGNOSE_SHORT: ShortExplainerSpec = {
  id: "diagnose-shape",
  tag: "j · 고장 좁히기",
  question: "실패가 어떤 모양인가?",
  scenes: [
    {
      label: "합계",
      title: "먼저 세 숫자를 더해 본다",
      subtitle: "모자라면 사라진 장비부터 찾는다",
      diagram: { nodes: [SUM], marks: [{ x: 144, y: 110, text: "변경 없음 37대", anchor: "middle" }, { x: 144, y: 160, text: "바꿈 61대", anchor: "middle" }, { x: 144, y: 210, text: "실패 2대", tone: "warn", anchor: "middle" }], highlight: ["sum"] },
      takeaway: "**대상별 요약**의 합이 100인지부터 본다",
      narration: "대상별 요약에서 37 + 61 + 2 = 100인가를 먼저 센다. 모자라면 기록 없이 사라진 장비가 있다는 뜻이다.",
      mentions: ["대상별 요약", "37 + 61 + 2 = 100인가"],
    },
    {
      label: "몇 대",
      title: "전부인가, 같은 몇 대인가",
      subtitle: "전부면 공용, 같은 장비면 그 장비",
      diagram: { nodes: [SUM, ALL_FAIL("accent"), SAME_DEV("accent")], highlight: ["all", "same"] },
      takeaway: "**전부 실패**면 함께 쓰는 것, **같은 장비**면 그 장비를 본다",
      narration: "시작하자마자 전부 실패하면 계정·비밀·관리망처럼 함께 쓰는 것을 본다. 돌릴 때마다 같은 장비면 그 장비의 권한·버전·디스크를 본다.",
      mentions: ["전부 실패", "같은 장비", "함께 쓰는 것", "권한·버전·디스크"],
    },
    {
      label: "매번",
      title: "돌릴 때마다 달라지는 것",
      subtitle: "실패가 옮겨 다니거나, 바뀜이 계속 나온다",
      diagram: { nodes: [SUM, ALL_FAIL(), SAME_DEV(), MOVING("accent"), CHANGED("accent")], highlight: ["move", "changed"] },
      takeaway: "**다른 장비**면 동시 실행 수, **매번 바뀜**이면 멱등 아닌 단계다",
      narration: "돌릴 때마다 다른 장비가 실패하면 동시 실행 수를 절반으로 줄여 본다. 다시 돌릴 때마다 바뀜이 나오면 멱등 아닌 단계를 찾는다.",
      mentions: ["다른 장비", "매번 바뀜", "동시 실행 수", "멱등 아닌 단계"],
    },
    {
      label: "어긋남",
      title: "조용하거나, 기록이 장비와 다르다",
      subtitle: "타이머를 보고, 기록은 손으로 고치지 않는다",
      diagram: { nodes: [SUM, ALL_FAIL(), SAME_DEV(), MOVING(), CHANGED(), SILENT("accent"), DIFF("accent")], highlight: ["silent", "diff"] },
      takeaway: "**조용히 안 돎**은 LAST·서비스 상태, **기록≠장비**는 다시 돌린다",
      narration: "예약 작업이 조용히 안 돎 증상이면 LAST·서비스 상태를 본다. 기록≠장비라면 기록을 고치지 말고 다시 돌려 읽기로 맞춘다.",
      mentions: ["조용히 안 돎", "LAST·서비스 상태", "기록≠장비", "다시 돌려 읽기"],
    },
    {
      label: "원칙",
      title: "읽고, 한 대에서, 그다음 넓힌다",
      subtitle: "여섯 장면에 공통인 순서",
      diagram: { nodes: [sum("읽기 → 한 대", "확인한 뒤 넓힌다", "accent"), ALL_FAIL(), SAME_DEV(), MOVING(), CHANGED(), SILENT(), DIFF()], highlight: ["sum"] },
      takeaway: "확인은 읽기만, 고치기는 **읽기 → 한 대** 뒤에 **확인한 뒤 넓힌다**",
      narration: "어느 모양이든 읽기 → 한 대 순서다. 읽기만 하는 명령으로 확인하고, 한 대에서 고쳐 본 다음 확인한 뒤 넓힌다.",
      mentions: ["읽기 → 한 대", "확인한 뒤 넓힌다"],
    },
  ],
};

// ── k. 방법마다 남는 빈틈 ──────────────────────────────────────────
const IDEM = (tone: Tone = "base") => box("idem", "멱등", "옳음은 아니다", C[0], R[0], tone);
const TIMEOUT = (tone: Tone = "base") => box("timeout", "timeout", "손자는 남는다", C[1], R[0], tone);
const LOCK = (tone: Tone = "base") => box("lock", "flock", "서버 한 대 안", C[0], R[1], tone);
const SCHED = (tone: Tone = "base") => box("sched", "cron·timer", "환경·정확도", C[1], R[1], tone);
const CHECK = (tone: Tone = "base") => box("check", "검사 모드", "성공 증명 아님", C[0], R[2], tone);
const POOL = (tone: Tone = "base") => box("pool", "작업자 풀", "돌던 건 못 끊음", C[1], R[2], tone);

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "method-limits",
  tag: "k · 남는 빈틈",
  question: "무엇을 못 막을까?",
  scenes: [
    {
      label: "멱등",
      title: "같은 결과가 옳은 결과는 아니다",
      subtitle: "틀린 설정도 몇 번이든 똑같이 들어간다",
      diagram: { nodes: [IDEM("warn")], marks: [{ x: 144, y: 130, text: "틀린 설정 × 100대", tone: "warn", anchor: "middle" }, { x: 144, y: 200, text: "먼저 3대 뒤 서비스 확인", anchor: "middle" }], highlight: ["idem"] },
      takeaway: "**멱등**은 옳음은 아니다: 3대 뒤에 서비스를 확인한다",
      narration: "멱등은 결과가 같다는 뜻이지 옳음은 아니다. 먼저 돌리는 3대 뒤에는 서비스가 살아 있는지 본다.",
      mentions: ["멱등", "옳음은 아니다"],
    },
    {
      label: "timeout",
      title: "시간 제한은 손자까지 못 죽인다",
      subtitle: "시간 초과는 실패가 아니라 모름이다",
      diagram: { nodes: [IDEM(), TIMEOUT("warn")], marks: [{ x: 144, y: 130, text: "직접 띄운 프로세스: 죽는다", anchor: "middle" }, { x: 144, y: 200, text: "그 자식: 남을 수 있다", tone: "warn", anchor: "middle" }], highlight: ["timeout"] },
      takeaway: "**timeout** 뒤에도 손자는 남는다: 다시 읽어 판단한다",
      narration: "timeout은 직접 띄운 프로세스만 죽여 손자는 남는다. 원격 작업도 이어질 수 있으니 다시 읽어 판단한다.",
      mentions: ["timeout", "손자는 남는다"],
    },
    {
      label: "잠금",
      title: "flock은 서버 한 대 안의 잠금이다",
      subtitle: "NFS 위에서는 서버 쪽 지원에 기댄다",
      diagram: { nodes: [IDEM(), TIMEOUT(), LOCK("warn")], highlight: ["lock"] },
      takeaway: "**flock**이 막는 범위는 서버 한 대 안이다",
      narration: "flock의 잠금은 그 서버의 커널이 관리해 서버 한 대 안에서만 믿는다. 여러 대 사이의 잠금은 다른 수단이 필요하다.",
      mentions: ["flock", "서버 한 대 안"],
    },
    {
      label: "예약",
      title: "cron과 timer는 세부가 다르다",
      subtitle: "cron의 좁은 환경, timer의 1분 정확도 창",
      diagram: { nodes: [IDEM(), TIMEOUT(), LOCK(), SCHED("warn")], highlight: ["sched"] },
      takeaway: "**cron·timer**는 환경·정확도를 따로 확인한다",
      narration: "cron·timer는 환경·정확도에서 걸린다. cron에서만 실패하면 PATH부터 보고, timer의 초 단위는 AccuracySec을 줄인다.",
      mentions: ["cron·timer", "환경·정확도"],
    },
    {
      label: "검사",
      title: "미리 보기는 범위를 가늠할 뿐이다",
      subtitle: "셸 단계는 기본으로 건너뛴다",
      diagram: { nodes: [IDEM(), TIMEOUT(), LOCK(), SCHED(), CHECK("warn")], highlight: ["check"] },
      takeaway: "**검사 모드**의 결과는 성공 증명 아님",
      narration: "검사 모드는 장비를 바꾸지 않아 앞 단계에 기대는 단계가 실제와 다르게 나온다. 그래서 성공 증명 아님으로 읽는다.",
      mentions: ["검사 모드", "성공 증명 아님"],
    },
    {
      label: "풀",
      title: "한도를 넘어도 돌던 작업은 남는다",
      subtitle: "동시 실행 수가 곧 잘못돼도 되는 수",
      diagram: { nodes: [IDEM(), TIMEOUT(), LOCK(), SCHED(), CHECK(), POOL("warn")], highlight: ["pool"] },
      takeaway: "**작업자 풀**은 돌던 건 못 끊음: 동시 실행 수를 그만큼만 잡는다",
      narration: "작업자 풀은 실패 한도를 넘어도 돌던 건 못 끊음이 한계다. 동시 실행 수는 한꺼번에 잘못돼도 되는 수로 잡는다.",
      mentions: ["작업자 풀", "돌던 건 못 끊음"],
    },
  ],
};
