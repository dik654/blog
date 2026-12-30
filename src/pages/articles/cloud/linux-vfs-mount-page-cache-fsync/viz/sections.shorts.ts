import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * linux-vfs-mount-page-cache-fsync의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다
 * (black-box·vfs-objects·mount·block-iostat은 기존 Viz가 맡는다).
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string): ShortEdge => ({ from, to });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const data = (from: string, to: string) => ({ from, to, kind: "payload" as const });

/* 1절 overview */
const O_LOG = N("log", "로그 쓰기", "100 MiB", C[0], R[0], "accent");
const O_LOST = N("lost", "빈 파일", "20초 뒤 정전", C[1], R[1], "warn");
const O_LINE = N("line", "한 줄 덧붙임", "1초 걸림", C[0], R[2], "accent");
const O_STALL = N("stall", "쓰기 멈춤", "수십 ms씩", C[0], R[3], "accent");
export const VFS_OVERVIEW: ShortExplainerSpec = {
  id: "vfs-three",
  tag: "1절 세 사건",
  question: "어디서 멈췄나?",
  scenes: [
    {
      label: "정전",
      title: "저장 완료 뒤의 정전이 파일을 비웠다",
      subtitle: "첫째 사건",
      diagram: { nodes: [O_LOG, O_LOST], edges: [E("log", "lost")], pulses: [data("log", "lost")] },
      takeaway: "**로그 쓰기**가 성공해도 **빈 파일**이 남을 수 있다",
      narration: "(가정) 로그 쓰기를 마치고 저장 완료를 찍었는데, 20초 뒤 정전이 나서 재부팅하니 빈 파일이 되어 있었다.",
      mentions: ["로그 쓰기", "빈 파일"],
    },
    {
      label: "지연",
      title: "이미지 속 파일의 한 줄이 1초 걸렸다",
      subtitle: "둘째 사건",
      diagram: { nodes: [O_LOG, O_LOST, O_LINE, N("copy", "?", "무엇이 1초를", C[1], R[2], "muted")], edges: [E("log", "lost"), E("line", "copy")], highlight: ["line"] },
      takeaway: "**한 줄 덧붙임**에 **1초**가 들었다",
      narration: "다른 앱은 컨테이너 이미지 안의 파일에 한 줄 덧붙임을 하는 데 1초를 썼다.",
      mentions: ["한 줄 덧붙임", "1초"],
    },
    {
      label: "멈춤",
      title: "공간이 남는데 쓰기가 멈췄다",
      subtitle: "셋째 사건",
      diagram: { nodes: [O_LOG, O_LOST, O_LINE, O_STALL, N("disk", "디스크 공간", "충분함", C[1], R[3], "store")], edges: [E("log", "lost"), E("stall", "disk")], highlight: ["stall"] },
      takeaway: "**쓰기 멈춤**은 **디스크 공간** 부족이 아니었다",
      narration: "세 번째 앱은 디스크 공간이 충분한데도 수십 ms씩 쓰기 멈춤을 겪었다.",
      mentions: ["쓰기 멈춤", "디스크 공간"],
    },
  ],
};

