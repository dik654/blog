import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: diagnose(고장 다섯 가지) → limits(순서가 맞지 않는 곳) → prediction-questions(조건 바꾸기).
 * 숫자는 본문과 같다. 분홍 원(request)은 사람이 하는 확인·조치, 하늘색 네모(payload)는 옮겨지는 것이다.
 */

type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

// ── i. 고장 좁히기: 왼쪽은 증상(아래층부터), 오른쪽은 다음 조치 ──────────────
const DISK = (tone: Tone = "base") => N("disk", "디스크 안 보임", "컨트롤러", C[0], R[3], tone);
const BMC = (role: string, tone: Tone = "base") => N("bmc", "BMC 화면", role, C[1], R[3], tone);
const BOOT = (tone: Tone = "base") => N("boot", "부팅 장치 없음", "방식·순서", C[0], R[2], tone);
const MD = (tone: Tone = "base") => N("md", "[4/3]", "여유 0개", C[0], R[1], tone);
const SWAP = (tone: Tone = "base") => N("swap", "칸 찾아 교체", "자산 기록", C[1], R[1], tone);
const VAR = (tone: Tone = "base") => N("var", "/var 100%", "풀 확인 vgs", C[0], R[0], tone);
const EXT = (tone: Tone = "base") => N("ext", "lvextend -r", "치우고, 늘리기", C[1], R[0], tone);
const SSH = N("ssh", "SSH 잠김", "설정 되돌림", C[1], R[2], "warn");
const E1: ShortEdge = { from: "disk", to: "bmc" };
const E2: ShortEdge = { from: "md", to: "swap" };
const E3: ShortEdge = { from: "var", to: "ext" };
const E4: ShortEdge = { from: "ssh", to: "bmc" };

export const DIAGNOSE_SHORT: ShortExplainerSpec = {
  id: "server-diagnose",
  tag: "i · 고장 좁히기",
  question: "어느 층에서 막혔나?",
  scenes: [
    {
      label: "디스크",
      title: "설치 화면에 디스크가 안 보인다",
      subtitle: "맨 아래층부터 본다",
      diagram: { nodes: [DISK("warn"), BMC("설정 진입", "accent")], edges: [E1], pulses: [ask("disk", "bmc")], marks: [{ x: 2, y: 84, text: "하나만 보이면 이미 묶인 것", anchor: "start" }, { x: 2, y: 106, text: "없으면 아직 안 묶었거나 숨긴 모드", anchor: "start" }], highlight: ["disk"] },
      takeaway: "**디스크 안 보임**은 컨트롤러를 **BMC 화면**에서 확인한다",
      narration: "디스크 안 보임이나 하나만 보이는 증상이라면 컨트롤러를 먼저 본다. BMC 화면에서 설정 진입 뒤 묶음을 만들거나 넘기는 모드로 바꾼다.",
      mentions: ["디스크 안 보임", "컨트롤러", "BMC 화면", "설정 진입"],
    },
    {
      label: "부팅",
      title: "설치 뒤 부팅할 장치가 없다",
      subtitle: "4절의 두 값을 다시 본다",
      diagram: { nodes: [DISK(), BMC("설정 진입"), BOOT("warn")], edges: [E1], highlight: ["boot"] },
      takeaway: "**부팅 장치 없음**이면 부팅 **방식·순서**를 다시 본다",
      narration: "부팅 장치 없음이 뜨면 설치할 때의 부팅 방식과 지금 설정이 같은지, 순서에서 OS 디스크가 뒤에 있지 않은지 확인한다. 곧 방식·순서 문제다.",
      mentions: ["부팅 장치 없음", "방식·순서"],
    },
    {
      label: "묶음",
      title: "mdstat에 [4/3]이 보인다",
      subtitle: "자리를 확인하고 교체한다",
      diagram: { nodes: [DISK(), BMC("이벤트 기록"), BOOT(), MD("warn"), SWAP("accent")], edges: [E1, E2], pulses: [ask("md", "swap")], highlight: ["md", "swap"] },
      takeaway: "**[4/3]**은 **여유 0개**: 칸을 찾아 교체하고 지켜본다",
      narration: "[4/3]은 디스크 하나가 빠진 여유 0개 상태다. mdadm --detail과 BMC 화면의 이벤트 기록으로 확인하고, 자산 기록으로 칸을 찾아 교체한 뒤 [4/4]까지 본다.",
      mentions: ["[4/3]", "여유 0개", "이벤트 기록", "자산 기록"],
    },
    {
      label: "공간",
      title: "/var가 100%다",
      subtitle: "치우고, 모자라면 늘린다",
      diagram: { nodes: [DISK(), BMC("이벤트 기록"), BOOT(), MD(), SWAP(), VAR("warn"), EXT("accent")], edges: [E1, E2, E3], pulses: [ask("var", "ext")], highlight: ["var", "ext"] },
      takeaway: "**/var 100%**면 vgs로 풀을 보고 **lvextend -r**로 늘린다",
      narration: "/var 100%면 무엇이 찼는지 가려 치운다. 늘려야 하면 풀 확인 vgs 다음에 lvextend -r을 쓰고, 풀도 비었으면 장치를 먼저 더한다.",
      mentions: ["/var 100%", "풀 확인 vgs", "lvextend -r"],
    },
    {
      label: "접속",
      title: "SSH 설정을 바꾸고 잠겼다",
      subtitle: "남은 입구는 원격 화면",
      diagram: { nodes: [DISK(), BMC("원격 화면", "accent"), BOOT(), MD(), SWAP(), VAR(), EXT(), SSH], edges: [E1, E2, E3, E4], pulses: [ask("ssh", "bmc")], highlight: ["ssh", "bmc"] },
      takeaway: "**SSH 잠김**은 열어 둔 세션, 없으면 **BMC 화면**에서 푼다",
      narration: "SSH 잠김이 생기면 열어 둔 세션에서 설정 되돌림을 한다. 세션이 없으면 BMC 화면의 원격 화면으로 들어가 고치고 sshd -t를 통과시킨다.",
      mentions: ["SSH 잠김", "설정 되돌림", "BMC 화면", "원격 화면"],
    },
  ],
};

