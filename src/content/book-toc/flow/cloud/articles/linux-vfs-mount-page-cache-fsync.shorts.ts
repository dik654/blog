// 장면 1 overview, 2 black-box, 3 vfs-objects, 4 mount, 5 overlayfs, 6 dirty-pages,
// 장면 7 fsync, 8 kernel-source, 9 block-iostat, 10 boundary, 11 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-vfs-mount-page-cache-fsync. 장 흐름의 "파일 쓰기" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)이고, 그 요청이 app.log에 쓴 100 MiB가 cache를 거쳐 저장 장치로 내려간다.
 * 숫자(100 MiB, 20초, 30초, 10%·20%, 1,227·2,457 MiB, 6,144 MiB)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_linux-kernel-basics_contract.md
 */
const ZOOM = { path: ["Cloud", "커널", "파일 쓰기"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const FILE = (role: string, tone: Tone = "base") => N("file", "app.log", role, C[1], R[0], tone);
const MOUNT = (role: string, tone: Tone = "base") => N("mnt", "mount 표", role, C[1], R[1], tone);
const UPPER = (role: string, tone: Tone = "base") => N("upper", "upper", role, C[0], R[1], tone);
const CACHE = (role: string, tone: Tone = "store") => N("cache", "page cache", role, C[1], R[2], tone);
const WB = (role: string, tone: Tone = "base") => N("wb", "writeback", role, C[0], R[2], tone);
const DEV = (role: string, tone: Tone = "store") => N("dev", "저장 장치", role, C[0], R[3], tone);
const SYNC = (role: string, tone: Tone = "base") => N("sync", "fsync 대기", role, C[1], R[3], tone);

const WRITE: ShortEdge = { from: "req", to: "file" };
const NAME: ShortEdge = { from: "file", to: "mnt" };
const OVER: ShortEdge = { from: "mnt", to: "upper", dashed: true };
const TO_CACHE: ShortEdge = { from: "mnt", to: "cache" };
const BACK: ShortEdge = { from: "cache", to: "wb" };
const DOWN: ShortEdge = { from: "wb", to: "dev" };
const CALL: ShortEdge = { from: "cache", to: "sync" };
const DONE: ShortEdge = { from: "sync", to: "dev" };
const ALL: readonly ShortEdge[] = [WRITE, NAME, OVER, TO_CACHE, BACK, DOWN, CALL, DONE];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const data = (from: string, to: string) => ({ from, to, kind: "payload" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-vfs-write",
  tag: "파일 쓰기",
  question: "쓴 바이트는 어디서 멈추나?",
  scenes: [
    {
      label: "사건",
      title: "저장 완료를 찍었는데 파일이 비었다",
      subtitle: "1절 · write()와 정전",
      diagram: {
        nodes: [REQ("100 MiB 쓰기"), FILE("20초 뒤 빔", "warn")],
        edges: [WRITE],
        pulses: [data("req", "file")],
        marks: [{ x: 144, y: 190, text: "20초 뒤 정전", tone: "warn", anchor: "middle" }],
        zoom: ZOOM,
        highlight: ["file"],
      },
      takeaway: "**요청 하나**가 쓴 **app.log**가 정전 뒤 비어 있었다",
      narration: "(가정) 요청 하나가 app.log에 100 MiB를 쓰고 저장 완료를 찍었다. 그런데 20초 뒤 정전이 나고 재부팅해 보니 파일이 비어 있었다.",
      mentions: ["요청 하나", "app.log", "100 MiB"],
    },
    {
      label: "길",
      title: "write()는 RAM에 적고 먼저 돌아온다",
      subtitle: "2절 · 바깥에서 본 길",
      diagram: {
        nodes: [REQ("write() 완료"), FILE("이름"), CACHE("RAM에 적힘", "accent"), WB("나중에 내림")],
        edges: [WRITE, { from: "file", to: "cache" }, BACK],
        pulses: [data("file", "cache")],
        zoom: ZOOM,
        highlight: ["cache", "wb"],
      },
      takeaway: "바이트는 **page cache**에 먼저 있고 **writeback**이 뒤에 내린다",
      narration: "이름으로 연 파일에 write()를 하면 바이트는 page cache에 적힌다. 장치로 내려보내는 writeback은 그 뒤의 일이다.",
      mentions: ["page cache", "writeback", "write()"],
    },
    {
      label: "이름",
      title: "경로가 dentry를 거쳐 inode에 닿는다",
      subtitle: "3절 · VFS 객체",
      diagram: {
        nodes: [REQ("open() 한 번"), FILE("dentry→inode", "accent"), CACHE("inode별 page"), WB("나중에 내림")],
        edges: [WRITE, { from: "file", to: "cache" }, BACK],
        pulses: [ask("req", "file")],
        zoom: ZOOM,
        highlight: ["file"],
      },
      takeaway: "**app.log** 경로는 dentry를 따라 **inode**가 된다",
      narration: "open()은 app.log 경로를 조각마다 dentry로 찾아 inode에 닿는다. 그때 만든 file 구조가 어느 파일시스템의 함수를 부를지도 정한다.",
      mentions: ["app.log", "inode", "dentry"],
    },
    {
      label: "mount",
      title: "어느 파일시스템이 맡을지 표가 정한다",
      subtitle: "4절 · mount",
      diagram: {
        nodes: [REQ("컨테이너 안"), FILE("dentry→inode"), MOUNT("bind mount도", "accent"), CACHE("inode별 page"), WB("나중에 내림")],
        edges: [WRITE, NAME, TO_CACHE, BACK],
        pulses: [ask("file", "mnt")],
        zoom: ZOOM,
        highlight: ["mnt"],
      },
      takeaway: "**mount 표**가 그 경로를 맡을 파일시스템을 정한다",
      narration: "경로 중간에 다른 파일시스템이 얹혀 있으면 mount 표를 보고 갈아탄다. 컨테이너 볼륨인 bind mount도 이 표의 한 줄이다.",
      mentions: ["mount 표", "bind mount"],
    },
    {
      label: "overlay",
      title: "이미지 속 파일은 첫 쓰기에 통째로 복사된다",
      subtitle: "5절 · overlayfs",
      diagram: {
        nodes: [REQ("한 줄 덧붙임"), FILE("lower에 있음"), MOUNT("overlay"), UPPER("100 MiB 복사", "accent"), CACHE("inode별 page"), WB("나중에 내림")],
        edges: [WRITE, NAME, OVER, TO_CACHE, BACK],
        pulses: [data("mnt", "upper")],
        zoom: ZOOM,
        highlight: ["upper"],
      },
      takeaway: "한 줄을 써도 100 MiB가 먼저 **upper**로 간다",
      narration: "(가정) 컨테이너 이미지의 100 MiB 파일에 한 줄을 덧붙이면, overlayfs는 파일 전체를 upper로 올리는 copy_up, 곧 100 MiB 복사를 끝낸 뒤에야 쓴다.",
      mentions: ["upper", "100 MiB 복사"],
    },
    {
      label: "dirty",
      title: "30초나 10%에서 내려가고 20%에서 멈춘다",
      subtitle: "6절 · dirty page",
      diagram: {
        nodes: [REQ("write() 완료"), FILE("dentry→inode"), MOUNT("맡을 곳 정함"), UPPER("100 MiB 복사"), CACHE("20%면 앱 멈춤", "warn"), WB("30초·10%", "accent"), DEV("아직 비었음")],
        edges: [WRITE, NAME, OVER, TO_CACHE, BACK, DOWN],
        pulses: [data("cache", "wb")],
        zoom: ZOOM,
        highlight: ["wb", "dev"],
      },
      takeaway: "**writeback**은 나이와 양을 보고 **저장 장치**로 내린다",
      narration: "dirty page는 30초가 지나거나 가용 메모리의 10%를 넘으면 writeback이 저장 장치로 내린다. 20%를 넘으면 쓰던 프로세스가 멈춘다.",
      mentions: ["writeback", "저장 장치", "10%", "20%"],
    },
    {
      label: "fsync",
      title: "fsync는 셋을 다 기다리고 돌아온다",
      subtitle: "7절 · 확정",
      diagram: {
        nodes: [REQ("확정을 요청"), FILE("dentry→inode"), MOUNT("맡을 곳 정함"), UPPER("100 MiB 복사"), CACHE("100 MiB dirty"), WB("데이터 먼저"), DEV("비휘발 기록"), SYNC("데이터·저널·flush", "accent")],
        edges: ALL,
        pulses: [ask("cache", "sync"), { ...data("sync", "dev"), delay: 0.5 }],
        zoom: ZOOM,
        highlight: ["sync"],
      },
      takeaway: "**fsync 대기**는 데이터, 저널 commit, 장치 flush를 지난다",
      narration: "fsync 대기는 파일의 dirty page를 쓰고, 저널 commit을 기다리고, 장치의 쓰기 캐시를 flush한 뒤에야 끝난다.",
      mentions: ["fsync 대기", "저널", "flush"],
    },
    {
      label: "원문",
      title: "두 선과 세 단계를 원문 행에서 확인한다",
      subtitle: "8절 · Linux v6.12",
      diagram: {
        nodes: [REQ("확정을 요청"), FILE("sync.c"), MOUNT("namespace.c"), UPPER("overlayfs.rst"), CACHE("1,227·2,457", "accent"), WB("fs-writeback.c"), DEV("flush 170행"), SYNC("fsync.c", "accent")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["cache", "sync"],
      },
      takeaway: "가용 12,288 MiB의 두 선은 **1,227·2,457** MiB다",
      narration: "page-writeback.c의 두 줄에서 1,227·2,457이 나오고, ext4의 fsync.c가 세 단계를 차례로 기다린다.",
      mentions: ["1,227·2,457", "fsync.c"],
    },
    {
      label: "iostat",
      title: "장치 앞의 대기열 시간까지 await에 든다",
      subtitle: "9절 · iostat -x",
      diagram: {
        nodes: [REQ("느린 확정"), FILE("dentry→inode"), MOUNT("맡을 곳 정함"), UPPER("100 MiB 복사"), CACHE("20%면 앱 멈춤"), WB("w/s·wkB/s"), DEV("await·f_await", "accent"), SYNC("flush 기다림")],
        edges: ALL,
        pulses: [data("wb", "dev")],
        zoom: ZOOM,
        highlight: ["dev"],
      },
      takeaway: "**await·f_await**로 큐와 flush의 시간을 읽는다",
      narration: "저장 장치 앞의 큐는 iostat의 await·f_await에 잡힌다. 병렬 장치에서는 %util 100%가 포화라는 뜻이 아니다.",
      mentions: ["저장 장치", "await·f_await"],
    },
    {
      label: "처방",
      title: "볼 숫자와 고칠 정책을 고른다",
      subtitle: "10절 · 남는 판단",
      diagram: {
        nodes: [REQ("가치로 결정"), FILE("볼륨에 둔다"), MOUNT("bind mount"), UPPER("자주 쓰면 피함"), CACHE("Dirty 관찰", "accent"), WB("dirty_bytes"), DEV("가정한 500MB/s", "muted"), SYNC("fdatasync 등", "accent")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["cache", "sync"],
      },
      takeaway: "**Dirty 관찰** 뒤에 데이터 가치로 fsync 정책을 정한다",
      narration: "Dirty 관찰과 await로 어디서 밀리는지 보고, 커밋 로그에는 fdatasync 등을 쓰며 자주 고치는 파일은 볼륨에 둔다.",
      mentions: ["Dirty 관찰", "fdatasync 등"],
    },
    {
      label: "다음",
      title: "가용 메모리가 줄면 두 선은 어디일까",
      subtitle: "11절 · 예상해 보기",
      diagram: {
        nodes: [REQ("다음 사례"), FILE("O_RDONLY면?"), MOUNT("맡을 곳 정함"), UPPER("복사할까?"), CACHE("가용 6,144 MiB", "accent"), WB("언제 시작?"), DEV("저장 여부"), SYNC("ftruncate 뒤?")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["cache"],
      },
      takeaway: "**가용 6,144 MiB**라면 두 선부터 다시 계산한다",
      narration: "page cache의 분모가 가용 6,144 MiB로 줄면 두 선은 얼마일지, 읽기만 연 파일도 복사할까?를 스스로 예상해 본다.",
      mentions: ["가용 6,144 MiB", "page cache", "복사할까?"],
    },
  ],
};
