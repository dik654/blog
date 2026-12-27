/** 본문 대응: #overview, #why, #names, #source-direction, #source-output — 절마다 먼저 보이는 작은 흐름 그림. */
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone?: ShortNode["tone"]];
type Link = readonly [from: string, to: string];

function picture(cells: readonly Cell[], links: readonly Link[], highlight: readonly string[]): ShortDiagram {
  const nodes = cells.map(([id, col, row, label, role, tone]) => ({ id, label, role, tone, x: C[col], y: R[row] }));
  const edges = links.map(([from, to]) => ({ from, to }));
  return { nodes, edges, pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.28 })), highlight };
}

const prog: Cell = ["prog", 0, 0, "프로그램", "값을 씀"];
const circuit: Cell = ["circ", 0, 1, "출력 회로", "상태를 바꿈"];
const pin: Cell = ["pin", 0, 2, "GPIO5", "바깥 신호"];

export const MCU_OVERVIEW: ShortExplainerSpec = {
  id: "el-mcu-ov",
  tag: "1절 입구",
  question: "숫자가 어떻게 신호가 될까?",
  scenes: [
    { label: "값", title: "프로그램은 숫자 하나를 가지고 있다", subtitle: "작은 장치의 출발점", diagram: picture([prog, ["val", 1, 0, "32비트 값", "보낼 숫자", "accent"], ["pin", 0, 2, "GPIO5", "바깥 신호", "muted"]], [["val", "prog"]], ["val"]), takeaway: "**프로그램** 안의 숫자는 아직 바깥에 닿지 않았다", narration: "프로그램은 32비트 값 하나를 가지고 있다. 이 숫자가 바깥 회로의 신호가 되려면 칩의 연결점까지 이어져야 한다.", mentions: ["프로그램", "32비트 값"] },
    { label: "출력 회로", title: "정한 주소로 보내면 출력 회로가 받는다", subtitle: "주소가 받는 곳을 고른다", diagram: picture([prog, ["val", 1, 0, "32비트 값", "보낼 숫자"], circuit], [["val", "prog"], ["prog", "circ"]], ["circ"]), takeaway: "**출력 회로**가 값을 받아 상태를 바꾼다", narration: "프로그램이 정한 주소로 값을 보내면 칩 안의 출력 회로가 받아 상태를 바꾼다.", mentions: ["프로그램", "출력 회로"] },
    { label: "연결점", title: "그 끝에 5번 연결점이 있다", subtitle: "이 글이 따라가는 한 길", diagram: picture([prog, ["val", 1, 0, "32비트 값", "보낼 숫자"], circuit, pin], [["val", "prog"], ["prog", "circ"], ["circ", "pin"]], ["pin"]), takeaway: "**GPIO5** 하나를 끝까지 따라간다", narration: "이 글은 RP2040의 GPIO5 출력 경로를 따라간다. 어디에 쓰는지와 어떤 비트를 쓰는지를 나눈 뒤 순서를 그린다.", mentions: ["GPIO5"] },
  ],
};

const write: Cell = ["write", 0, 0, "0x20 쓰기", "높이는 주소"];