/* 5절 overlayfs */
const LOW = (role = "읽기 전용", tone: Tone = "store") => N("low", "lower", role, C[0], R[2], tone);
const UP = (role: string, tone: Tone = "base") => N("up", "upper", role, C[0], R[1], tone);
const MERGED = (role = "합쳐 보임") => N("mg", "merged", role, C[0], R[0]);
export const VFS_OVERLAY: ShortExplainerSpec = {
  id: "vfs-overlay",
  tag: "5절 overlay",
  question: "왜 한 줄이 느릴까?",
  scenes: [
    {
      label: "겹침",
      title: "읽기 전용 위에 쓰기 층 하나를 얹는다",
      subtitle: "이미지 layer",
      diagram: { nodes: [MERGED(), UP("쓰기 가능"), LOW()], edges: [E("low", "up"), E("up", "mg")] },
      takeaway: "**lower**와 **upper**가 **merged** 하나로 보인다",
      narration: "이미지 layer는 읽기 전용 lower이고 컨테이너의 변경은 upper에 적힌다. 프로그램은 둘을 합친 merged를 본다.",
      mentions: ["lower", "upper", "merged"],
    },
    {
      label: "열기",
      title: "lower의 파일을 쓰기 모드로 연다",
      subtitle: "한 줄 덧붙이려고",
      diagram: { nodes: [MERGED("한 줄 쓰려 함"), UP("비어 있음"), LOW("100 MiB 파일"), N("app", "쓰기 열기", "append", C[1], R[0], "accent")], edges: [E("low", "up"), E("up", "mg"), E("app", "mg")], pulses: [ask("app", "mg")], highlight: ["app"] },
      takeaway: "**쓰기 열기**를 하면 파일이 **upper**에 있어야 한다",
      narration: "(가정) 100 MiB 파일에 쓰기 열기를 하면, 고칠 자리인 upper에는 아직 그 파일이 없다.",
      mentions: ["쓰기 열기", "upper"],
    },
    {
      label: "복사",
      title: "파일 전체가 upper로 올라간 뒤에 쓴다",
      subtitle: "copy_up",
      diagram: { nodes: [MERGED("upper가 보임"), UP("100 MiB+한 줄", "accent"), LOW("원본 그대로"), N("app", "쓰기 열기", "복사 뒤 진행", C[1], R[0])], edges: [{ from: "low", to: "up", label: "copy_up" }, E("up", "mg"), E("app", "mg")], pulses: [data("low", "up")], highlight: ["up"] },
      takeaway: "한 줄이 아니라 **copy_up**이 시간을 쓴다",
      narration: "copy_up은 100 MiB를 통째로 옮긴 뒤에야 한 줄을 적게 한다. lower의 원본은 그대로 남는다.",
      mentions: ["copy_up", "lower"],
    },
  ],
};

/* 6절 dirty-pages */
const CACHE = (role: string, tone: Tone = "store") => N("cache", "page cache", role, C[0], R[1], tone);
const APP = (role: string, tone: Tone = "accent") => N("app", "앱", role, C[0], R[0], tone);
const FL = (role: string, tone: Tone = "base") => N("fl", "flusher", role, C[1], R[1], tone);
const DISK = N("disk", "디스크", "내려간 byte", C[1], R[2], "store");
export const VFS_DIRTY: ShortExplainerSpec = {
  id: "vfs-dirty",
  tag: "6절 dirty",
  question: "언제 내려갈까?",
  scenes: [
    {
      label: "적기",
      title: "write()는 복사와 표시만 하고 돌아온다",
      subtitle: "RAM에만 있다",
      diagram: { nodes: [APP("write()"), CACHE("dirty 표시")], edges: [E("app", "cache")], pulses: [data("app", "cache")] },
      takeaway: "**page cache**에 **dirty 표시**를 남기고 끝난다",
      narration: "write()는 버퍼를 page cache로 복사하고 dirty 표시를 남긴 뒤 바로 돌아온다.",
      mentions: ["page cache", "dirty 표시"],
    },
    {
      label: "나이",
      title: "백그라운드 쓰기 스레드가 30초 넘은 페이지를 기록한다",
      subtitle: "5초마다 점검",
      diagram: { nodes: [APP("다음 일"), CACHE("30초 넘음"), FL("5초마다", "accent"), DISK], edges: [E("app", "cache"), E("cache", "fl"), E("fl", "disk")], pulses: [data("fl", "disk")], highlight: ["fl", "disk"] },
      takeaway: "**flusher**는 30~35초 사이에 **디스크**로 보낸다",
      narration: "flusher는 5초마다 깨어나 30초 넘은 page를 디스크에 쓴다. 그래서 30~35초 사이에 써진다.",
      mentions: ["flusher", "디스크", "30초"],
    },
    {
      label: "10%",
      title: "합계가 10%를 넘으면 바로 쓰기 시작한다",
      subtitle: "배경 writeback",
      diagram: { nodes: [APP("계속 씀"), CACHE("10% 넘음", "accent"), FL("바로 시작"), DISK], edges: [E("app", "cache"), E("cache", "fl"), E("fl", "disk")], pulses: [data("cache", "fl")], highlight: ["cache"] },
      takeaway: "**10% 넘음**이면 만료를 기다리지 않는다",
      narration: "dirty 합계가 가용 메모리의 10% 넘음이 되면 flusher가 나이를 보지 않고 배경에서 쓴다.",
      mentions: ["10% 넘음", "flusher"],
    },
    {
      label: "20%",
      title: "20%를 넘으면 쓰는 앱이 멈춘다",
      subtitle: "balance_dirty_pages",
      diagram: { nodes: [APP("멈춰 기다림", "warn"), CACHE("20% 넘음", "warn"), FL("따라잡는 중"), DISK], edges: [E("app", "cache"), E("cache", "fl"), E("fl", "disk")], pulses: [data("fl", "disk")], highlight: ["app"] },
      takeaway: "**20% 넘음**에서는 앱이 **멈춰 기다림**이 된다",
      narration: "20% 넘음이면 쓰던 프로세스 자신이 balance_dirty_pages 안에서 멈춰 기다림에 들어간다.",
      mentions: ["20% 넘음", "멈춰 기다림"],
    },
  ],
};

