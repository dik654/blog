import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1분 요약) → hardware-check(전원 넣기 전 확인) → bmc(원격 관리) → firmware-bios(BIOS/UEFI).
 * 숫자: CPU 2개 · 메모리 16장 · 디스크 4개(가정)는 server-bringup-raid-lvm.tsx 머리 주석의 공유 숫자와 같다.
 * 분홍 원(request)은 사람이 보내는 명령·확인 요청, 하늘색 네모(payload)는 실제로 옮겨지는 화면·기록·설치 이미지다.
 * 감사: node scripts/audit-short-explainer.mjs
 */

type Tone = ShortNode["tone"];
const node = (id: string, label: string, role: string, x: number, y: number, tone?: Tone, w?: number): ShortNode => ({
  id,
  label,
  role,
  x,
  y,
  ...(tone ? { tone } : {}),
  ...(w ? { w } : {}),
});

// ── 1분 요약: 2칸 × 4줄 격자 둘레를 시계 방향으로 돈다 ─────────────────────
const HW = node("hw", "하드웨어 확인", "부품·전원·배선", C[0], R[0]);
const BMC_STEP = node("bmc", "BMC 설정", "원격 전원·화면", C[1], R[0]);
const FW = node("fw", "펌웨어·BIOS", "버전·부팅 설정", C[1], R[1]);
const RAID_STEP = node("raid", "RAID 구성", "디스크 묶음", C[1], R[2], "store");
const OS_STEP = node("os", "OS·파티션", "설치와 LVM", C[1], R[3], "store");
const SEC = node("sec", "첫 보안 설정", "SSH·방화벽·시간", C[0], R[3]);
const MON = node("mon", "감시 등록", "지표·로그·알림", C[0], R[2]);
const LIVE = node("live", "서비스 투입", "서비스 망 연결", C[0], R[1], "accent");
const E_SUM: readonly ShortEdge[] = [
  { from: "hw", to: "bmc" },
  { from: "bmc", to: "fw" },
  { from: "fw", to: "raid" },
  { from: "raid", to: "os" },
  { from: "os", to: "sec" },
  { from: "sec", to: "mon" },
  { from: "mon", to: "live" },
];

