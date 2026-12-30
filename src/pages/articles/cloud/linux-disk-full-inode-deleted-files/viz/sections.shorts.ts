import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 이름의 절 h2 바로 아래에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 글에 있는 값이다. #names·#unlink-trace·#reserved·#diagnose는 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
export const DISK_SYMPTOM_SHORT: ShortExplainerSpec = {
  id: "disk-symptom",
  tag: "1절 증상",
  question: "지웠는데 왜 꽉 찼지?",
  scenes: [
    {
      label: "실패",
      title: "새벽에 애플리케이션이 쓰기에 실패한다",
      subtitle: "No space left on device",
      diagram: { nodes: [N("app", "애플리케이션", "ENOSPC", 0, 0, "warn"), N("disk", "디스크", "가득 참", 1, 0, "warn"), N("msg", "오류 메시지", "No space left", 0, 2), N("why", "원인", "아직 모름", 1, 2)], edges: [go("app", "disk")], pulses: [ask("app", "disk")], highlight: ["app"] },
      takeaway: "**애플리케이션**이 **디스크**에 쓰지 못하고 멈춘다",
      narration: "애플리케이션이 No space left on device를 내며 멈춘다. 디스크가 가득 찼다는 오류다.",
      mentions: ["애플리케이션", "디스크"],
    },
    {
      label: "삭제",
      title: "30GiB 로그를 rm으로 지웠다",
      subtitle: "그래도 df는 100%",
      diagram: { nodes: [N("app", "애플리케이션", "여전히 실패", 0, 0, "warn"), N("disk", "디스크", "df 100%", 1, 0, "warn"), N("rm", "rm 30GiB", "로그 삭제", 0, 2, "accent"), N("why", "원인", "아직 모름", 1, 2)], edges: [go("app", "disk"), go("rm", "disk", { dashed: true })], highlight: ["rm"] },
      takeaway: "**rm 30GiB** 뒤에도 df는 100%를 보여 준다",
      narration: "당직자가 rm 30GiB로 로그를 지웠지만 디스크는 그대로 100%다.",
      mentions: ["rm 30GiB", "디스크"],
    },
    {
      label: "네 계정",
      title: "'찼다'는 말은 네 계정 중 하나다",
      subtitle: "먼저 어느 계정인지",
      diagram: {
        nodes: [N("app", "블록", "내용 칸", 0, 2), N("rm", "inode", "기록 카드", 1, 2), N("why", "예약 블록", "root 몫", 0, 3), N("d", "열린 삭제 파일", "이름만 없음", 1, 3, "accent"), N("disk", "디스크", "가득 참", 1, 0, "warn")],
        edges: [],
        highlight: ["d"],
      },
      takeaway: "**블록**, **inode**, **예약 블록**, **열린 삭제 파일**을 가른다",
      narration: "바닥날 수 있는 것은 블록, inode, root 몫의 예약 블록, 이름은 지워졌지만 프로세스가 아직 쥐고 있는 열린 삭제 파일이다. df -h, df -i, du, lsof +L1로 가른다.",
      mentions: ["블록", "inode", "예약 블록", "열린 삭제 파일"],
    },
  ],
};

