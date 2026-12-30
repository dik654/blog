// 장면 1 overview, 2 hardware-check, 3 bmc, 4 firmware-bios, 5 raid-levels, 6 raid-rebuild,
// 장면 7 hw-sw-raid, 8 partition-lvm, 9 hardening, 10 diagnose, 11 limits, 12 prediction-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/server-bringup-raid-lvm. 장 흐름의 "서버 올리기" 칸(C1·R0)을 확대한 그림이다.
 * 주인공은 서버 설치(C0·R0)다. 새 서버 한 대에 필요한 준비를 순서대로 살핀다.
 * 숫자(4TB × 4, CPU 2, 메모리 16, 8TB, 7.4시간, 5.85T)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_servers-into-operation_contract.md
 */
const ZOOM = { path: ["Cloud", "서버 운영", "서버 올리기"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "서버 설치", role, C[0], R[0], tone);
const SRV = (role: string, tone: Tone = "base") => N("srv", "새 서버", role, C[1], R[0], tone);
const BMC = (role: string, tone: Tone = "base") => N("bmc", "BMC", role, C[1], R[1], tone);
const FW = (role: string, tone: Tone = "base") => N("fw", "BIOS/UEFI", role, C[0], R[1], tone);
const RAID = (role: string, tone: Tone = "store") => N("raid", "RAID 묶음", role, C[0], R[2], tone);
const LVM = (role: string, tone: Tone = "store") => N("lvm", "LVM 풀", role, C[1], R[2], tone);
const SEC = (role: string, tone: Tone = "base") => N("sec", "첫 보안", role, C[1], R[3], tone);
const NET = (role: string, tone: Tone = "muted") => N("net", "서비스 망", role, C[0], R[3], tone);

const E: readonly ShortEdge[] = [
  { from: "req", to: "srv", dashed: true },
  { from: "srv", to: "bmc" },
  { from: "bmc", to: "fw" },
  { from: "fw", to: "raid" },
  { from: "raid", to: "lvm" },
  { from: "lvm", to: "sec" },
  { from: "sec", to: "net" },
];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
const data = (from: string, to: string) => ({ from, to, kind: "payload" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-bringup",
  tag: "서버 올리기",
  question: "서버를 어떻게 올릴까?",
  scenes: [
    {
      label: "도착",
      title: "4TB 넷을 샀는데 1개만 보인다",
      subtitle: "1절 · 도착한 서버",
      diagram: {
        nodes: [REQ("디스크 확인"), SRV("디스크 1개?", "warn")],
        edges: E.slice(0, 1),
        pulses: [ask("req", "srv")],
        marks: [{ x: 2, y: 84, text: "4TB × 4 주문 (가정)", anchor: "start" }],
        zoom: ZOOM,
        highlight: ["srv"],
      },
      takeaway: "**서버 설치** 화면에 **새 서버**의 디스크가 다 보이지 않는다",
      narration: "새 서버에 4TB × 4 디스크를 주문했다. 그런데 서버 설치 화면에는 디스크가 하나만 보이거나 아예 없다(가정).",
      mentions: ["서버 설치", "새 서버", "4TB × 4"],
    },
    {
      label: "확인",
      title: "전원을 넣기 전에 맞춰 본다",
      subtitle: "2절 · 부품·전원·배선·번호",
      diagram: {
        nodes: [REQ("부품 대조"), SRV("CPU 2·메모리 16", "accent")],
        edges: E.slice(0, 1),
        marks: [
          { x: 2, y: 84, text: "디스크 4개 · 전원 2줄 (가정)", anchor: "start" },
          { x: 2, y: 106, text: "배선표와 일련번호도 대조", anchor: "start" },
        ],
        zoom: ZOOM,
        highlight: ["srv"],
      },
      takeaway: "**새 서버**의 부품·전원·배선·번호를 먼저 맞춘다",
      narration: "새 서버는 CPU 2개, 메모리 16장, 디스크 4개라고 가정한다. 전원 2줄이 서로 다른 줄인지, 배선표와 일련번호가 맞는지 본다.",
      mentions: ["새 서버", "전원 2줄", "배선표"],
    },
    {
      label: "BMC",
      title: "OS가 없어도 닿는 입구를 연다",
      subtitle: "3절 · 원격 관리",
      diagram: {
        nodes: [REQ("원격 관리"), SRV("OS 없음"), BMC("원격 입구", "accent")],
        edges: E.slice(0, 2),
        pulses: [ask("bmc", "srv")],
        zoom: ZOOM,
        highlight: ["bmc"],
      },
      takeaway: "**BMC**가 **원격 입구**가 되어 전원과 화면을 대신 잡는다",
      narration: "BMC는 본체와 따로 도는 원격 입구다. OS 없음 상태에서도 관리망으로 전원을 켜고 화면을 본다.",
      mentions: ["BMC", "원격 입구", "OS 없음"],
    },
    {
      label: "펌웨어",
      title: "여섯 값을 맞추고 기록한다",
      subtitle: "4절 · BIOS/UEFI",
      diagram: {
        nodes: [REQ("부팅 설정"), SRV("OS 없음"), BMC("원격 화면"), FW("UEFI로 통일", "accent")],
        edges: E.slice(0, 3),
        pulses: [ask("bmc", "fw")],
        zoom: ZOOM,
        highlight: ["fw"],
      },
      takeaway: "**BIOS/UEFI**의 부팅 방식과 순서를 지금 정한다",
      narration: "원격 화면으로 BIOS/UEFI에 들어가 버전, 부팅 방식과 순서, 가상화, 전원 정책, 시계를 확인한다. 부팅 방식은 UEFI로 통일한다.",
      mentions: ["BIOS/UEFI", "UEFI로 통일", "원격 화면"],
    },
    {
      label: "RAID",
      title: "디스크 넷을 어떻게 묶을까",
      subtitle: "5절 · 용량과 고장 수",
      diagram: {
        nodes: [REQ("RAID 구성"), SRV("OS 없음"), BMC("원격 화면"), FW("UEFI로 통일"), RAID("RAID 10·8TB", "accent")],
        edges: E.slice(0, 4),
        pulses: [data("fw", "raid")],
        zoom: ZOOM,
        highlight: ["raid"],
      },
      takeaway: "**RAID 묶음**의 수준이 용량과 견디는 고장 수를 정한다",
      narration: "4TB 넷은 RAID 묶음의 수준에 따라 16·4·12·8TB가 된다. 이 그림에서는 RAID 10·8TB를 쓴다.",
      mentions: ["RAID 묶음", "RAID 10·8TB"],
    },
    {
      label: "재구성",
      title: "하나가 죽으면 여유가 0개다",
      subtitle: "6절 · 재구성",
      diagram: {
        nodes: [REQ("고장 시 여유"), SRV("서비스 중"), BMC("원격 화면"), FW("UEFI로 통일"), RAID("여유 0개", "warn")],
        edges: E.slice(0, 4),
        pulses: [data("raid", "fw")],
        marks: [{ x: 2, y: 240, text: "약 7.4시간 (가정) · 백업은 따로", anchor: "start" }],
        zoom: ZOOM,
        highlight: ["raid"],
      },
      takeaway: "재구성 동안 **RAID 묶음**은 **여유 0개**다",
      narration: "RAID 5에서 디스크 하나가 고장 나면 RAID 묶음은 약 7.4시간(가정) 동안 여유 0개로 동작한다. 지운 파일을 복구하려면 백업도 따로 필요하다.",
      mentions: ["RAID 묶음", "여유 0개", "약 7.4시간"],
    },
    {
      label: "누가",
      title: "카드가 묶나, 커널이 묶나",
      subtitle: "7절 · 컨트롤러와 md",
      diagram: {
        nodes: [REQ("상태 확인"), SRV("디스크 1개?"), BMC("원격 화면"), FW("UEFI로 통일"), RAID("카드냐 md냐", "accent")],
        edges: E.slice(0, 4),
        marks: [{ x: 2, y: 240, text: "md 상태는 /proc/mdstat", anchor: "start" }],
        zoom: ZOOM,
        highlight: ["raid", "srv"],
      },
      takeaway: "**카드냐 md냐**에 따라 디스크가 보이는 모양이 다르다",
      narration: "설치 화면에 ‘디스크 1개?’라는 의문이 들면 카드가 이미 디스크를 묶었는지 확인한다. 카드냐 md냐에 따라 고장을 확인할 곳이 다르다. md는 /proc/mdstat에서 확인한다.",
      mentions: ["카드냐 md냐", "/proc/mdstat", "디스크 1개?"],
    },
    {
      label: "LVM",
      title: "풀에서 잘라 쓰고 남겨 둔다",
      subtitle: "8절 · PV → VG → LV",
      diagram: {
        nodes: [REQ("볼륨 분할"), SRV("OS 설치"), BMC("설치 이미지"), FW("UEFI로 통일"), RAID("장치 8TB"), LVM("남음 5.85T", "accent")],
        edges: E.slice(0, 5),
        pulses: [data("raid", "lvm")],
        marks: [{ x: 2, y: 240, text: "root 50G · var 100G · data 2T (가정)", anchor: "start" }],
        zoom: ZOOM,
        highlight: ["lvm"],
      },
      takeaway: "**LVM 풀**에 **남음 5.85T**를 두어 나중에 늘린다",
      narration: "장치 8TB를 LVM 풀에 넣고 root 50G, var 100G, data 2T를 자르면 남음 5.85T다. 8TB를 8,000G로 어림한 값이다(가정).",
      mentions: ["LVM 풀", "남음 5.85T", "장치 8TB"],
    },
    {
      label: "잠금",
      title: "잠근 뒤에야 서비스 망에 붙인다",
      subtitle: "9절 · 다섯 가지",
      diagram: {
        nodes: [REQ("서비스 연결"), SRV("OS 설치"), BMC("설치 이미지"), FW("UEFI로 통일"), RAID("장치 8TB"), LVM("남음 5.85T"), SEC("SSH 키·방화벽", "accent"), NET("마지막에 연결")],
        edges: E,
        pulses: [ask("sec", "net")],
        zoom: ZOOM,
        highlight: ["sec", "net"],
      },
      takeaway: "**첫 보안**을 끝내고 **서비스 망**에 붙인다",
      narration: "첫 보안은 SSH 키·방화벽, 계정, 시간, 패치와 로그의 다섯 가지다. 끝나면 감시에 등록하고 서비스 망은 마지막에 연결한다.",
      mentions: ["첫 보안", "SSH 키·방화벽", "서비스 망", "마지막에 연결"],
    },
    {
      label: "고장",
      title: "막히면 아래층부터 본다",
      subtitle: "10절 · 다섯 고장",
      diagram: {
        nodes: [REQ("장애 확인"), SRV("아래층부터", "accent"), BMC("셋은 여기서"), FW("부팅 장치"), RAID("[4/3]"), LVM("/var 100%"), SEC("SSH 잠김"), NET("점검")],
        edges: E,
        zoom: ZOOM,
        highlight: ["srv", "bmc"],
      },
      takeaway: "**아래층부터** 보고, 다섯 고장 중 셋은 **BMC**로 끝난다",
      narration: "막히면 아래층부터 본다. 디스크, 부팅 장치, [4/3], /var 100%, SSH 잠김의 다섯 가지 가운데 셋은 여기서, 곧 BMC에서 끝난다.",
      mentions: ["아래층부터", "BMC", "[4/3]", "SSH 잠김"],
    },
    {
      label: "범위",
      title: "가상 서버는 중간부터 시작한다",
      subtitle: "11절 · 맞지 않는 곳",
      diagram: {
        nodes: [REQ("환경별 차이"), SRV("직접 산 경우"), BMC("가상엔 없음", "muted"), FW("버전마다 확인"), RAID("가상엔 없음", "muted"), LVM("여기부터", "accent"), SEC("여기부터", "accent"), NET("마지막에 연결")],
        edges: E,
        zoom: ZOOM,
        highlight: ["lvm", "sec"],
      },
      takeaway: "클라우드 가상 서버는 **LVM 풀**과 **첫 보안**부터다",
      narration: "이 순서는 직접 산 경우의 것이다. 클라우드 가상 서버에는 BMC와 RAID가 없어 LVM 풀 나누기와 첫 보안 잠그기부터 시작한다.",
      mentions: ["직접 산 경우", "LVM 풀", "첫 보안"],
    },
  ],
};