export const BRINGUP_SUMMARY_SHORT: ShortExplainerSpec = {
  id: "server-bringup-summary",
  tag: "서버 올리기 · 1분 요약",
  question: "새 서버를 랙에 올려 서비스에 넣기까지 어떤 순서로 확인하고 설정할까?",
  scenes: [
    {
      label: "하드웨어",
      title: "전원을 넣기 전에 눈으로 봅니다",
      subtitle: "주문한 것과 온 것이 같은지부터",
      diagram: {
        nodes: [HW],
        marks: [
          { x: 2, y: 62, text: "부품 수량 = 주문서와 같은가", anchor: "start" },
          { x: 2, y: 84, text: "전원 2줄 = 서로 다른 전원선인가", anchor: "start" },
        ],
        highlight: ["hw"],
      },
      takeaway: "첫 단계는 **하드웨어 확인**: 부품 수량과 전원 2줄",
      narration: "서버가 도착하면 전원을 넣기 전에 하드웨어 확인부터 합니다. 부품 수량이 주문서와 같은지, 전원 2줄이 서로 다른 전원선에 꽂혔는지 봅니다.",
      mentions: ["하드웨어 확인", "부품 수량", "전원 2줄"],
    },
    {
      label: "BMC",
      title: "멀리서 만질 손부터 만듭니다",
      subtitle: "BMC = 본체와 따로 사는 관리용 컴퓨터",
      diagram: {
        nodes: [HW, BMC_STEP],
        edges: E_SUM.slice(0, 1),
        pulses: [{ from: "hw", to: "bmc", kind: "request" }],
        marks: [
          { x: 2, y: 62, text: "관리망 주소를 주고", anchor: "start" },
          { x: 2, y: 84, text: "기본 계정 비밀번호를 바꿉니다", anchor: "start" },
        ],
        highlight: ["bmc"],
      },
      takeaway: "**BMC 설정**이 끝나야 나머지를 원격으로 합니다",
      footnote: "BMC: Baseboard Management Controller, 메인보드에 붙은 관리용 작은 컴퓨터",
      narration: "다음은 BMC 설정입니다. 관리망 주소를 주고 기본 계정 비밀번호를 바꾸면, 이후 단계는 서버 앞에 서 있지 않아도 할 수 있습니다.",
      mentions: ["BMC 설정", "관리망 주소", "기본 계정"],
    },
    {
      label: "펌웨어",
      title: "버전을 맞추고 부팅을 정합니다",
      subtitle: "같은 모델은 같은 버전, 같은 설정",
      diagram: {
        nodes: [HW, BMC_STEP, FW],
        edges: E_SUM.slice(0, 2),
        pulses: [{ from: "bmc", to: "fw", kind: "request", label: "원격 화면으로" }],
        highlight: ["fw"],
      },
      takeaway: "**펌웨어·BIOS**: 버전을 맞추고 부팅 설정을 정합니다",
      narration: "BMC의 원격 화면으로 펌웨어·BIOS 단계를 합니다. 같은 모델의 서버는 버전과 부팅 설정을 같게 맞춥니다.",
      mentions: ["펌웨어·BIOS", "원격 화면으로", "부팅 설정"],
    },
    {
      label: "RAID",
      title: "디스크를 어떻게 묶을지 정합니다",
      subtitle: "이게 정해져야 설치할 디스크가 보입니다",
      diagram: {
        nodes: [HW, BMC_STEP, FW, RAID_STEP],
        edges: E_SUM.slice(0, 3),
        pulses: [{ from: "fw", to: "raid", kind: "request" }],
        highlight: ["raid"],
      },
      takeaway: "**RAID 구성**이 OS가 깔릴 디스크의 모양을 정합니다",
      narration: "RAID 구성은 디스크 여러 개를 하나의 디스크 묶음으로 만드는 일입니다. 이 단계가 끝나야 설치 프로그램에 디스크가 보입니다.",
      mentions: ["RAID 구성", "디스크 묶음"],
    },
    {
      label: "OS",
      title: "OS를 깔고 공간을 나눕니다",
      subtitle: "설치 이미지는 BMC로 멀리서 꽂습니다",
      diagram: {
        nodes: [HW, BMC_STEP, FW, RAID_STEP, OS_STEP],
        edges: E_SUM.slice(0, 4),
        pulses: [{ from: "raid", to: "os", kind: "payload", label: "설치 이미지" }],
        highlight: ["os"],
      },
      takeaway: "**OS·파티션**: 로그와 데이터 자리를 루트와 나눕니다",
      narration: "설치 이미지를 올려 OS·파티션 단계를 합니다. 설치와 LVM 구성을 여기서 정하고, 갑자기 불어나는 자리는 루트와 나눕니다.",
      mentions: ["OS·파티션", "설치 이미지", "설치와 LVM"],
    },
    {
      label: "보안",
      title: "망에 붙이기 전에 문을 잠급니다",
      subtitle: "설치 직후가 가장 무방비입니다",
      diagram: {
        nodes: [HW, BMC_STEP, FW, RAID_STEP, OS_STEP, SEC],
        edges: E_SUM.slice(0, 5),
        pulses: [{ from: "os", to: "sec", kind: "request" }],
        highlight: ["sec"],
      },
      takeaway: "**첫 보안 설정**: SSH 키, 방화벽, 시간 동기, 패치",
      narration: "서비스 망에 붙이기 전에 첫 보안 설정을 합니다. SSH·방화벽·시간을 먼저 잡고 패치를 올립니다.",
      mentions: ["첫 보안 설정", "SSH·방화벽·시간"],
    },
    {
      label: "감시",
      title: "보이지 않는 서버는 넣지 않습니다",
      subtitle: "고장을 사람보다 먼저 알아야 합니다",
      diagram: {
        nodes: [HW, BMC_STEP, FW, RAID_STEP, OS_STEP, SEC, MON],
        edges: E_SUM.slice(0, 6),
        pulses: [{ from: "sec", to: "mon", kind: "payload", label: "지표·로그", labelSide: "flip" }],
        highlight: ["mon"],
      },
      takeaway: "**감시 등록**: 디스크 고장과 가득 참이 알림으로 와야 합니다",
      narration: "감시 등록을 해서 지표·로그가 밖으로 나가게 합니다. 디스크 고장이나 공간 부족이 알림으로 오지 않으면 다음 고장 때 처음 알게 됩니다.",
      mentions: ["감시 등록", "지표·로그"],
    },
    {
      label: "투입",
      title: "이제야 서비스 망에 연결합니다",
      subtitle: "앞 단계가 뒤 단계의 전제입니다",
      diagram: {
        nodes: [HW, BMC_STEP, FW, RAID_STEP, OS_STEP, SEC, MON, LIVE],
        edges: E_SUM,
        pulses: [{ from: "mon", to: "live", kind: "request" }],
        highlight: ["live"],
      },
      takeaway: "일곱 단계를 지난 뒤에야 **서비스 투입**입니다",
      narration: "하드웨어 확인에서 감시 등록까지 끝난 뒤에야 서비스 투입, 곧 서비스 망 연결입니다. 순서를 건너뛰면 뒤 단계에서 앞 단계를 다시 하게 됩니다.",
      mentions: ["서비스 투입", "서비스 망 연결", "하드웨어 확인", "감시 등록"],
    },
  ],
};