/* #black-box */
export const DISK_TWO_RESOURCES_SHORT: ShortExplainerSpec = {
  id: "disk-resources",
  tag: "2절 두 자원",
  question: "쓰기는 무엇을 먹나?",
  scenes: [
    {
      label: "새 파일",
      title: "새 파일은 카드 한 장과 블록이 필요",
      subtitle: "덧붙이기는 블록만",
      diagram: { nodes: [N("w", "새 파일 쓰기", "요청", 0, 0, "accent"), N("blk", "블록", "내용을 담음", 0, 1), N("ino", "inode", "크기·권한·위치", 1, 1)], edges: [go("w", "blk"), go("w", "ino")], pulses: [ask("w", "blk")], highlight: ["w"] },
      takeaway: "**새 파일 쓰기**에는 **블록**과 **inode**가 함께 든다",
      narration: "새 파일 쓰기에는 내용을 담는 블록과 파일 하나를 적는 inode가 함께 필요하다.",
      mentions: ["새 파일 쓰기", "블록", "inode"],
    },
    {
      label: "ENOSPC",
      title: "어느 쪽이 모자라도 같은 오류",
      subtitle: "메시지로는 구분 안 됨",
      diagram: { nodes: [N("w", "새 파일 쓰기", "ENOSPC", 0, 0, "warn"), N("blk", "블록", "바닥?", 0, 1), N("ino", "inode", "바닥?", 1, 1), N("x", "예약 블록", "root 몫", 0, 2), N("y", "열린 삭제 파일", "이름 없음", 1, 2)], edges: [go("w", "blk"), go("w", "ino")], highlight: ["x", "y"] },
      takeaway: "**예약 블록**과 **열린 삭제 파일**까지 계정이 넷이다",
      narration: "오류 이름은 ENOSPC 하나라 모자란 쪽을 알 수 없다. 예약 블록과 열린 삭제 파일이 더해져 계정이 넷이 된다.",
      mentions: ["ENOSPC", "예약 블록", "열린 삭제 파일"],
    },
    {
      label: "두 장부",
      title: "df와 du는 서로 다른 기준으로 공간을 센다",
      subtitle: "이름 없는 파일은 df에만",
      diagram: { nodes: [N("w", "df", "statfs 빈칸", 0, 0, "accent"), N("x", "du", "이름 따라 합산", 1, 0, "accent"), N("blk", "파일시스템", "전체 빈칸", 0, 1), N("ino", "디렉터리", "이름 있는 것", 1, 1), N("y", "열린 삭제 파일", "df에만 보임", 0, 2, "warn")], edges: [go("w", "blk"), go("x", "ino"), go("y", "blk")], highlight: ["y"] },
      takeaway: "**열린 삭제 파일**은 **df**에는 있고 **du**에는 없다",
      narration: "df는 커널에 파일시스템 전체의 빈칸을 묻고 du는 디렉터리를 따라 이름 있는 파일만 더한다. 열린 삭제 파일은 df에만 잡힌다.",
      mentions: ["df", "du", "열린 삭제 파일"],
    },
  ],
};

/* #small-case */
export const DISK_FORMAT_SHORT: ShortExplainerSpec = {
  id: "disk-format",
  tag: "3절 작은 사례",
  question: "몇 칸과 몇 개일까?",
  scenes: [
    {
      label: "포맷",
      title: "100GiB를 4KiB 블록으로 나눈다",
      subtitle: "가정한 ext4 포맷",
      diagram: { nodes: [N("d", "100GiB", "ext4 포맷", 0, 0, "accent"), N("blk", "블록 26,214,400", "4KiB 칸", 0, 1, "store")], edges: [go("d", "blk")], pulses: [ask("d", "blk")], highlight: ["blk"] },
      takeaway: "**100GiB**는 **블록 26,214,400**칸이 된다",
      narration: "(가정) 100GiB를 블록 4KiB로 포맷하면 블록 26,214,400칸이 생긴다.",
      mentions: ["100GiB", "블록 26,214,400"],
    },
    {
      label: "예약",
      title: "5%는 root 몫으로 떼어 둔다",
      subtitle: "1,310,720칸 = 5GiB",
      diagram: { nodes: [N("d", "100GiB", "ext4 포맷", 0, 0), N("blk", "블록 26,214,400", "4KiB 칸", 0, 1), N("r", "예약 5GiB", "root·resuid", 0, 2, "accent")], edges: [go("d", "blk"), go("blk", "r")], highlight: ["r"] },
      takeaway: "**예약 5GiB**는 root용이라 일반 사용자는 못 쓴다",
      narration: "블록의 5%인 1,310,720칸이 예약 5GiB다. tune2fs -m으로 나중에 바꿀 수 있다.",
      mentions: ["예약 5GiB"],
    },
    {
      label: "inode",
      title: "16,384바이트마다 inode 하나",
      subtitle: "6,553,600개, 나중에 못 바꿈",
      diagram: { nodes: [N("d", "100GiB", "ext4 포맷", 0, 0), N("blk", "블록 26,214,400", "4KiB 칸", 0, 1), N("r", "예약 5GiB", "root·resuid", 0, 2), N("i", "inode 655만", "6,553,600개", 1, 1, "store")], edges: [go("d", "blk"), go("d", "i"), go("blk", "r")], highlight: ["i"] },
      takeaway: "**inode 655만** 개는 포맷할 때 정해진다",
      narration: "공간 16,384 byte마다 하나씩이라 inode 655만 개, 곧 6,553,600개가 만들어진다. inode 비율은 나중에 바꿀 수 없다.",
      mentions: ["inode 655만"],
    },
    {
      label: "손익분기",
      title: "평균 파일 크기 16KiB를 기준으로 먼저 부족해지는 자원이 달라진다",
      subtitle: "작으면 inode 먼저",
      diagram: { nodes: [N("d", "100GiB", "ext4 포맷", 0, 0), N("blk", "블록 26,214,400", "4KiB 칸", 0, 1), N("r", "예약 5GiB", "root·resuid", 0, 2), N("i", "inode 655만", "6,553,600개", 1, 1), N("be", "평균 16KiB", "손익분기", 1, 2, "accent")], edges: [go("blk", "be"), go("i", "be")], highlight: ["be"] },
      takeaway: "**평균 16KiB**보다 작은 파일이 많으면 inode가 먼저 끝난다",
      narration: "공간을 inode 수로 나누면 평균 16KiB다. 작은 세션 파일을 수백만 개 만드는 서버가 9절의 사례다.",
      mentions: ["평균 16KiB"],
    },
  ],
};