export const MCU_WHY: ShortExplainerSpec = {
  id: "el-mcu-why",
  tag: "5절 나누기",
  question: "동작과 핀을 왜 나눌까?",
  scenes: [
    { label: "한 번에", title: "한 번의 쓰기가 고른 핀만 바꾼다", subtitle: "비트 하나가 핀 하나", diagram: picture([write, ["five", 0, 1, "5번 핀", "1: 세움", "accent"]], [["write", "five"]], ["five"]), takeaway: "**0x20**은 5번 자리만 고른다", narration: "0x20을 높이는 주소에 쓰면 5번 핀의 저장 값만 1이 된다.", mentions: ["0x20", "5번 핀"] },
    { label: "나머지", title: "0으로 쓴 자리는 유지된다", subtitle: "이 주소의 규칙이다", diagram: picture([write, ["five", 0, 1, "5번 핀", "1: 세움"], ["rest", 1, 1, "다른 핀", "0: 유지", "store"]], [["write", "five"], ["write", "rest"]], ["rest"]), takeaway: "**다른 핀**은 건드리지 않는다", narration: "높이는 주소에서 0으로 쓴 자리는 그대로 남는다. 그래서 다른 핀은 다시 읽어 올 필요가 없다.", mentions: ["다른 핀"] },
    { label: "허용", title: "저장한 값이 1이어도 내보낼지는 따로 정한다", subtitle: "입력이나 다른 기능으로도 쓴다", diagram: picture([write, ["five", 0, 1, "5번 핀", "값 1 저장"], ["rest", 1, 1, "다른 핀", "0: 유지"], ["oe", 0, 2, "출력 허용", "내보낼지 결정", "accent"]], [["write", "five"], ["write", "rest"], ["five", "oe"]], ["oe"]), takeaway: "**출력 허용**을 빼면 저장 값과 바깥 상태가 다를 수 있다", narration: "같은 연결점을 입력이나 칩 내부의 다른 기능에 맡길 수도 있다. 그래서 출력 허용을 따로 둔다.", mentions: ["출력 허용"] },
  ],
};

export const MCU_NAMES: ShortExplainerSpec = {
  id: "el-mcu-names",
  tag: "6절 이름",
  question: "본 역할의 이름은?",
  scenes: [
    { label: "칸", title: "주소로 읽고 쓰는 칸은 레지스터다", subtitle: "대응표가 메모리 맵", diagram: picture([["map", 0, 0, "메모리 맵", "주소 대응표"], ["reg", 0, 1, "레지스터", "제어·상태 칸", "accent"]], [["map", "reg"]], ["reg"]), takeaway: "**메모리 맵**에서 레지스터의 주소를 찾는다", narration: "어떤 주소가 어떤 장치에 이어지는지 정한 표가 메모리 맵이고, 그 주소의 칸이 레지스터다.", mentions: ["메모리 맵", "레지스터"] },
    { label: "값", title: "고른 자리만 1인 값은 비트 마스크다", subtitle: "여기서는 0x20", diagram: picture([["map", 0, 0, "메모리 맵", "주소 대응표"], ["reg", 0, 1, "레지스터", "제어·상태 칸"], ["mask", 1, 1, "비트 마스크", "0x20", "accent"]], [["map", "reg"], ["mask", "reg"]], ["mask"]), takeaway: "**비트 마스크** 0x20이 5번 자리를 고른다", narration: "선택한 비트 자리에만 1을 둔 값을 비트 마스크라고 부른다. 여기서는 0x20이다.", mentions: ["비트 마스크", "0x20"] },
    { label: "길", title: "값은 래치가 보관하고 GPIO로 나간다", subtitle: "SIO가 빠른 제어를 맡는다", diagram: picture([["map", 0, 0, "SIO", "빠른 제어 블록"], ["reg", 0, 1, "레지스터", "제어·상태 칸"], ["mask", 1, 1, "비트 마스크", "0x20"], ["latch", 0, 2, "출력 래치", "값 보관", "store"], ["pin", 0, 3, "GPIO", "범용 연결점"]], [["map", "reg"], ["mask", "reg"], ["reg", "latch"], ["latch", "pin"]], ["latch", "pin"]), takeaway: "**출력 래치**에 담긴 값이 GPIO로 나간다", narration: "프로그램의 빠른 제어 블록이 SIO다. 레지스터에 쓴 값은 출력 래치에 보관되고, GPIO라는 범용 연결점으로 나간다.", mentions: ["SIO", "출력 래치", "GPIO"] },
  ],
};

