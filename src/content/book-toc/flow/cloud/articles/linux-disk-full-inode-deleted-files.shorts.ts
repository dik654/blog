// 장면 1 overview, 2 black-box, 3 small-case, 4 deleted-open, 5 names, 6 free-rule, 7 unlink-trace,
// 장면 8 reserved, 9 inode-exhaustion, 10 diagnose, 11 read-only-latency, 12 boundary, 13 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-disk-full-inode-deleted-files. 장 흐름(cl-incidents)의 "디스크 계정" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 장 층과 같은 "요청 하나"(C0·R0)이고 role만 바뀐다. 구체물은 30GiB로 자란 app.log 하나다.
 * 숫자(30GiB, 100GiB, 95GiB, 65GiB, 5%, 43%, 100%, 6,553,600개, 2,000 w/s, 15ms)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_linux-incidents_contract.md
 */
const ZOOM = { path: ["Cloud", "장애 좁히기", "디스크 계정"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const LOG = (role: string, tone: Tone = "base") => N("log", "app.log", role, C[1], R[0], tone);
const BLK = (role: string, tone: Tone = "base") => N("blk", "블록 장부", role, C[0], R[1], tone);
const INO = (role: string, tone: Tone = "base") => N("ino", "inode 장부", role, C[1], R[1], tone);
const RSV = (role: string, tone: Tone = "base") => N("rsv", "예약 블록", role, C[0], R[2], tone);
const HELD = (role: string, tone: Tone = "base") => N("held", "열린 삭제 파일", role, C[1], R[2], tone);
const L = (label: string, role: string, tone: Tone = "base") => N("low", label, role, C[0], R[3], tone);
const M = (label: string, role: string, tone: Tone = "base") => N("side", label, role, C[1], R[3], tone);

const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-cl-diskfull",
  tag: "디스크 계정",
  question: "무엇이 바닥난 걸까?",
  scenes: [
    {
      label: "증상",
      title: "30GiB 로그를 지워도 df는 100%다",
      subtitle: "1절 · 증상",
      diagram: {
        nodes: [REQ("쓰기가 실패", "warn"), LOG("rm으로 지움"), N("disk", "디스크", "df 100%", C[0], R[2], "warn"), N("why", "원인", "아직 모름", C[1], R[2])],
        edges: [go("req", "log", { dashed: true })],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**의 쓰기가 \"No space left\"로 실패한다",
      narration: "요청 하나를 처리하던 애플리케이션이 쓰기에 실패한다. 30GiB짜리 app.log를 rm으로 지웠는데도 df는 100% 그대로다.",
      mentions: ["요청 하나", "app.log", "rm"],
    },
    {
      label: "두 자원",
      title: "새 파일은 블록과 inode를 함께 쓴다",
      subtitle: "2절 · 두 자원",
      diagram: {
        nodes: [REQ("ENOSPC", "warn"), LOG("내용과 카드"), BLK("내용을 담음", "accent"), INO("기록 카드", "accent")],
        edges: [go("req", "blk"), go("log", "ino")],
        pulses: [ask("req", "blk")],
        zoom: ZOOM,
        highlight: ["blk", "ino"],
      },
      takeaway: "**블록 장부**나 **inode 장부** 하나만 바닥나도 ENOSPC다",
      narration: "파일 내용은 블록 장부가, 파일 하나의 기록 카드는 inode 장부가 센다. 둘 중 하나만 바닥나도 오류 이름은 ENOSPC로 같다.",
      mentions: ["블록 장부", "inode 장부", "ENOSPC"],
    },
    {
      label: "숫자",
      title: "100GiB에서 두 장부가 따로 정해진다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("새 파일 쓰기"), LOG("30GiB"), BLK("2,621만 칸"), INO("655만 개"), RSV("5% · 5GiB", "accent")],
        edges: [go("blk", "rsv")],
        zoom: ZOOM,
        highlight: ["blk", "ino", "rsv"],
      },
      takeaway: "평균 파일이 16KiB보다 작으면 **inode 장부**가 먼저 끝난다",
      narration: "(가정) 100GiB를 포맷하면 블록 장부는 2,621만 칸, inode 장부는 655만 개가 되고 5%는 예약 블록이다.",
      mentions: ["블록 장부", "inode 장부", "예약 블록"],
    },
    {
      label: "지운 뒤",
      title: "rm 뒤에도 df Used는 95GiB다",
      subtitle: "4절 · 사례 A",
      diagram: {
        nodes: [REQ("ENOSPC"), LOG("이름 사라짐"), BLK("df 95 · du 65"), INO("655만 개"), RSV("5GiB"), HELD("30GiB 쥠", "warn")],
        edges: [go("held", "blk")],
        zoom: ZOOM,
        highlight: ["held"],
      },
      takeaway: "df와 du의 차이 30GiB가 **열린 삭제 파일**의 단서다",
      narration: "rm app.log 뒤 du는 65GiB로 줄지만 df는 95GiB다. 이름 없이 블록을 쥔 열린 삭제 파일이 30GiB를 붙잡고 있다.",
      mentions: ["app.log", "열린 삭제 파일", "30GiB"],
    },
    {
      label: "이름",
      title: "파일 이름은 inode를 가리키는 링크다",
      subtitle: "5절 · 이름과 inode",
      diagram: {
        nodes: [REQ("ENOSPC", "muted"), LOG("이름 → 1311", "accent"), BLK("30GiB 보유"), INO("inode 1311"), RSV("5GiB", "muted"), HELD("fd 7이 참조")],
        edges: [go("log", "ino"), go("ino", "blk"), go("held", "ino")],
        zoom: ZOOM,
        highlight: ["log", "ino"],
      },
      takeaway: "이름을 지워도 **inode 1311**과 블록은 따로 남는다",
      narration: "app.log라는 이름은 inode 1311을 가리키는 링크일 뿐이다. 블록은 inode가 쥐고, 이름과 fd 7은 그 inode를 각각 참조한다.",
      mentions: ["app.log", "inode 1311", "fd 7"],
    },
    {
      label: "풀림 조건",
      title: "링크 수와 참조 수가 모두 0이어야 한다",
      subtitle: "6절 · 두 카운터",
      diagram: {
        nodes: [REQ("ENOSPC", "muted"), LOG("링크 수 0"), BLK("30GiB 그대로"), INO("참조 수 1", "warn"), RSV("5GiB", "muted"), HELD("fd 7이 참조")],
        edges: [go("held", "ino"), go("ino", "blk")],
        zoom: ZOOM,
        highlight: ["log", "ino"],
      },
      takeaway: "rm은 **링크 수**만 0으로 만들고 **참조 수**는 남긴다",
      narration: "블록은 링크 수와 참조 수가 둘 다 0일 때만 풀린다. fd 7이 남아 참조 수가 1이므로 블록은 그대로다.",
      mentions: ["링크 수", "참조 수", "fd 7"],
    },
    {
      label: "코드",
      title: "마지막 iput이 블록을 돌려준다",
      subtitle: "7절 · Linux 6.12",
      diagram: {
        nodes: [REQ("다시 써짐", "store"), LOG("링크 수 0"), BLK("30GiB 반환", "store"), INO("참조 수 0"), RSV("5GiB", "muted"), HELD("fd 7 닫힘", "accent"), L("evict", "블록 회수", "accent")],
        edges: [go("held", "ino"), go("held", "low")],
        pulses: [ask("held", "ino")],
        zoom: ZOOM,
        highlight: ["held", "low"],
      },
      takeaway: "**fd 7**이 닫히면 iput이 0을 만들어 **evict**가 실행된다",
      narration: "rm의 iput은 참조를 하나 남겨 아무것도 돌려주지 않는다. fd 7이 닫힐 때의 iput이 참조 수를 0으로 만들어 evict가 30GiB를 돌려준다.",
      mentions: ["fd 7", "evict", "30GiB"],
    },
    {
      label: "예약",
      title: "예약 5%는 일반 사용자에게만 막힌다",
      subtitle: "8절 · 예약 블록",
      diagram: {
        nodes: [REQ("일반 사용자", "warn"), LOG("30GiB"), BLK("Used 95GiB"), INO("655만 개", "muted"), RSV("root만 씀", "accent"), HELD("30GiB 쥠", "muted")],
        edges: [go("rsv", "blk"), go("req", "blk", { dashed: true })],
        zoom: ZOOM,
        highlight: ["rsv"],
      },
      takeaway: "**예약 블록** 때문에 Avail 0이어도 root는 5GiB를 더 쓴다",
      narration: "df의 Used 95GiB에 Avail 0은 남은 5GiB가 예약 블록이라는 뜻이다. 일반 사용자는 ENOSPC를 받고 root 데몬은 계속 쓴다.",
      mentions: ["예약 블록", "일반 사용자", "root"],
    },
    {
      label: "inode 고갈",
      title: "블록 43%에서도 새 파일이 안 생긴다",
      subtitle: "9절 · 사례 B",
      diagram: {
        nodes: [REQ("새 파일 실패", "warn"), N("log", "세션 파일", "6,500,000개", C[1], R[0]), BLK("Use% 43%"), INO("IUse 100%", "warn"), RSV("5GiB", "muted"), N("held", "기존 사용분", "53,600개", C[1], R[2])],
        edges: [go("req", "ino", { dashed: true }), go("log", "ino"), go("held", "ino")],
        zoom: ZOOM,
        highlight: ["ino"],
      },
      takeaway: "**inode 장부**가 100%면 **블록 장부**가 43%여도 실패한다",
      narration: "4KiB 이하 세션 파일 650만 개가 기존 사용분 53,600개와 함께 inode 장부를 다 채웠다. 블록 장부의 Use%는 43%여도 새 파일을 만들 수 없다.",
      mentions: ["inode 장부", "블록 장부", "43%"],
    },
    {
      label: "진단",
      title: "df -h, df -i, du, lsof +L1 순서",
      subtitle: "10절 · 계정 가르기",
      diagram: {
        nodes: [REQ("ENOSPC"), LOG("30GiB"), BLK("① df -h"), INO("② df -i"), RSV("③ 합 < Size"), HELD("⑤ lsof +L1", "accent"), L("④ du", "차이 30GiB")],
        edges: [go("blk", "ino"), go("ino", "rsv"), go("rsv", "low"), go("low", "held")],
        pulses: [ask("blk", "ino"), { ...ask("ino", "rsv"), delay: 0.4 }, { ...ask("rsv", "low"), delay: 0.8 }, { ...ask("low", "held"), delay: 1.2 }],
        zoom: ZOOM,
        highlight: ["held", "low"],
      },
      takeaway: "**df -h**부터 **lsof +L1**까지 계정을 하나씩 지운다",
      narration: "df -h와 df -i로 블록과 inode를 보고 예약 몫을 확인한다. du와의 차이 30GiB가 남으면 lsof +L1로 붙잡은 프로세스를 찾는다.",
      mentions: ["df -h", "df -i", "du", "lsof +L1", "30GiB"],
    },
    {
      label: "멈춤",
      title: "공간이 남아도 쓰기가 멈출 수 있다",
      subtitle: "11절 · 네 계정 밖",
      diagram: {
        nodes: [REQ("공간은 남음"), LOG("쓰기 시도", "muted"), BLK("여유", "muted"), INO("여유", "muted"), L("읽기 전용", "ext4 오류", "warn"), M("I/O 대기", "D 상태", "warn")],
        zoom: ZOOM,
        highlight: ["low", "side"],
      },
      takeaway: "**읽기 전용** 전환과 **I/O 대기**는 df로는 안 보인다",
      narration: "블록과 inode가 남아도 파일시스템 오류로 읽기 전용이 되거나, 느린 디스크의 I/O 대기로 쓰기가 멈춰 있을 수 있다.",
      mentions: ["읽기 전용", "I/O 대기"],
    },
    {
      label: "한계",
      title: "이 진단은 ext4 한 mount까지다",
      subtitle: "12절 · 범위",
      diagram: {
        nodes: [REQ("같은 ENOSPC"), LOG("로그 회전", "muted"), BLK("ext4 한 mount"), INO("포맷 때 고정"), L("quota", "주체만 막힘", "warn"), M("재발 방지", "회전 설정")],
        zoom: ZOOM,
        highlight: ["low", "side"],
      },
      takeaway: "**quota**와 다른 파일시스템은 따로 확인한다",
      narration: "quota가 걸리면 전체에 여유가 있어도 그 주체만 막힌다. 급한 불을 끈 뒤에는 로그 회전 방식을 고쳐야 재발 방지가 된다.",
      mentions: ["quota", "로그 회전", "재발 방지"],
    },
    {
      label: "점검",
      title: "이름을 하나 더 만들어 두었다면?",
      subtitle: "13절 · 예상 문제",
      diagram: {
        nodes: [REQ("다음 사고", "muted"), LOG("이름 둘"), BLK("무엇이 남나"), INO("링크 수 ?", "accent"), RSV("tune2fs -m 1"), HELD("-i 4096")],
        edges: [go("log", "ino"), go("ino", "blk")],
        zoom: ZOOM,
        highlight: ["ino"],
      },
      takeaway: "**링크 수**, 예약 비율, inode 비율을 바꿔 결과를 예상한다",
      narration: "rm 전에 ln을 해 두었을 때의 링크 수, tune2fs -m 1로 바꾼 예약, -i 4096으로 포맷한 inode 비율을 각각 따져 본다.",
      mentions: ["링크 수", "tune2fs -m 1", "-i 4096"],
    },
  ],
};