/* #deleted-open */
export const DISK_DELETED_SHORT: ShortExplainerSpec = {
  id: "disk-deleted",
  tag: "4절 지운 로그",
  question: "30GiB는 어디 갔나?",
  scenes: [
    {
      label: "rm 전",
      title: "이름 있는 65GiB와 app.log 30GiB",
      subtitle: "빈 5GiB는 전부 예약",
      diagram: { nodes: [N("o", "다른 파일", "65GiB", 0, 0), N("log", "app.log", "30GiB", 1, 0, "accent"), N("j", "java", "fd 7로 씀", 1, 1), N("df", "df Used", "95GiB", 0, 2, "warn")], edges: [go("j", "log"), go("o", "df")], highlight: ["j"] },
      takeaway: "**df Used**는 95GiB이고 일반 사용자 몫은 0이다",
      narration: "다른 파일 65GiB와 java가 쓰는 app.log 30GiB를 합쳐 df Used는 95GiB다. 남은 5GiB는 예약이다.",
      mentions: ["app.log", "java", "df Used"],
    },
    {
      label: "rm 후",
      title: "du는 65GiB, df는 여전히 95GiB",
      subtitle: "이름만 사라졌다",
      diagram: { nodes: [N("o", "다른 파일", "65GiB", 0, 0), N("log", "app.log", "이름 없음", 1, 0, "warn"), N("j", "java", "fd 7 열림", 1, 1, "accent"), N("df", "df Used", "95GiB", 0, 2, "warn"), N("du", "du", "65GiB", 0, 1)], edges: [go("j", "log"), go("o", "du")], highlight: ["du", "j"] },
      takeaway: "**df Used**와 **du**의 차이 30GiB가 단서다",
      narration: "rm app.log 뒤 du는 65GiB로 줄지만 java가 fd 7을 쥐고 있어 df Used는 95GiB다.",
      mentions: ["app.log", "du", "java", "df Used"],
    },
    {
      label: "닫기",
      title: "fd를 닫아야 공간이 돌아온다",
      subtitle: "차이 = 이름 없는 블록",
      diagram: { nodes: [N("o", "다른 파일", "65GiB", 0, 0), N("log", "app.log", "블록 반환", 1, 0, "store"), N("j", "java", "fd 7 닫음", 1, 1, "accent"), N("df", "df Used", "65GiB", 0, 2, "store"), N("du", "du", "65GiB", 0, 1)], edges: [go("o", "du")], highlight: ["df", "j"] },
      takeaway: "**java**가 fd를 닫아야 **df Used**가 65GiB로 내려간다",
      narration: "rm은 이름을 지웠을 뿐이다. java가 fd를 닫으면 30GiB가 빈칸이 되어 df Used가 65GiB가 된다.",
      mentions: ["java", "df Used"],
    },
  ],
};

