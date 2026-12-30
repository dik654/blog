// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 map,
// 장면 8 mask, 장면 9 mux, 장면 10 source-init, 장면 11 source-direction, 장면 12 source-output, 장면 13 race, 장면 14 readback
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 주인공은 GPIO5를 높이는 쓰기 한 번이다. 왼쪽 열은 값이 핀까지 내려가는 길, 오른쪽 열은 곁에 필요한 조건이다. */
type Cell = readonly [id: string, col: 0 | 1, row: 0 | 1 | 2 | 3, label: string, role: string, tone?: ShortNode["tone"]];
type Link = readonly [from: string, to: string];

function picture(cells: readonly Cell[], links: readonly Link[], highlight: readonly string[]): ShortDiagram {
  const nodes = cells.map(([id, col, row, label, role, tone]) => ({ id, label, role, tone, x: C[col], y: R[row] }));
  const edges = links.map(([from, to]) => ({ from, to }));
  return { nodes, edges, pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.28 })), highlight };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-mcu-top",
  tag: "임베디드 · GPIO",
  question: "0x20이 핀에 닿으려면?",
  scenes: [
    {
      label: "한 번 쓰기",
      title: "프로그램의 쓰기 한 번이 칩 바깥까지 간다",
      subtitle: "1절 · 따라갈 것은 5번 출력 하나",
      diagram: picture(
        [["prog", 0, 0, "프로그램", "한 번 쓰기", "accent"], ["latch", 0, 1, "출력 회로", "상태를 바꿈"], ["pin", 0, 2, "GPIO5", "바깥 신호"]],
        [["prog", "latch"], ["latch", "pin"]],
        ["prog"],
      ),
      takeaway: "**프로그램**이 정한 주소에 쓰면 출력 회로가 상태를 바꾼다",
      narration: "작은 장치가 바깥에 신호를 내려면 프로그램 안의 숫자가 연결점까지 이어져야 한다. 출력 회로가 값을 받아 상태를 바꾸고, 그 끝에 GPIO5가 있다.",
      mentions: ["프로그램", "출력 회로", "GPIO5"],
    },
    {
      label: "바깥 회로",
      title: "저장한 값과 핀의 전압은 따로 확인한다",
      subtitle: "2절 · 표시등은 배선까지 알아야 한다",
      diagram: picture(
        [["prog", 0, 0, "프로그램", "주소와 값"], ["latch", 0, 1, "출력 회로", "값과 허용"], ["pin", 0, 2, "GPIO5", "나가는 전압"], ["ext", 0, 3, "바깥 회로", "배선과 전류", "muted"]],
        [["prog", "latch"], ["latch", "pin"], ["pin", "ext"]],
        ["ext"],
      ),
      takeaway: "**바깥 회로**까지 알아야 표시등이 켜지는지 판단한다",
      narration: "저장한 값이 바뀌어도 핀의 전압이 바뀌었다고 곧바로 말할 수 없다. 바깥 회로의 배선과 극성, 전류 제한까지 알아야 표시등을 판단한다.",
      mentions: ["바깥 회로"],
    },
    {
      label: "0x20",
      title: "5번 자리에만 1을 두면 0x20이다",
      subtitle: "3절 · 2⁵=32",
      diagram: picture(
        [["prog", 0, 0, "프로그램", "0xD0000014에"], ["val", 1, 0, "0x20", "5번 자리만 1", "accent"], ["latch", 0, 1, "출력 회로", "5번에 1 저장"], ["pin", 0, 2, "GPIO5", "나가는 전압"], ["ext", 0, 3, "바깥 회로", "가정", "muted"]],
        [["val", "prog"], ["prog", "latch"], ["latch", "pin"], ["pin", "ext"]],
        ["val"],
      ),
      takeaway: "**0x20**을 0xD0000014에 쓰면 5번 출력 값이 1이 된다",
      narration: "0부터 세는 5번 자리에 1을 두면 값은 0x20이다. 높이는 주소 0xD0000014에 0x20을 쓰면 5번의 출력 값이 1이 된다. 반대로 낮추는 주소에 쓰면 0이 된다.",
      mentions: ["0x20", "0xD0000014"],
    },
    {
      label: "준비 순서",
      title: "값·핀 기능·출력 허용은 따로 준비한다",
      subtitle: "4절 · 끄고, 낮추고, 켠 뒤에 높인다",
      diagram: picture(
        [["prog", 0, 0, "프로그램", "순서를 지킴"], ["val", 1, 0, "0x20", "마지막에 씀"], ["latch", 0, 1, "저장 값", "낮게→높게"], ["fn", 1, 1, "핀 기능", "SIO 선택", "accent"], ["pin", 0, 2, "GPIO5", "나가는 전압"], ["oe", 1, 2, "출력 허용", "방향 켜기", "accent"]],
        [["val", "prog"], ["prog", "latch"], ["latch", "pin"], ["fn", "latch"], ["oe", "pin"]],
        ["fn", "oe"],
      ),
      takeaway: "**저장 값**을 낮게 두고 기능을 고른 뒤에야 출력을 켠다",
      narration: "출력을 잠시 끄고 저장 값을 낮게 둔다. 핀 기능을 SIO로 고른 다음 출력 허용을 켜고, 마지막에 0x20을 써서 높인다.",
      mentions: ["저장 값", "핀 기능", "출력 허용", "0x20"],
    },
    {
      label: "다른 핀",
      title: "0으로 쓴 자리의 다른 핀은 그대로 남는다",
      subtitle: "5절 · 동작은 주소가, 핀은 비트가 고른다",
      diagram: picture(
        [["prog", 0, 0, "프로그램", "높이는 주소"], ["val", 1, 0, "0x20", "5번만 1"], ["latch", 0, 1, "저장 값", "5번만 변화"], ["fn", 1, 1, "핀 기능", "SIO"], ["pin", 0, 2, "GPIO5", "나가는 전압"], ["oe", 1, 2, "출력 허용", "따로 둠"], ["rest", 1, 3, "다른 핀", "0이면 유지", "store"]],
        [["val", "prog"], ["prog", "latch"], ["latch", "pin"], ["fn", "latch"], ["oe", "pin"]],
        ["rest"],
      ),
      takeaway: "**0x20**의 0인 자리는 다른 핀의 값을 건드리지 않는다",
      narration: "같은 동작 주소에 비트를 여러 개 두면 고른 출력만 바꾼다. 높이는 주소에서 0x20의 0인 자리는 유지되므로 다른 핀은 그대로다.",
      mentions: ["0x20", "다른 핀"],
    },
    {
      label: "이름",
      title: "주소 칸, 고른 비트, 저장 자리에 이름이 붙는다",
      subtitle: "6절 · 앞에서 본 역할에 맞춘다",
      diagram: picture(
        [["prog", 0, 0, "레지스터", "주소로 쓰는 칸", "accent"], ["val", 1, 0, "비트 마스크", "0x20"], ["latch", 0, 1, "출력 래치", "값 보관"], ["fn", 1, 1, "SIO", "빠른 제어"], ["pin", 0, 2, "GPIO5", "범용 연결점"], ["map", 1, 2, "메모리 맵", "주소 대응표"]],
        [["val", "prog"], ["prog", "latch"], ["latch", "pin"], ["fn", "latch"]],
        ["map"],
      ),
      takeaway: "**레지스터**를 찾는 표가 메모리 맵이다",
      narration: "주소로 읽고 쓰는 칸은 레지스터, 0x20처럼 고른 자리만 1인 값은 비트 마스크다. 값은 출력 래치가 보관한다. 주소 대응표는 메모리 맵이라고 부른다.",
      mentions: ["레지스터", "비트 마스크", "출력 래치", "메모리 맵"],
    },
    {
      label: "주소 계산",
      title: "기준 주소에 오프셋을 더해 동작 주소를 얻는다",
      subtitle: "7절 · 0xD0000000 + 0x014",
      diagram: picture(
        [["addr", 0, 0, "0xD0000014", "OUT_SET 주소", "accent"], ["val", 1, 0, "0x20", "쓰는 값"], ["latch", 0, 1, "출력 래치", "5번을 세움"], ["pin", 0, 2, "GPIO5", "범용 연결점"], ["base", 1, 2, "SIO 기준", "0xD0000000"]],
        [["val", "addr"], ["addr", "latch"], ["latch", "pin"]],
        ["addr", "base"],
      ),
      takeaway: "**0xD0000014**는 SIO 기준에 0x014를 더한 주소다",
      narration: "SIO 기준 0xD0000000에 OUT_SET의 오프셋 0x014를 더하면 0xD0000014다. 여기에 쓴 1비트는 출력 래치의 그 자리만 세운다.",
      mentions: ["0xD0000014", "출력 래치", "SIO 기준", "0xD0000000"],
    },
    {
      label: "SET·CLR",
      title: "같은 0x20이 주소에 따라 세우고 내린다",
      subtitle: "8절 · 1<<5 = 0x20",
      diagram: picture(
        [["addr", 0, 0, "0xD0000014", "SET · 세우기"], ["val", 1, 0, "0x20", "1<<5"], ["latch", 0, 1, "출력 래치", "5번은 1 또는 0"], ["pin", 0, 2, "GPIO5", "범용 연결점"], ["clr", 1, 1, "0xD0000018", "CLR · 내리기", "accent"]],
        [["val", "addr"], ["addr", "latch"], ["latch", "pin"], ["clr", "latch"]],
        ["clr"],
      ),
      takeaway: "**0xD0000018**에 같은 값을 쓰면 5번이 0이 된다",
      narration: "마스크 0x20을 0xD0000014에 쓰면 출력 래치의 5번 비트가 1이 되고, 0xD0000018에 쓰면 같은 비트가 0이 된다. 0x20은 주소가 아니라 쓰는 값이다.",
      mentions: ["0x20", "0xD0000014", "0xD0000018", "출력 래치"],
    },
    {
      label: "세 조건",
      title: "값·기능·허용이 맞아야 핀이 높게 구동된다",
      subtitle: "9절 · 기능 선택은 0x4001402C",
      diagram: picture(
        [["val", 1, 0, "출력 허용", "켜짐"], ["latch", 0, 1, "출력 래치", "5번 비트 1"], ["fn", 1, 1, "핀 기능", "SIO"], ["pin", 0, 2, "GPIO5", "높게 구동", "store"], ["ctrl", 1, 2, "0x4001402C", "GPIO5_CTRL", "accent"]],
        [["latch", "pin"], ["fn", "latch"], ["ctrl", "fn"]],
        ["ctrl"],
      ),
      takeaway: "**핀 기능**과 출력 허용이 빠지면 저장만 되고 끝난다",
      narration: "출력 래치의 5번 비트가 1이고 핀 기능이 SIO일 때 출력 허용까지 켜야 GPIO5가 높게 구동된다. 기능을 고르는 GPIO5_CTRL은 0x4001402C에 있다.",
      mentions: ["핀 기능", "출력 허용", "GPIO5", "0x4001402C", "GPIO5_CTRL"],
    },
    {
      label: "초기화",
      title: "gpio_init(5)가 끝나도 출력은 아직 꺼져 있다",
      subtitle: "10절 · 방향 입력 → 낮은 값 → SIO",
      diagram: picture(
        [["init", 0, 0, "gpio_init(5)", "끄고 낮춤", "accent"], ["val", 1, 0, "출력 허용", "아직 꺼짐"], ["latch", 0, 1, "출력 래치", "5번 비트 0"], ["fn", 1, 1, "핀 기능", "SIO"], ["pin", 0, 2, "GPIO5", "구동 안 함"]],
        [["init", "latch"], ["latch", "pin"], ["fn", "latch"]],
        ["init"],
      ),
      takeaway: "**gpio_init(5)** 뒤에는 5번 비트가 0이고 방향은 입력이다",
      narration: "gpio_init(5)는 방향을 입력으로 바꾸고 래치의 5번 비트를 0으로 낮춘 뒤 SIO를 선택한다. 출력 허용은 아직 꺼져 있어 핀은 구동하지 않는다.",
      mentions: ["gpio_init(5)", "출력 허용", "SIO"],
    },
    {
      label: "허용 함수",
      title: "gpio_set_dir(5,true)도 0x20을 만든다",
      subtitle: "11절 · 1ul<<5",
      diagram: picture(
        [["dir", 0, 0, "gpio_set_dir", "1ul<<5", "accent"], ["val", 1, 0, "출력 허용", "켜짐"], ["latch", 0, 1, "출력 래치", "5번 비트 0"], ["fn", 1, 1, "핀 기능", "SIO"], ["pin", 0, 2, "GPIO5", "낮게 구동"], ["oeaddr", 1, 2, "0xD0000024", "OE_SET"]],
        [["dir", "latch"], ["latch", "pin"], ["fn", "latch"], ["oeaddr", "pin"]],
        ["dir", "oeaddr"],
      ),
      takeaway: "**0xD0000024**에 0x20을 쓰면 낮은 값이 출력된다",
      narration: "gpio_set_dir은 mask 0x20을 만들어 0xD0000024에 쓴다. 이때부터 래치의 낮은 값이 출력으로 이어진다. 번호 5는 비트 위치일 뿐이다.",
      mentions: ["gpio_set_dir", "0xD0000024"],
      textOnly: ["0x20"], // 값 상자는 앞 장면에서 본 것이라 이 장면은 mask를 만드는 식만 그린다.
    },
    {
      label: "높이기",
      title: "gpio_put(5,true)의 끝이 0xD0000014 쓰기다",
      subtitle: "12절 · 원문을 따라간 결과",
      diagram: picture(
        [["put", 0, 0, "gpio_put", "5번, true", "accent"], ["val", 1, 0, "0x20", "mask"], ["latch", 0, 1, "출력 래치", "5번 비트 1"], ["fn", 1, 1, "핀 기능", "SIO"], ["pin", 0, 2, "GPIO5", "높게 구동", "store"], ["oeaddr", 1, 2, "0xD0000014", "OUT_SET"]],
        [["val", "put"], ["put", "latch"], ["latch", "pin"], ["fn", "latch"], ["oeaddr", "pin"]],
        ["put"],
      ),
      takeaway: "**gpio_put**이 0x20을 쓰면 5번 비트가 1이 된다",
      narration: "gpio_put은 mask 0x20을 만들어 gpio_set_mask에 넘기고, 끝에서 0xD0000014에 쓴다. 보드에서 측정한 결과는 아니다.",
      mentions: ["gpio_put", "0x20", "0xD0000014"],
    },
    {
      label: "두 코어",
      title: "둘이 SET에 쓰면 두 비트가 모두 남는다",
      subtitle: "13절 · 0x01에서 시작하는 가정",
      diagram: picture(
        [["put", 0, 0, "첫째 코어", "SET에 0x20"], ["core", 1, 1, "둘째 코어", "SET에 0x40", "accent"], ["latch", 0, 1, "출력 래치", "0x61"], ["pin", 0, 2, "GPIO5", "높게 구동"], ["ext", 0, 3, "바깥 회로", "가정", "muted"]],
        [["put", "latch"], ["core", "latch"], ["latch", "pin"], ["pin", "ext"]],
        ["put", "core"],
      ),
      takeaway: "**출력 래치**의 결과는 0x61, 같은 핀의 주인은 따로 정한다",
      narration: "첫째 코어가 SET에 0x20을, 둘째 코어가 0x40을 쓰면 출력 래치는 0x61이다. 같은 5번을 한쪽이 세우고 한쪽이 내리면 쓰기 순서가 결과를 정한다.",
      mentions: ["첫째 코어", "둘째 코어", "출력 래치", "0x61"],
    },
    {
      label: "두 읽기",
      title: "저장한 값을 읽는 곳과 핀을 읽는 곳이 다르다",
      subtitle: "14절 · GPIO_OUT과 GPIO_IN",
      diagram: picture(
        [["latch", 0, 1, "출력 래치", "5번 비트 1"], ["out", 1, 1, "GPIO_OUT", "래치를 읽음", "accent"], ["pin", 0, 2, "GPIO5", "전압 미정"], ["in", 1, 2, "GPIO_IN", "핀을 읽음", "accent"], ["ext", 0, 3, "바깥 회로", "전압에 영향", "muted"]],
        [["out", "latch"], ["in", "pin"], ["latch", "pin"], ["pin", "ext"]],
        ["out", "in"],
      ),
      takeaway: "**GPIO_OUT**의 5번 비트가 1이어도 핀 전압은 따로 확인한다",
      narration: "GPIO_OUT은 출력 래치 값을 보여 준다. 앞의 0x61에서 5번 비트는 1이다. GPIO_IN은 핀 입력을 읽는다. 바깥 회로에 따라 GPIO5 핀의 전압은 예상과 다를 수 있다.",
      mentions: ["GPIO_OUT", "GPIO_IN", "출력 래치", "바깥 회로"],
    },
  ],
};