// ── j. 순서가 맞지 않는 곳 ─────────────────────────────────────
const OWN = (role: string, tone: Tone = "accent") => N("own", "직접 산 서버", role, C[0], R[0], tone);
const LOW = (role: string, tone: Tone = "base") => N("low", "전원·BMC·RAID", role, C[0], R[1], tone);
const HIGH = (role: string, tone: Tone = "base") => N("high", "나누기·잠그기", role, C[0], R[2], tone);
const PROV = N("prov", "클라우드 제공자", "아래층을 맡음", C[1], R[1], "muted");
const AUTO = (tone: Tone = "base") => N("auto", "자동 설치", "네트워크 부팅", C[1], R[0], tone);
const GUESS = N("guess", "가정과 버전", "직접 재고 확인", C[1], R[2], "warn");

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "server-limits",
  tag: "j · 적용 범위",
  question: "어디까지 맞는 순서일까?",
  scenes: [
    {
      label: "직접",
      title: "직접 산 서버라면 순서대로 간다",
      subtitle: "이 글이 가정한 경우",
      diagram: { nodes: [OWN("이 글의 경우"), LOW("사람이 확인"), HIGH("사람이 설정")], edges: [{ from: "own", to: "low" }, { from: "low", to: "high" }], pulses: [ask("own", "low")], highlight: ["own"] },
      takeaway: "**직접 산 서버**는 **전원·BMC·RAID**부터 차례로 간다",
      narration: "직접 산 서버를 올릴 때는 전원·BMC·RAID를 확인한 다음 나누기·잠그기로 올라간다.",
      mentions: ["직접 산 서버", "전원·BMC·RAID", "나누기·잠그기"],
    },
    {
      label: "클라우드",
      title: "가상 서버는 중간부터 시작한다",
      subtitle: "8절과 9절부터",
      diagram: { nodes: [OWN("이 글의 경우", "base"), LOW("사용자 몫 아님", "muted"), HIGH("여기부터", "accent"), PROV], edges: [{ from: "low", to: "prov" }, { from: "low", to: "high", dashed: true }], highlight: ["high", "prov"] },
      takeaway: "가상 서버는 **클라우드 제공자**가 아래층을 맡는다",
      narration: "클라우드의 가상 서버는 클라우드 제공자가 아래층을 맡으므로 전원·BMC·RAID가 사용자 몫이 아니다. 나누기·잠그기가 시작점이다.",
      mentions: ["클라우드 제공자", "아래층을 맡", "전원·BMC·RAID", "나누기·잠그기"],
    },
    {
      label: "대량",
      title: "수백 대는 같은 순서를 자동으로",
      subtitle: "사람 손 대신 네트워크",
      diagram: { nodes: [OWN("수백 대", "base"), AUTO("accent"), LOW("순서는 그대로"), HIGH("순서는 그대로"), PROV], edges: [{ from: "own", to: "auto" }, { from: "own", to: "low" }, { from: "low", to: "high" }], pulses: [ask("own", "auto")], highlight: ["auto"] },
      takeaway: "수백 대는 **네트워크 부팅**과 **자동 설치**로 돌린다",
      narration: "수백 대를 한꺼번에 올릴 때도 순서는 그대로이고, 손 대신 네트워크 부팅과 자동 설치가 전체를 돌린다.",
      mentions: ["수백 대", "네트워크 부팅", "자동 설치", "순서는 그대로"],
    },
    {
      label: "숫자",
      title: "초당 150MB는 가정이다",
      subtitle: "도구와 기본값은 버전을 본다",
      diagram: { nodes: [OWN("수백 대", "base"), AUTO(), LOW("순서는 그대로"), HIGH("순서는 그대로"), PROV, GUESS], edges: [{ from: "own", to: "auto" }, { from: "own", to: "low" }, { from: "low", to: "high" }, { from: "high", to: "guess", dashed: true }], highlight: ["guess"] },
      takeaway: "**가정과 버전**에 걸린 값은 직접 재고 확인한다",
      narration: "재구성 속도와 관리망 주소는 가정과 버전에 걸린 값이다. XFS 줄이기와 SSH 기본값도 버전마다 다를 수 있어 직접 재고 확인한다.",
      mentions: ["가정과 버전", "직접 재고 확인"],
    },
  ],
};