/* #free-rule */
export const DISK_FREE_RULE_SHORT: ShortExplainerSpec = {
  id: "disk-freerule",
  tag: "6절 두 카운터",
  question: "블록은 언제 풀리나?",
  scenes: [
    {
      label: "두 카운터",
      title: "inode 1311에는 카운터가 둘 있다",
      subtitle: "디스크와 메모리",
      diagram: { nodes: [N("ino", "inode 1311", "블록 30GiB", 0, 1, "store"), N("l", "링크 수 1", "디스크에 저장", 0, 0), N("r", "참조 수 1", "메모리에만", 1, 0)], edges: [go("l", "ino"), go("r", "ino")], highlight: ["l", "r"] },
      takeaway: "**링크 수 1**은 이름, **참조 수 1**은 지금 쥔 쪽을 센다",
      narration: "inode 1311의 링크 수 1은 이름이 몇 개인지, 참조 수 1은 열린 파일과 커널 경로가 몇 개인지 센다.",
      mentions: ["inode 1311", "링크 수 1", "참조 수 1"],
    },
    {
      label: "rm",
      title: "rm은 링크 수만 0으로 만든다",
      subtitle: "참조 수는 남는다",
      diagram: { nodes: [N("ino", "inode 1311", "블록 그대로", 0, 1, "store"), N("l", "링크 수 0", "이름 없음", 0, 0, "warn"), N("r", "참조 수 1", "fd 7 열림", 1, 0, "accent")], edges: [go("l", "ino", { dashed: true }), go("r", "ino")], highlight: ["l"] },
      takeaway: "**링크 수 0**이어도 **참조 수 1**이면 풀리지 않는다",
      narration: "rm 직후에는 링크 수 0, 참조 수 1이라 조건이 거짓이다. 이것이 열린 채 지워진 파일이다.",
      mentions: ["링크 수 0", "참조 수 1"],
    },
    {
      label: "close",
      title: "fd를 닫으면 둘 다 0이 된다",
      subtitle: "그때 블록이 돌아온다",
      diagram: { nodes: [N("ino", "inode 1311", "블록 반환", 0, 1, "store"), N("l", "링크 수 0", "이름 없음", 0, 0), N("r", "참조 수 0", "fd 7 닫힘", 1, 0, "accent"), N("free", "빈칸", "30GiB 회수", 0, 2, "store")], edges: [go("l", "ino"), go("r", "ino"), go("ino", "free")], pulses: [ask("ino", "free")], highlight: ["free"] },
      takeaway: "**링크 수 0**과 **참조 수 0**이 함께일 때만 **빈칸**이 된다",
      narration: "fd를 닫거나 프로세스를 다시 띄워 참조 수 0을 만들면 링크 수 0과 함께 참이 되어 블록이 빈칸이 된다.",
      mentions: ["링크 수 0", "참조 수 0", "빈칸"],
    },
  ],
};

/* #inode-exhaustion */
export const DISK_INODE_SHORT: ShortExplainerSpec = {
  id: "disk-inode",
  tag: "9절 inode 고갈",
  question: "블록이 남는데 왜?",
  scenes: [
    {
      label: "세션",
      title: "4KiB 이하 세션 파일이 650만 개",
      subtitle: "df -h는 43%",
      diagram: { nodes: [N("app", "웹 서버", "세션 파일", 0, 0, "accent"), N("blk", "블록", "Use% 43%", 0, 1, "store"), N("ino", "inode", "차는 중", 1, 1)], edges: [go("app", "blk"), go("app", "ino")], pulses: [ask("app", "ino")], highlight: ["app"] },
      takeaway: "**블록**은 43%뿐이라 겉보기에는 넉넉하다",
      narration: "웹 서버에 4KiB 이하의 세션 파일 650만 개가 쌓인다. 다른 파일과 디렉터리가 쓰는 inode도 53,600개다. 블록의 Use%는 43%다.",
      mentions: ["웹 서버", "블록"],
    },
    {
      label: "ENOSPC",
      title: "inode 번호가 없어 새 파일이 실패",
      subtitle: "IUse% 100%",
      diagram: { nodes: [N("app", "웹 서버", "ENOSPC", 0, 0, "warn"), N("blk", "블록", "Use% 43%", 0, 1), N("ino", "inode", "IUse% 100%", 1, 1, "warn"), N("add", "덧붙이기", "계속 성공", 0, 2, "store")], edges: [go("app", "ino", { dashed: true }), go("add", "blk")], highlight: ["ino", "add"] },
      takeaway: "**inode**가 100%면 **덧붙이기**만 되고 새 파일은 안 된다",
      narration: "빈 inode가 없으면 __ext4_new_inode가 ENOSPC를 낸다. 기존 파일에 덧붙이기는 새 inode가 필요 없어 계속 성공한다.",
      mentions: ["inode", "덧붙이기", "ENOSPC"],
    },
    {
      label: "조치",
      title: "파일 수를 줄이거나 다시 포맷",
      subtitle: "비율은 못 바꾼다",
      diagram: { nodes: [N("app", "웹 서버", "저장 방식 변경", 0, 0, "accent"), N("ino", "inode", "여유 확보", 1, 1, "store"), N("del", "오래된 세션", "find로 삭제", 0, 1), N("fmt", "재포맷", "-i 낮춤 · -N", 0, 2)], edges: [go("del", "ino"), go("fmt", "ino")], highlight: ["del", "fmt"] },
      takeaway: "급하면 **오래된 세션**을 지우고 근본은 **재포맷**이다",
      narration: "find로 파일이 많은 곳을 찾아 오래된 세션을 지우고 저장 방식을 바꾼다. 비율을 바꾸려면 재포맷해야 한다.",
      mentions: ["오래된 세션", "재포맷"],
    },
  ],
};