// ── 전원 넣기 전 확인: 왼쪽은 눈으로 볼 것, 오른쪽은 맞춰 볼 기준 ───────────────
const PARTS = node("parts", "부품 수량", "CPU·메모리·디스크", C[0], R[0]);
const ORDER = node("order", "주문서", "주문한 구성", C[1], R[0], "store");
const PSU = node("psu", "전원 2줄", "전원 장치 A·B", C[0], R[1]);
const FEED = node("feed", "전원선 A·B", "서로 다른 차단기", C[1], R[1], "store");
const CABLE = node("cable", "케이블·포트", "관리·서비스 포트", C[0], R[2]);
const PLAN = node("plan", "배선표", "어느 스위치 몇 번", C[1], R[2], "store");
const SERIAL = node("serial", "일련번호", "본체·디스크 라벨", C[0], R[3]);
const ASSET = node("asset", "자산 기록", "랙 위치·보증", C[1], R[3], "store");
const E_CHECK: readonly ShortEdge[] = [
  { from: "parts", to: "order", dir: "both" },
  { from: "psu", to: "feed", dir: "both" },
  { from: "cable", to: "plan", dir: "both" },
  { from: "serial", to: "asset", dir: "both" },
];

export const HARDWARE_CHECK_SHORT: ShortExplainerSpec = {
  id: "server-hw-check",
  tag: "a · 전원 넣기 전",
  question: "서버에 전원을 넣기 전에 무엇을 무엇과 맞춰 볼까?",
  scenes: [
    {
      label: "부품",
      title: "온 것과 주문한 것을 맞춥니다",
      subtitle: "뚜껑을 열 수 있을 때 세는 편이 쌉니다",
      diagram: {
        nodes: [PARTS, ORDER],
        edges: E_CHECK.slice(0, 1),
        pulses: [{ from: "parts", to: "order", kind: "request" }],
        marks: [
          { x: 2, y: 62, text: "CPU 2개 · 메모리 16장 · 디스크 4개", anchor: "start" },
          { x: 2, y: 84, text: "(가정) 하나라도 다르면 여기서 멈춤", anchor: "start" },
        ],
        highlight: ["parts"],
      },
      takeaway: "**부품 수량**을 주문서와 맞춥니다: CPU 2, 메모리 16, 디스크 4",
      narration: "먼저 부품 수량을 주문서와 맞춥니다. 이 글의 서버는 CPU 2개, 메모리 16장, 디스크 4개라고 가정합니다.",
      mentions: ["부품 수량", "주문서", "디스크 4개"],
    },
    {
      label: "전원",
      title: "전원 두 줄이 정말 두 줄인가",
      subtitle: "같은 차단기에 둘 다 꽂으면 한 줄입니다",
      diagram: {
        nodes: [PARTS, ORDER, PSU, FEED],
        edges: E_CHECK.slice(0, 2),
        pulses: [{ from: "psu", to: "feed", kind: "request" }],
        highlight: ["psu", "feed"],
      },
      takeaway: "**전원 2줄**은 서로 다른 차단기의 전원선 A·B에 꽂습니다",
      narration: "전원 2줄이 전원선 A·B에 하나씩 꽂혔는지 봅니다. 둘 다 같은 줄에 꽂혀 있으면 서로 다른 차단기라는 전제가 깨져, 차단기 하나에 서버가 꺼집니다.",
      mentions: ["전원 2줄", "전원선 A·B", "서로 다른 차단기"],
    },
    {
      label: "배선",
      title: "케이블이 표대로 꽂혔는가",
      subtitle: "관리 포트와 서비스 포트를 바꿔 꽂기 쉽습니다",
      diagram: {
        nodes: [PARTS, ORDER, PSU, FEED, CABLE, PLAN],
        edges: E_CHECK.slice(0, 3),
        pulses: [{ from: "cable", to: "plan", kind: "request" }],
        highlight: ["cable", "plan"],
      },
      takeaway: "**케이블·포트**를 배선표와 한 줄씩 맞춥니다",
      narration: "케이블·포트가 배선표와 같은지 봅니다. 관리·서비스 포트가 뒤바뀌면 원격 관리 장치가 서비스 망에 드러납니다.",
      mentions: ["케이블·포트", "배선표", "관리·서비스 포트"],
    },
    {
      label: "기록",
      title: "번호를 적어 두어야 나중에 찾습니다",
      subtitle: "고장 난 디스크를 뽑을 때 이 기록을 봅니다",
      diagram: {
        nodes: [PARTS, ORDER, PSU, FEED, CABLE, PLAN, SERIAL, ASSET],
        edges: E_CHECK,
        pulses: [{ from: "serial", to: "asset", kind: "payload" }],
        highlight: ["serial", "asset"],
      },
      takeaway: "**일련번호**와 랙 위치를 자산 기록에 남깁니다",
      narration: "마지막으로 일련번호를 자산 기록에 적습니다. 랙 위치·보증 정보가 여기 있어야, 디스크가 죽었을 때 어느 칸의 어느 디스크인지 찾습니다.",
      mentions: ["일련번호", "자산 기록", "랙 위치·보증"],
    },
  ],
};