// ── k. 조건을 바꾸면 ─────────────────────────────────────────
const SIX = (tone: Tone = "base") => N("six", "디스크 6개", "용량·고장 수?", C[0], R[0], tone);
const BIG = (tone: Tone = "base") => N("big", "16TB 디스크", "여유 0개 시간?", C[1], R[0], tone);
const FULL = (tone: Tone = "base") => N("full", "풀을 다 씀", "/var가 차면?", C[0], R[1], tone);
const LOCK = (tone: Tone = "base") => N("lock", "새 접속 거부", "남은 입구는?", C[1], R[1], tone);

export const PREDICT_SHORT: ShortExplainerSpec = {
  id: "server-predict",
  tag: "k · 예측",
  question: "조건이 바뀌면?",
  scenes: [
    {
      label: "개수",
      title: "디스크가 여섯 개라면",
      subtitle: "5절의 식으로 답한다",
      diagram: { nodes: [SIX("accent")], marks: [{ x: 2, y: 84, text: "RAID 5 · 6 · 10을 각각 계산", anchor: "start" }], highlight: ["six"] },
      takeaway: "**디스크 6개**면 RAID 5·6·10의 용량이 어떻게 될까",
      narration: "디스크 6개로 RAID 5, RAID 6, RAID 10을 만들면 용량·고장 수는 어떻게 될까? 5절의 식을 다시 써 본다.",
      mentions: ["디스크 6개", "용량·고장 수", "RAID 5"],
    },
    {
      label: "크기",
      title: "디스크가 16TB라면",
      subtitle: "속도는 초당 150MB(가정)",
      diagram: { nodes: [SIX(), BIG("accent")], marks: [{ x: 2, y: 84, text: "4TB의 4배를 다시 써야 한다", anchor: "start" }, { x: 2, y: 106, text: "쓰는 속도는 그대로(가정)", anchor: "start" }], highlight: ["big"] },
      takeaway: "**16TB 디스크**는 여유 0개 구간이 얼마나 길어질까",
      narration: "16TB 디스크를 같은 속도로 다시 채우면 여유 0개 시간은 얼마나 될까? RAID 5를 계속 쓸지도 함께 따져 본다.",
      mentions: ["16TB 디스크", "여유 0개 시간"],
    },
    {
      label: "공간",
      title: "풀을 처음에 다 나눠 줬다면",
      subtitle: "석 달 뒤 /var가 찬다",
      diagram: { nodes: [SIX(), BIG(), FULL("accent")], highlight: ["full"] },
      takeaway: "**풀을 다 씀** 상태에서 /var가 차면 무엇이 남을까",
      narration: "data에 풀을 다 줬는데 /var가 차면 어떻게 될까? 남겨 둔 경우와 비교해 본다.",
      mentions: ["풀을 다 씀", "/var가 차면"],
    },
    {
      label: "입구",
      title: "세션을 닫았는데 접속이 거부된다",
      subtitle: "서비스 망 말고 남은 길",
      diagram: { nodes: [SIX(), BIG(), FULL(), LOCK("accent")], highlight: ["lock"] },
      takeaway: "**새 접속 거부**일 때 남은 입구는 어디에 있어야 할까",
      narration: "새 접속 거부가 뜨면 남은 입구는 어디일까? 그 입구가 서비스 망에 함께 있었다면 무엇이 문제인지 생각해 본다.",
      mentions: ["새 접속 거부", "남은 입구는"],
    },
  ],
};