/* #read-only-latency */
export const DISK_STALL_SHORT: ShortExplainerSpec = {
  id: "disk-stall",
  tag: "11절 멈춤",
  question: "공간은 남았는데?",
  scenes: [
    {
      label: "두 후보",
      title: "오류로 읽기 전용이거나 느리거나",
      subtitle: "네 계정 밖",
      diagram: { nodes: [N("w", "쓰기 멈춤", "공간은 여유", 0, 0, "warn"), N("ro", "읽기 전용", "파일시스템 오류", 0, 1), N("io", "I/O 대기", "느린 디스크", 1, 1)], edges: [go("w", "ro"), go("w", "io")], highlight: ["ro", "io"] },
      takeaway: "**쓰기 멈춤**은 **읽기 전용**이나 **I/O 대기**일 수 있다",
      narration: "df가 여유인데 쓰기 멈춤이 생기면 읽기 전용 전환과 I/O 대기를 후보로 본다. quota는 이 글에서 다루지 않는다.",
      mentions: ["쓰기 멈춤", "읽기 전용", "I/O 대기"],
    },
    {
      label: "읽기 전용",
      title: "dmesg에 read-only 기록이 남는다",
      subtitle: "공간을 비워도 안 풀림",
      diagram: { nodes: [N("w", "쓰기 멈춤", "공간은 여유", 0, 0), N("ro", "읽기 전용", "errors=", 0, 1, "accent"), N("d", "dmesg", "Remounting…", 0, 2), N("f", "fsck", "고친 뒤 mount", 0, 3, "store")], edges: [go("w", "ro"), go("ro", "d"), go("d", "f")], highlight: ["d", "f"] },
      takeaway: "**dmesg**를 먼저 보고 **fsck**로 고친 뒤 다시 mount한다",
      narration: "읽기 전용이 되면 dmesg에 기록이 남고, 디스크를 점검해 fsck로 고친 뒤 다시 mount해야 한다.",
      mentions: ["읽기 전용", "dmesg", "fsck"],
    },
    {
      label: "지연",
      title: "w_await와 aqu-sz로 느림을 잰다",
      subtitle: "2,000 w/s × 15ms(가정)",
      diagram: { nodes: [N("w", "쓰기 멈춤", "실패는 안 함", 0, 0), N("ro", "I/O 대기", "D 상태", 1, 1, "accent"), N("d", "대기열", "약 30개", 1, 2, "warn"), N("f", "%util", "NVMe 판단 불가", 0, 2)], edges: [go("w", "ro"), go("ro", "d")], highlight: ["d", "f"] },
      takeaway: "병렬 장치는 **%util**보다 await와 **대기열**을 본다",
      narration: "(가정) 쓰기 2,000 w/s가 15ms씩 기다리면 대기열은 약 30개다. NVMe 같은 병렬 장치에서 %util 100%는 포화의 증거가 아니다.",
      mentions: ["대기열", "%util"],
    },
  ],
};