// ── BMC: 왼쪽 줄은 관리 경로, 오른쪽 줄은 서비스 경로와 본체 ─────────────────────
const ADMIN = node("admin", "관리자", "멀리 있는 자리", C[0], R[0]);
const SVCNET = node("svcnet", "서비스 망", "SSH·사용자 요청", C[1], R[0]);
const MGMT = node("mgmt", "관리망", "따로 둔 망", C[0], R[1], "accent");
const bmc = (role: string): ShortNode => node("bmcbox", "BMC", role, C[0], R[2], "accent");
const body = (role: string, tone?: Tone): ShortNode => node("body", "서버 본체", role, C[1], R[2], tone);
const SENSOR = node("sensor", "센서·기록", "온도·팬·전원 기록", C[0], R[3], "store");
const VMEDIA = node("vmedia", "가상 미디어", "설치 이미지 연결", C[1], R[3], "store");
const E_SSH: ShortEdge = { from: "svcnet", to: "body", dashed: true, label: "SSH 끊김" };
const E_MGMT: readonly ShortEdge[] = [
  { from: "admin", to: "mgmt" },
  { from: "mgmt", to: "bmcbox" },
];

export const BMC_SHORT: ShortExplainerSpec = {
  id: "bmc-out-of-band",
  tag: "b · 원격 관리",
  question: "OS가 멈춘 서버를 멀리서 어떻게 다시 켜고 화면을 볼까?",
  scenes: [
    {
      label: "SSH 끊김",
      title: "OS가 멈추면 SSH도 멈춥니다",
      subtitle: "평소 들어가던 길은 OS가 살아 있어야 열립니다",
      diagram: {
        nodes: [ADMIN, SVCNET, body("OS 멈춤", "warn")],
        edges: [{ from: "admin", to: "svcnet" }, E_SSH],
        pulses: [{ from: "admin", to: "svcnet", kind: "request" }],
        highlight: ["body"],
      },
      takeaway: "서버 본체의 OS가 멈추면 **서비스 망**의 SSH로는 못 들어갑니다",
      narration: "관리자가 서비스 망으로 SSH를 걸어도, 서버 본체의 OS가 멈춰 있으면 응답할 프로그램이 없어 SSH 끊김으로 끝납니다.",
      mentions: ["관리자", "서비스 망", "서버 본체", "SSH 끊김"],
    },
    {
      label: "BMC",
      title: "본체 옆에 작은 컴퓨터가 삽니다",
      subtitle: "서버 전원이 꺼져 있어도 켜져 있습니다",
      diagram: {
        nodes: [ADMIN, SVCNET, body("OS 멈춤", "warn"), MGMT, bmc("대기 전원으로 동작")],
        edges: [{ from: "admin", to: "svcnet" }, E_SSH, ...E_MGMT],
        pulses: [
          { from: "admin", to: "mgmt", kind: "request" },
          { from: "mgmt", to: "bmcbox", kind: "request", delay: 0.6 },
        ],
        highlight: ["mgmt", "bmcbox"],
      },
      takeaway: "**BMC**는 대기 전원으로 동작해 OS와 상관없이 응답합니다",
      narration: "서버에는 BMC라는 작은 관리용 컴퓨터가 따로 있습니다. 대기 전원으로 동작하므로 OS가 멈춰도, 관리자는 관리망을 거쳐 BMC에 닿습니다.",
      mentions: ["BMC", "대기 전원으로 동작", "관리망", "관리자"],
    },
    {
      label: "전원",
      title: "전원을 끄고 다시 켭니다",
      subtitle: "현장에 가서 버튼을 누르는 일을 대신합니다",
      diagram: {
        nodes: [ADMIN, SVCNET, body("전원 다시 켜짐"), MGMT, bmc("전원 켜기·끄기")],
        edges: [{ from: "admin", to: "svcnet" }, ...E_MGMT, { from: "bmcbox", to: "body" }],
        pulses: [
          { from: "mgmt", to: "bmcbox", kind: "request", label: "다시 켜", labelSide: "flip" },
          { from: "bmcbox", to: "body", kind: "request", delay: 0.7 },
        ],
        highlight: ["body"],
      },
      takeaway: "BMC에 명령하면 서버 본체의 **전원을 켜고 끕니다**",
      narration: "관리망으로 다시 켜 달라는 명령을 보내면, BMC가 서버 본체의 전원 켜기·끄기를 대신합니다.",
      mentions: ["BMC", "서버 본체", "전원 켜기·끄기", "다시 켜"],
    },
    {
      label: "원격 화면",
      title: "모니터와 키보드를 멀리서 씁니다",
      subtitle: "부팅 화면과 BIOS 설정도 그대로 보입니다",
      diagram: {
        nodes: [ADMIN, SVCNET, body("부팅 화면 출력"), MGMT, bmc("화면·키보드 중계")],
        edges: [
          { from: "admin", to: "svcnet" },
          { from: "admin", to: "mgmt", dir: "both" },
          { from: "mgmt", to: "bmcbox", dir: "both" },
          { from: "bmcbox", to: "body", dir: "both" },
        ],
        pulses: [
          { from: "admin", to: "mgmt", kind: "request", label: "키 입력", labelSide: "flip" },
          { from: "bmcbox", to: "mgmt", kind: "payload", label: "화면", labelSide: "flip" },
        ],
        highlight: ["bmcbox"],
      },
      takeaway: "BMC가 **화면·키보드 중계**를 해서 부팅 화면이 멀리서 보입니다",
      narration: "관리자의 키 입력이 BMC로 가고, 서버 본체의 화면이 BMC를 거쳐 돌아옵니다. 이 화면·키보드 중계 덕분에 OS가 뜨기 전 부팅 화면도 봅니다.",
      mentions: ["화면·키보드 중계", "키 입력", "화면", "서버 본체"],
    },
    {
      label: "센서",
      title: "하드웨어가 남긴 기록을 읽습니다",
      subtitle: "OS 로그에는 없는 고장 흔적입니다",
      diagram: {
        nodes: [ADMIN, SVCNET, body("부품 상태"), MGMT, bmc("센서 읽기"), SENSOR],
        edges: [{ from: "admin", to: "svcnet" }, ...E_MGMT, { from: "body", to: "bmcbox" }, { from: "bmcbox", to: "sensor" }],
        pulses: [{ from: "bmcbox", to: "sensor", kind: "payload", label: "이벤트", labelSide: "flip" }],
        highlight: ["sensor"],
      },
      takeaway: "하드웨어 이상은 **센서·기록**에 시각과 함께 남습니다",
      narration: "BMC는 온도·팬·전원 기록을 이벤트 한 줄씩으로 센서·기록에 쌓습니다. 서버가 왜 꺼졌는지 OS 로그에 없을 때 여기를 먼저 봅니다.",
      mentions: ["센서·기록", "온도·팬·전원 기록", "BMC"],
    },
    {
      label: "설치 이미지",
      title: "설치 USB를 멀리서 꽂습니다",
      subtitle: "관리자 자리의 파일이 서버의 드라이브로 보입니다",
      diagram: {
        nodes: [ADMIN, SVCNET, body("이미지로 부팅"), MGMT, bmc("이미지 중계"), SENSOR, VMEDIA],
        edges: [
          { from: "admin", to: "svcnet" },
          ...E_MGMT,
          { from: "bmcbox", to: "body" },
          { from: "bmcbox", to: "sensor" },
          { from: "vmedia", to: "body" },
        ],
        pulses: [{ from: "vmedia", to: "body", kind: "payload", label: "ISO", labelSide: "flip" }],
        highlight: ["vmedia"],
      },
      takeaway: "**가상 미디어**로 설치 이미지를 연결해 OS를 원격 설치합니다",
      narration: "가상 미디어는 관리자 쪽의 설치 이미지 연결을 서버 본체가 드라이브처럼 보게 합니다. ISO 파일 하나로 현장에 가지 않고 OS를 깝니다.",
      mentions: ["가상 미디어", "설치 이미지 연결", "ISO", "서버 본체"],
    },
    {
      label: "망 분리",
      title: "서버 전체를 쥔 장치입니다",
      subtitle: "그래서 서비스 망에 두지 않습니다",
      diagram: {
        nodes: [ADMIN, SVCNET, body("전원·화면·디스크"), MGMT, bmc("전부 조작 가능"), SENSOR, VMEDIA],
        edges: [
          { from: "admin", to: "svcnet" },
          ...E_MGMT,
          { from: "bmcbox", to: "body" },
          { from: "bmcbox", to: "sensor" },
          { from: "vmedia", to: "body" },
        ],
        pulses: [{ from: "admin", to: "mgmt", kind: "request", label: "여기로만", labelSide: "flip" }],
        highlight: ["mgmt", "svcnet"],
      },
      takeaway: "BMC는 **관리망**에만 두고 기본 계정을 바꾸고 펌웨어를 올립니다",
      narration: "BMC는 서버 본체를 전부 조작 가능한 장치입니다. 그래서 서비스 망과 나눈 관리망에 두고 여기로만 들어오게 합니다.",
      mentions: ["BMC", "관리망", "서비스 망", "전부 조작 가능", "여기로만"],
    },
  ],
};