export const MCU_DIRECTION: ShortExplainerSpec = {
  id: "el-mcu-dir",
  tag: "11절 허용 함수",
  question: "방향 함수는 무엇을 쓸까?",
  scenes: [
    { label: "호출", title: "gpio_set_dir(5,true)를 부른다", subtitle: "번호 5와 방향", diagram: picture([["call", 0, 0, "gpio_set_dir", "(5, true)", "accent"], ["mask", 0, 1, "mask", "아직 계산 전", "muted"]], [["call", "mask"]], ["call"]), takeaway: "**gpio_set_dir**의 입력은 번호와 방향이다", narration: "gpio_set_dir에 번호 5와 true를 넘긴다.", mentions: ["gpio_set_dir"] },
    { label: "마스크", title: "RP2040 분기가 0x20을 만든다", subtitle: "1ul<<5", diagram: picture([["call", 0, 0, "gpio_set_dir", "(5, true)"], ["mask", 0, 1, "mask 0x20", "1ul<<5", "accent"]], [["call", "mask"]], ["mask"]), takeaway: "**mask 0x20**의 5는 주소가 아니라 비트 위치다", narration: "RP2040 분기는 1ul<<5로 mask 0x20을 구한다.", mentions: ["mask 0x20", "1ul<<5"] },
    { label: "쓰기", title: "그 값을 OE_SET에 쓴다", subtitle: "0xD0000000 + 0x024", diagram: picture([["call", 0, 0, "gpio_set_dir", "(5, true)"], ["mask", 0, 1, "mask 0x20", "1ul<<5"], ["oe", 0, 2, "0xD0000024", "OE_SET", "store"]], [["call", "mask"], ["mask", "oe"]], ["oe"]), takeaway: "**0xD0000024** 쓰기가 낮은 래치를 핀으로 잇는다", narration: "out이 true이므로 mask를 gpio_oe_set에 쓴다. 주소는 0xD0000024다.", mentions: ["mask", "0xD0000024"] },
  ],
};

export const MCU_OUTPUT: ShortExplainerSpec = {
  id: "el-mcu-out",
  tag: "12절 높이기",
  question: "gpio_put의 끝은 어디일까?",
  scenes: [
    { label: "호출", title: "gpio_put(5,true)를 부른다", subtitle: "번호 5와 높은 값", diagram: picture([["call", 0, 0, "gpio_put", "(5, true)", "accent"], ["set", 0, 1, "SET·CLR", "값이 고름", "muted"]], [["call", "set"]], ["call"]), takeaway: "**gpio_put**은 번호와 값을 받는다", narration: "gpio_put에 번호 5와 true를 넘긴다.", mentions: ["gpio_put"] },
    { label: "분기", title: "true면 SET 함수를 고른다", subtitle: "false면 CLR 쪽", diagram: picture([["call", 0, 0, "gpio_put", "(5, true)"], ["set", 0, 1, "set_mask", "0x20", "accent"]], [["call", "set"]], ["set"]), takeaway: "**set_mask**에 0x20이 넘어간다", narration: "value가 true면 gpio_set_mask, 곧 set_mask에 0x20을 넘긴다.", mentions: ["set_mask", "0x20"] },
    { label: "주소", title: "끝에서 OUT_SET에 쓴다", subtitle: "0xD0000014", diagram: picture([["call", 0, 0, "gpio_put", "(5, true)"], ["set", 0, 1, "set_mask", "0x20"], ["addr", 0, 2, "0xD0000014", "OUT_SET"]], [["call", "set"], ["set", "addr"]], ["addr"]), takeaway: "**0xD0000014**에 0x20이 쓰인다", narration: "gpio_set_mask는 gpio_set 필드, 곧 0xD0000014에 0x20을 쓴다.", mentions: ["0xD0000014", "0x20"] },
    { label: "결과", title: "래치의 5번 자리가 1이 된다", subtitle: "GPIO_OUT |= wdata", diagram: picture([["call", 0, 0, "gpio_put", "(5, true)"], ["set", 0, 1, "set_mask", "0x20"], ["addr", 0, 2, "0xD0000014", "OUT_SET"], ["latch", 0, 3, "출력 래치", "0|0x20", "store"]], [["call", "set"], ["set", "addr"], ["addr", "latch"]], ["latch"]), takeaway: "**출력 래치**가 0이었다면 0x20이 된다", narration: "출력 래치가 처음 0이었다면 0|0x20=0x20이 된다. 보드에서 측정한 결과는 아니다.", mentions: ["출력 래치", "0x20"] },
  ],
};