/* #boundary */
export const DISK_BOUNDARY_SHORT: ShortExplainerSpec = {
  id: "disk-boundary",
  tag: "12절 범위",
  question: "어디까지 맞는 말인가?",
  scenes: [
    {
      label: "범위",
      title: "블록 반환 규칙은 VFS 공통",
      subtitle: "예약·비율은 ext4",
      diagram: { nodes: [N("v", "VFS 규칙", "링크·참조 0", 0, 0, "store"), N("e", "ext4 옵션", "예약·inode 비율", 1, 0, "accent"), N("o", "다른 파일시스템", "문서로 재확인", 1, 1)], edges: [go("e", "o", { dashed: true })], highlight: ["e"] },
      takeaway: "**ext4 옵션**은 **다른 파일시스템**에 그대로 옮기지 않는다",
      narration: "블록을 돌려주는 VFS 규칙은 공통이지만 예약과 inode 비율 같은 ext4 옵션은 다른 파일시스템에서 다시 확인한다.",
      mentions: ["VFS 규칙", "ext4 옵션", "다른 파일시스템"],
    },
    {
      label: "위의 회계",
      title: "quota와 컨테이너 한도가 덧붙는다",
      subtitle: "전체는 여유인데 막힘",
      diagram: { nodes: [N("v", "VFS 규칙", "링크·참조 0", 0, 0), N("e", "ext4 옵션", "예약·inode 비율", 1, 0), N("q", "quota", "주체만 막힘", 0, 1, "warn"), N("c", "컨테이너 한도", "임시 저장소", 1, 1, "warn")], edges: [go("v", "q"), go("e", "c")], highlight: ["q", "c"] },
      takeaway: "**quota**와 **컨테이너 한도**는 또 다른 회계다",
      narration: "quota가 걸리면 파일시스템 전체에 여유가 있어도 그 주체만 막힌다. 컨테이너 한도와 Kubernetes 임시 저장소 한도도 그 위에 회계를 얹는다.",
      mentions: ["quota", "컨테이너 한도"],
    },
    {
      label: "재발",
      title: "되찾기와 재발 방지는 다른 일",
      subtitle: "응급조치 뒤",
      diagram: { nodes: [N("v", "VFS 규칙", "링크·참조 0", 0, 0), N("e", "ext4 옵션", "예약·inode 비율", 1, 0), N("q", "응급조치", "찾아 자르기", 0, 1, "accent"), N("c", "재발 방지", "회전·다시 열기", 0, 2, "store"), N("s", "저장 구조", "파일 수 줄이기", 1, 2)], edges: [go("q", "c"), go("q", "s")], highlight: ["c", "s"] },
      takeaway: "**응급조치** 뒤에 **재발 방지**까지 해야 끝난다",
      narration: "자르는 것은 응급조치다. 재발 방지에는 로그 회전 방식, 다시 열기, 파일이 많은 저장 구조를 고치는 일이 든다.",
      mentions: ["응급조치", "재발 방지"],
    },
  ],
};

/* #review-questions */
export const DISK_REVIEW_SHORT: ShortExplainerSpec = {
  id: "disk-review",
  tag: "13절 점검",
  question: "바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "ln",
      title: "rm 전에 하드 링크를 만들었다면",
      subtitle: "문제 1",
      diagram: { nodes: [N("a", "app.log", "30GiB", 0, 0), N("k", "keep.log", "ln으로 추가", 1, 0, "accent"), N("i", "같은 inode", "링크 수?", 0, 1)], edges: [go("a", "i"), go("k", "i")], highlight: ["k"] },
      takeaway: "**keep.log**가 있을 때 df, du, lsof +L1을 예상한다",
      narration: "rm 전에 ln app.log /var/log/keep.log를 해 두었다면, rm app.log 뒤 세 명령은 각각 무엇을 보일까?",
      mentions: ["keep.log"],
    },
    {
      label: "예약",
      title: "예약을 5%에서 1%로 낮추면",
      subtitle: "문제 2",
      diagram: { nodes: [N("a", "tune2fs -m 1", "예약 축소", 0, 0, "accent"), N("k", "Avail·Use%", "어떻게 될까", 1, 0), N("i", "원인", "95GiB 그대로", 0, 1, "warn")], edges: [go("a", "k")], highlight: ["a"] },
      takeaway: "**tune2fs -m 1**이 문제를 풀었는지 따져 본다",
      narration: "tune2fs -m 1로 바꾸면 Avail과 Use%는 어떻게 되고, 그것이 원인을 없앤 것일까?",
      mentions: ["tune2fs -m 1", "원인"],
    },
    {
      label: "비율",
      title: "-i 4096으로 포맷했다면",
      subtitle: "문제 3",
      diagram: { nodes: [N("a", "-i 4096", "inode 늘림", 0, 0, "accent"), N("k", "세션 650만", "inode 몇 %?", 1, 0), N("i", "잃는 것", "무엇일까", 0, 1, "warn")], edges: [go("a", "k"), go("a", "i")], highlight: ["a"] },
      takeaway: "**-i 4096**의 이득과 **잃는 것**을 함께 따져 본다",
      narration: "-i 4096이면 세션 650만 개가 inode를 몇 % 쓰는지, 대신 잃는 것은 무엇인지 따져 본다.",
      mentions: ["-i 4096", "잃는 것"],
    },
  ],
};