/* 7절 fsync */
const F_APP = (role: string) => N("app", "fsync(fd)", role, C[0], R[0], "accent");
const S1 = (role = "writeback 대기", tone: Tone = "base") => N("s1", "① 데이터", role, C[1], R[1], tone);
const S2 = (role = "commit 대기", tone: Tone = "base") => N("s2", "② 저널", role, C[1], R[2], tone);
const S3 = (role = "장치 캐시", tone: Tone = "base") => N("s3", "③ flush", role, C[1], R[3], tone);
const DIR = N("dir", "디렉터리", "따로 fsync", C[0], R[3], "warn");
export const VFS_FSYNC: ShortExplainerSpec = {
  id: "vfs-fsync",
  tag: "7절 fsync",
  question: "무엇을 기다릴까?",
  scenes: [
    {
      label: "데이터",
      title: "먼저 그 파일에서 수정한 페이지를 쓴다",
      subtitle: "첫째 대기",
      diagram: { nodes: [F_APP("부름"), S1("writeback 대기", "accent")], edges: [E("app", "s1")], pulses: [data("app", "s1")] },
      takeaway: "**① 데이터**가 장치에 갈 때까지 기다린다",
      narration: "fsync(fd)를 부르면 ① 데이터, 곧 그 파일의 dirty page를 쓰기 시작해 완료를 기다린다.",
      mentions: ["① 데이터", "fsync(fd)"],
    },
    {
      label: "저널",
      title: "메타데이터는 저널에 적혀야 한다",
      subtitle: "둘째 대기",
      diagram: { nodes: [F_APP("기다림"), S1(), S2("commit 대기", "accent")], edges: [E("app", "s1"), E("s1", "s2")], pulses: [ask("s1", "s2")], highlight: ["s2"] },
      takeaway: "**② 저널**의 commit이 크기와 블록 위치를 지킨다",
      narration: "② 저널은 이 inode가 속한 트랜잭션의 commit을 기다리는 단계다. 크래시 뒤 복구에 필요하다.",
      mentions: ["② 저널", "commit"],
    },
    {
      label: "flush",
      title: "장치의 휘발성 캐시까지 비운다",
      subtitle: "셋째 대기",
      diagram: { nodes: [F_APP("기다림"), S1(), S2(), S3("캐시 비움", "accent")], edges: [E("app", "s1"), E("s1", "s2"), E("s2", "s3")], pulses: [ask("s2", "s3")], highlight: ["s3"] },
      takeaway: "**③ flush**까지 끝나야 fsync가 돌아온다",
      narration: "장치가 휘발성 쓰기 캐시를 쓰고 있으면 ③ flush가 그 캐시를 비운 뒤에야 끝난다.",
      mentions: ["③ flush"],
    },
    {
      label: "빈틈",
      title: "새 파일의 이름은 따로 확정해야 한다",
      subtitle: "디렉터리 항목",
      diagram: { nodes: [F_APP("0을 반환"), S1(), S2(), S3("캐시 비움"), DIR], edges: [E("app", "s1"), E("s1", "s2"), E("s2", "s3"), E("app", "dir")], highlight: ["dir"] },
      takeaway: "**디렉터리** 항목은 **따로 fsync**해야 보장된다",
      narration: "파일 fsync가 성공해도 디렉터리 항목은 보장되지 않는다. 새 파일이면 디렉터리 fd에도 따로 fsync한다.",
      mentions: ["디렉터리", "따로 fsync"],
    },
  ],
};

