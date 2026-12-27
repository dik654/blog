import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * embedded/serial-buses-and-tradeoffs의 글 머리 큰 그림. 구체물은 네 바이트 읽기 하나(센서 0x48, 위치 0x10, 설명용 가정)다.
 * 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 i2c,
 * 장면 8 count, 장면 9 source-spec, 장면 10 source-write, 장면 11 source-read, 장면 12 spi, 장면 13 uart, 장면 14 choice.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = (role: string, tone: Tone = "base") => N("req", "네 바이트 읽기", role, 0, 0, tone);
/* 상자가 한 줄뿐인 장면은 무대가 비지 않게 상자를 키운다. */
const fill = (nodes: ShortNode[]): ShortNode[] => (new Set(nodes.map((n) => n.y)).size > 1 ? nodes : nodes.map((n) => ({ ...n, h: 90, ...(nodes.length === 1 ? { x: 34, w: 220 } : {}) })));
const scene = (label: string, title: string, subtitle: string, nodes: ShortNode[], edges: [string, string][], takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label, title, subtitle,
  diagram: { nodes: fill(nodes), edges: edges.map(([from, to]) => ({ from, to })), highlight: nodes.filter((n) => n.tone === "accent").map((n) => n.id) },
  takeaway, narration, mentions,
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-sb-head",
  tag: "읽기 한 번",
  question: "네 바이트, 얼마 걸릴까?",
  scenes: [
    scene("요청", "네 바이트 앞뒤에 절차가 붙는다", "알리고, 확인하고, 기다린다", [REQ("센서 0x48", "accent"), N("pre", "앞뒤 절차", "알림·확인", 1, 0, "accent")], [["pre", "req"]],
      "**네 바이트 읽기**에는 **앞뒤 절차**가 있다", "센서에서 네 바이트 읽기를 하려면 값 말고도 앞뒤 절차가 흐른다.", ["네 바이트 읽기", "앞뒤 절차"]),
    scene("출입", "센서·위치·길이를 넣고 결과를 받는다", "값 또는 오류", [REQ("위치·길이"), N("res", "결과", "네 바이트·오류", 1, 0, "accent")], [["req", "res"]],
      "**결과**는 네 바이트 또는 오류다", "센서 번호와 읽을 위치, 길이를 넣으면 결과가 네 바이트나 오류로 돌아온다.", ["결과"]),
    scene("칸 수", "세 묶음을 보내고 네 묶음을 받는다", "(3+4)×9칸", [REQ("위치 0x10"), N("res", "결과", "네 바이트·오류", 1, 0), N("cnt", "63칸", "157.5 µs", 0, 1, "accent")], [["req", "res"], ["req", "cnt"]],
      "모두 **63칸**, 2.5 µs면 157.5 µs", "묶음마다 9칸이라 모두 63칸이다. 한 칸이 2.5 µs라면 157.5 µs다.", ["63칸", "157.5 µs"]),
    scene("방향", "같은 센서에 방향만 바꿔 다시 말한다", "쓰기 다음에 읽기", [REQ("센서 0x48"), N("wr", "쓰기 방향", "위치 0x10", 0, 1, "accent"), N("rd", "읽기 방향", "결과 4개", 1, 1, "accent")], [["req", "wr"], ["wr", "rd"]],
      "**쓰기 방향** 뒤에 **읽기 방향**", "센서를 쓰기 방향으로 골라 위치를 알리고, 같은 번호를 읽기 방향으로 다시 보내 결과를 받는다.", ["쓰기 방향", "읽기 방향"]),
    scene("이유", "고르고 확인하지 않으면 다른 거래다", "응답이 없으면 멈춘다", [REQ("센서 0x48"), N("wr", "쓰기 방향", "위치 0x10", 0, 1), N("rd", "읽기 방향", "결과 4개", 1, 1), N("ok", "수신 확인", "실패면 처리", 0, 2, "accent")], [["req", "wr"], ["wr", "rd"], ["wr", "ok"]],
      "**수신 확인** 없이는 다음으로 못 간다", "누구에게 말하는지 고르고 수신 확인을 받아야 한다. 덜 읽은 버퍼는 정상 결과가 아니다.", ["수신 확인"]),
    scene("이름", "이 두 선의 통신이 I²C다", "SDA·SCL, ACK·NACK", [REQ("I²C 거래"), N("bus", "SDA·SCL", "데이터·박자", 1, 0, "accent"), N("ack", "ACK·NACK", "응답 이름", 0, 1, "accent")], [["req", "bus"], ["req", "ack"]],
      "**SDA·SCL** 위에서 **ACK·NACK**으로 답한다", "I²C의 두 선은 SDA·SCL이고 응답은 ACK·NACK이다.", ["SDA·SCL", "ACK·NACK"]),
    scene("I²C", "선을 함께 쓰니 대기와 중재도 있다", "속도 모드는 장치가 지원", [REQ("I²C 거래"), N("bus", "SDA·SCL", "데이터·박자", 1, 0), N("arb", "중재", "진 쪽 재시작", 1, 1, "accent")], [["req", "bus"], ["bus", "arb"]],
      "함께 쓰는 선에는 **중재**가 있다", "컨트롤러가 둘이면 SDA·SCL에서 중재가 일어나 진 쪽이 처음부터 다시 한다.", ["중재", "SDA·SCL"]),
    scene("계산", "63클록의 시간은 하한일 뿐이다", "대기·스트레칭 제외", [REQ("63클록"), N("t", "157.5 µs", "400 kHz 하한", 1, 0, "accent"), N("out", "빠진 시간", "대기·스트레칭", 1, 1, "warn")], [["req", "t"], ["t", "out"]],
      "**157.5 µs**에는 **빠진 시간**이 있다", "400 kHz에서 63클록은 157.5 µs다. 대기와 클록 스트레칭 같은 빠진 시간은 따로다.", ["157.5 µs", "빠진 시간", "63클록"]),
    scene("규격", "규격대로 선 위의 바이트를 만든다", "0x48에 방향 비트", [REQ("번호 0x48"), N("w", "0x90", "장치+쓰기", 0, 1, "accent"), N("r", "0x91", "장치+읽기", 1, 1, "accent")], [["req", "w"], ["w", "r"]],
      "**0x90**으로 쓰고 **0x91**로 읽는다", "번호 0x48에 방향 비트를 붙이면 0x90과 0x91이 선으로 나간다.", ["0x90", "0x91"]),
    scene("쓰기", "SDK에 STOP 없이 위치를 쓰라고 한다", "nostop=true", [REQ("위치 0x10"), N("call", "쓰기 호출", "STOP 없음", 0, 1, "accent")], [["req", "call"]],
      "**쓰기 호출**은 거래를 열어 둔다", "i2c_write_blocking 쓰기 호출에 nostop=true를 주면 STOP 없이 반환값 1을 돌려준다.", ["쓰기 호출"]),
    scene("읽기", "다음 읽기가 반복 START로 이어진다", "마지막만 STOP", [REQ("네 바이트"), N("call", "쓰기 호출", "STOP 없음", 0, 1), N("read", "읽기 호출", "끝만 STOP", 1, 1, "accent")], [["req", "call"], ["call", "read"]],
      "**읽기 호출**은 길이 4를 확인한다", "i2c_read_blocking 읽기 호출의 첫 명령이 반복 START를 세우고 마지막만 STOP을 세운다. 성공 길이는 4다.", ["읽기 호출"]),
    scene("SPI", "선택 선을 쓰는 다른 방식", "명령 1 + 결과 4", [REQ("다른 거래"), N("spi", "SPI", "40클록·40 µs", 1, 0, "accent")], [["req", "spi"]],
      "**SPI**는 40클록, 1 MHz에서 40 µs", "가상의 SPI 장치는 명령 1바이트를 받고 4바이트를 돌려주며 40클록을 쓴다. 선택 선과 클록 모드가 필요하다.", ["SPI", "40클록"]),
    scene("UART", "공유 클록 없이 바이트마다 틀을 씌운다", "시작+8+정지", [REQ("네 바이트만"), N("spi", "SPI", "40클록·40 µs", 1, 0), N("uart", "UART", "40비트", 0, 1, "accent")], [["req", "spi"], ["req", "uart"]],
      "**UART**는 40비트, 요청 정보는 없다", "8N1은 바이트마다 10비트라 네 바이트가 40비트이고 약 347.2 µs다. UART 위의 요청 형식은 따로 정해야 한다.", ["UART", "40비트"]),
    scene("선택", "짧은 클록 시간만으로는 고르지 않는다", "지원·배선·대기", [N("req", "I²C", "157.5 µs", 0, 0), N("spi", "SPI", "40 µs", 1, 0), N("uart", "UART", "347.2 µs", 0, 1), N("need", "장치·대기", "실제 조건", 1, 1, "accent")], [],
      "**장치·대기**까지 보고 버스를 고른다", "I²C 157.5 µs, SPI 40 µs, UART 347.2 µs는 서로 다른 거래의 하한이다. 지원 장치·대기 조건을 함께 본다.", ["I²C", "SPI", "UART", "장치·대기"]),
  ],
};