// ── BIOS/UEFI: 위에서 아래로 뱀처럼 내려가는 확인 목록 ──────────────────────────
const VER = node("ver", "펌웨어 버전", "BIOS·BMC·NIC", C[0], R[0]);
const MODE = node("mode", "부팅 방식", "UEFI로 통일", C[1], R[0]);
const BOOT = node("boot", "부팅 순서", "OS 디스크 먼저", C[1], R[1]);
const VIRT = node("virt", "가상화 기능", "VM 쓸 때 켬", C[0], R[1]);
const POWER = node("power", "전원 정책", "정전 뒤 자동 켜짐", C[0], R[2]);
const CLOCK = node("clock", "시계", "UTC로 맞춤", C[1], R[2]);
const RECORD = node("record", "설정 기록", "서버마다 같은 값인지 비교", C[0], R[3], "store", 284);
const E_BIOS: readonly ShortEdge[] = [
  { from: "ver", to: "mode" },
  { from: "mode", to: "boot" },
  { from: "boot", to: "virt" },
  { from: "virt", to: "power" },
  { from: "power", to: "clock" },
  { from: "clock", to: "record" },
];

export const BIOS_SHORT: ShortExplainerSpec = {
  id: "bios-uefi-settings",
  tag: "c · BIOS/UEFI",
  question: "OS를 깔기 전 BIOS/UEFI 화면에서 무엇을 확인하고 바꿀까?",
  scenes: [
    {
      label: "버전",
      title: "버전부터 같게 맞춥니다",
      subtitle: "같은 모델인데 버전이 다르면 증상도 다릅니다",
      diagram: {
        nodes: [VER],
        marks: [
          { x: 2, y: 62, text: "같은 모델 = 같은 버전", anchor: "start" },
          { x: 2, y: 84, text: "디스크 컨트롤러 펌웨어도 포함", anchor: "start" },
        ],
        highlight: ["ver"],
      },
      takeaway: "**펌웨어 버전**을 BIOS·BMC·NIC까지 같은 값으로 맞춥니다",
      narration: "먼저 펌웨어 버전을 봅니다. BIOS·BMC·NIC와 디스크 컨트롤러까지, 같은 모델은 같은 버전으로 맞춰야 나중에 서버끼리 비교할 수 있습니다.",
      mentions: ["펌웨어 버전", "BIOS·BMC·NIC", "같은 버전"],
    },
    {
      label: "부팅 방식",
      title: "부팅 방식은 UEFI 하나로",
      subtitle: "방식이 섞이면 설치 디스크 모양이 달라집니다",
      diagram: {
        nodes: [VER, MODE],
        edges: E_BIOS.slice(0, 1),
        pulses: [{ from: "ver", to: "mode", kind: "request" }],
        marks: [
          { x: 2, y: 62, text: "UEFI: 지금 표준, 큰 디스크로 부팅", anchor: "start" },
          { x: 2, y: 84, text: "옛 방식(BIOS 호환)과 섞지 않기", anchor: "start" },
        ],
        highlight: ["mode"],
      },
      takeaway: "**부팅 방식**은 모든 서버에서 UEFI로 통일합니다",
      footnote: "UEFI: 옛 BIOS를 대신하는 펌웨어 규격. 설정 화면을 여전히 BIOS라 부르기도 합니다.",
      narration: "부팅 방식은 UEFI로 통일합니다. 옛 방식과 섞이면 서버마다 파티션 모양과 복구 절차가 달라집니다.",
      mentions: ["부팅 방식", "UEFI로 통일", "옛 방식"],
    },
    {
      label: "부팅 순서",
      title: "무엇으로 먼저 부팅할지 정합니다",
      subtitle: "설치가 끝난 뒤에는 OS 디스크가 첫째",
      diagram: {
        nodes: [VER, MODE, BOOT],
        edges: E_BIOS.slice(0, 2),
        pulses: [{ from: "mode", to: "boot", kind: "request" }],
        highlight: ["boot"],
      },
      takeaway: "**부팅 순서**: 평소에는 OS 디스크 먼저, 네트워크 부팅은 뒤로",
      narration: "부팅 순서에서 OS 디스크 먼저 오게 둡니다. 네트워크 부팅이 앞에 있으면 재부팅 때 설치 서버가 서버를 다시 밀어 버릴 수 있습니다.",
      mentions: ["부팅 순서", "OS 디스크 먼저"],
    },
    {
      label: "가상화",
      title: "CPU 기능을 켜 둡니다",
      subtitle: "기본값이 꺼져 있는 보드가 있습니다",
      diagram: {
        nodes: [VER, MODE, BOOT, VIRT],
        edges: E_BIOS.slice(0, 3),
        pulses: [{ from: "boot", to: "virt", kind: "request" }],
        highlight: ["virt"],
      },
      takeaway: "**가상화 기능**은 가상 머신을 올릴 서버라면 미리 켭니다",
      narration: "가상화 기능은 VM 쓸 때 켬이 원칙입니다. 꺼진 채 OS를 깔면 가상 머신이 안 떠서, 서비스 중에 재부팅하고 다시 들어와야 합니다.",
      mentions: ["가상화 기능", "VM 쓸 때 켬"],
    },
    {
      label: "전원 정책",
      title: "정전 뒤에 스스로 켜지게 합니다",
      subtitle: "전기가 돌아왔는데 꺼져 있으면 사람이 가야 합니다",
      diagram: {
        nodes: [VER, MODE, BOOT, VIRT, POWER],
        edges: E_BIOS.slice(0, 4),
        pulses: [{ from: "virt", to: "power", kind: "request" }],
        highlight: ["power"],
      },
      takeaway: "**전원 정책**: 정전 뒤 자동 켜짐으로 둡니다",
      narration: "전원 정책은 정전 뒤 자동 켜짐으로 둡니다. 절전 설정도 여기 있으니, 지연에 민감한 서버는 성능 쪽으로 정합니다.",
      mentions: ["전원 정책", "정전 뒤 자동 켜짐"],
    },
    {
      label: "시계",
      title: "보드 시계를 UTC로 맞춥니다",
      subtitle: "틀린 시계는 인증서와 로그 순서를 깨뜨립니다",
      diagram: {
        nodes: [VER, MODE, BOOT, VIRT, POWER, CLOCK],
        edges: E_BIOS.slice(0, 5),
        pulses: [{ from: "power", to: "clock", kind: "request" }],
        highlight: ["clock"],
      },
      takeaway: "**시계**는 UTC로 맞춤: OS가 뜬 뒤에는 시간 동기가 이어받습니다",
      narration: "시계는 UTC로 맞춤이 기준입니다. 처음 값이 몇 년씩 틀려 있으면 설치 중 인증서 검사가 실패합니다.",
      mentions: ["시계", "UTC로 맞춤"],
    },
    {
      label: "기록",
      title: "바꾼 값을 적어 비교합니다",
      subtitle: "손으로 한 대씩 바꾸면 반드시 어긋납니다",
      diagram: {
        nodes: [VER, MODE, BOOT, VIRT, POWER, CLOCK, RECORD],
        edges: E_BIOS,
        pulses: [{ from: "clock", to: "record", kind: "payload" }],
        highlight: ["record"],
      },
      takeaway: "**설정 기록**을 남겨 서버마다 같은 값인지 비교합니다",
      narration: "여섯 항목을 설정 기록으로 남깁니다. BMC로 값을 읽어 서버마다 같은 값인지 비교하면, 한 대만 다른 설정이 고장 전에 보입니다.",
      mentions: ["설정 기록", "서버마다 같은 값인지 비교"],
    },
  ],
};