/* 8절 kernel-source */
export const VFS_SOURCE: ShortExplainerSpec = {
  id: "vfs-source",
  tag: "8절 원문",
  question: "어느 행일까?",
  scenes: [
    {
      label: "분모",
      title: "가용 메모리를 세고 두 선을 긋는다",
      subtitle: "page-writeback.c",
      diagram: { nodes: [N("avail", "분모 계산", "347–371행", C[0], R[0], "accent"), N("lines", "두 선", "377–430행", C[1], R[1])], edges: [E("avail", "lines")], pulses: [data("avail", "lines")] },
      takeaway: "**분모 계산** 뒤에 **두 선**이 나온다",
      narration: "global_dirtyable_memory의 분모 계산 결과로 domain_dirty_limits가 두 선을 긋는다.",
      mentions: ["분모 계산", "두 선"],
    },
    {
      label: "검사",
      title: "flusher는 배경 한도와 주기를 본다",
      subtitle: "fs-writeback.c",
      diagram: { nodes: [N("avail", "분모 계산", "347–371행", C[0], R[0]), N("lines", "두 선", "377–430행", C[1], R[1]), N("wb", "두 검사", "2194–2240행", C[1], R[2], "accent")], edges: [E("avail", "lines"), E("lines", "wb")], highlight: ["wb"] },
      takeaway: "**두 검사**는 양과 나이를 차례로 본다",
      narration: "fs-writeback.c의 두 검사는 배경 한도를 넘었는지와 5초 주기가 지났는지를 본다.",
      mentions: ["두 검사"],
    },
    {
      label: "fsync",
      title: "fsync는 VFS 입구를 지나 ext4로 간다",
      subtitle: "sync.c, fsync.c",
      diagram: { nodes: [N("avail", "분모 계산", "347–371행", C[0], R[0]), N("lines", "두 선", "377–430행", C[1], R[1]), N("wb", "두 검사", "2194–2240행", C[1], R[2]), N("vfs", "VFS 입구", "180–189행", C[0], R[3]), N("ext", "세 단계", "129–180행", C[1], R[3], "accent")], edges: [E("avail", "lines"), E("lines", "wb"), E("vfs", "ext")], pulses: [ask("vfs", "ext")], highlight: ["vfs", "ext"] },
      takeaway: "**VFS 입구**가 ext4의 **세 단계**를 부른다",
      narration: "VFS 입구 vfs_fsync_range가 파일시스템의 fsync를 부르고, ext4_sync_file이 세 단계를 기다린다.",
      mentions: ["VFS 입구", "세 단계"],
    },
  ],
};

/* 10절 boundary */
const Q1 = N("q1", "빈 파일", "30초 전 정전", C[0], R[0], "warn");
const A1 = N("a1", "fsync", "디렉터리까지", C[1], R[1], "accent");
const Q2 = N("q2", "1초 지연", "copy_up", C[0], R[2], "warn");
const A2 = N("a2", "볼륨", "옮겨 둔다", C[1], R[2], "accent");
const Q3 = N("q3", "쓰기 멈춤", "dirty_ratio", C[0], R[3], "warn");
const A3 = N("a3", "dirty_bytes", "낮춘다", C[1], R[3], "accent");
export const VFS_ANSWERS: ShortExplainerSpec = {
  id: "vfs-answers",
  tag: "10절 처방",
  question: "어디를 고칠까?",
  scenes: [
    {
      label: "정전",
      title: "확정이 필요하면 fsync를 부른다",
      subtitle: "첫째 사건의 답",
      diagram: { nodes: [Q1, A1], edges: [E("q1", "a1")] },
      takeaway: "**빈 파일**에는 **fsync**가 답이다",
      narration: "page cache까지만 적힌 채 전원이 나간 빈 파일은 fsync(또는 fdatasync)와 디렉터리 fsync로 막는다.",
      mentions: ["빈 파일", "fsync"],
    },
    {
      label: "복사",
      title: "자주 쓰는 파일은 볼륨에 둔다",
      subtitle: "둘째 사건의 답",
      diagram: { nodes: [Q1, A1, Q2, A2], edges: [E("q1", "a1"), E("q2", "a2")], highlight: ["q2", "a2"] },
      takeaway: "**1초 지연**은 파일을 **볼륨**으로 옮겨 없앤다",
      narration: "1초 지연은 overlayfs의 copy_up이었으니 그 파일을 볼륨에 둔다.",
      mentions: ["1초 지연", "볼륨", "copy_up"],
    },
    {
      label: "멈춤",
      title: "한계선을 낮춰 조금씩 내려보낸다",
      subtitle: "셋째 사건의 답",
      diagram: { nodes: [Q1, A1, Q2, A2, Q3, A3], edges: [E("q1", "a1"), E("q2", "a2"), E("q3", "a3")], highlight: ["q3", "a3"] },
      takeaway: "**쓰기 멈춤**은 **dirty_bytes**를 낮춰 줄인다",
      narration: "쓰기 멈춤은 dirty_ratio에 닿은 탓이라, dirty_bytes를 장치가 1~2초에 쓸 양으로 낮춘다.",
      mentions: ["쓰기 멈춤", "dirty_bytes"],
    },
  ],
};

/* 11절 review-questions */
const R1 = N("r1", "가용 6,144", "두 선은?", C[0], R[0], "accent");
const R2 = N("r2", "ftruncate", "저널 대기?", C[0], R[2], "accent");
const R3 = N("r3", "O_RDWR", "copy_up?", C[0], R[3], "accent");
export const VFS_REVIEW: ShortExplainerSpec = {
  id: "vfs-review",
  tag: "11절 예상",
  question: "값이 바뀌면?",
  scenes: [
    {
      label: "분모",
      title: "가용 메모리가 6,144 MiB로 줄면",
      subtitle: "6절을 다시",
      diagram: { nodes: [R1, N("h1", "6절", "정수화 계산", C[1], R[1])], edges: [E("r1", "h1")] },
      takeaway: "**가용 6,144**의 두 선을 **6절** 식으로 구한다",
      narration: "가용 6,144 MiB일 때 bg_thresh와 thresh를 6절의 정수화까지 넣어 계산해 본다.",
      mentions: ["가용 6,144", "6절"],
    },
    {
      label: "크기",
      title: "파일을 줄인 뒤의 fdatasync",
      subtitle: "7절을 다시",
      diagram: { nodes: [R1, N("h1", "6절", "정수화 계산", C[1], R[1]), R2, N("h2", "7절", "메타데이터", C[1], R[2])], edges: [E("r1", "h1"), E("r2", "h2")], highlight: ["r2"] },
      takeaway: "**ftruncate** 뒤에는 무엇을 기다리는지 **7절**에서 따진다",
      narration: "ftruncate로 크기를 바꾼 뒤 fdatasync가 저널 대기를 할지 7절의 기준으로 생각한다.",
      mentions: ["ftruncate", "7절", "저널 대기"],
    },
    {
      label: "열기",
      title: "쓰지 않고 열기만 하면 복사할까",
      subtitle: "5절을 다시",
      diagram: { nodes: [R1, N("h1", "6절", "정수화 계산", C[1], R[1]), R2, N("h2", "7절", "메타데이터", C[1], R[2]), R3, N("h3", "5절", "열기 모드", C[1], R[3])], edges: [E("r1", "h1"), E("r2", "h2"), E("r3", "h3")], highlight: ["r3"] },
      takeaway: "**O_RDWR**로 연 파일의 복사 여부는 **5절**에 답이 있다",
      narration: "O_RDONLY와 O_RDWR로 열고 아무것도 쓰지 않을 때를 5절의 copy_up 조건과 견준다.",
      mentions: ["O_RDWR", "5절", "copy_up"],
    },
  ],
};
