// 장면 1 overview, 2 slots, 3 switch-specs, 4 silicon, 5 model-names, 6 edge-router, 7 firewall-numbers,
// 장면 8 adc, 9 nic-dpu, 10 optics, 11 price-kinds, 12 rack-math, 13 scale-examples, 14 checklist
import type { ShortDiagram, ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/dc-network-equipment-field-guide. 장 "서버를 운영에 올리기"의 곁가지 "장비 고르기" 칸이다.
 * 주인공은 견적서 한 줄(C0·R0)이고, 절마다 이 줄에서 읽어 내는 것과 곁에 붙는 값이 늘어난다. 숫자는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_servers-into-operation_contract.md
 */
const ZOOM = { path: ["Cloud", "서버 운영", "장비 고르기"], origin: { x: 222, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const QUOTE = (role: string) => N("quote", "견적서 한 줄", role, C[0], R[0], "accent");
const at = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base") => N(id, label, role, C[col], R[row], tone);
const RACK = at("rack", "서버 랙", "20대 · 두 대", 1, 0);
const SLOT = at("slot", "리프 자리", "일곱 칸 중 하나", 0, 1, "store");
const SIX = at("six", "사양 여섯 줄", "2.0 Tbps부터", 1, 1);
const CHIP = at("chip", "칩 하나", "같은 급", 0, 2);
const STACK = at("nos", "NOS · 지원", "약 2.2~4.7배", 1, 2, "warn");
const NAME = at("name", "48YC8-F", "25G 48·100G 8", 0, 3);
const EDGE = at("edge", "경계 라우터", "경로 약 110만", 1, 3);
const FW = at("fw", "방화벽", "39 → 6 Gbps", 0, 1, "warn");
const ADC = at("adc", "ADC", "TLS·테넌트", 1, 1);
const NIC = at("nic", "NIC · DPU", "값의 계단", 0, 2);
const OPT = at("opt", "광 · DAC", "선마다 양끝", 0, 1, "warn");
const PRICE = at("price", "가격 네 종류", "확인일을 붙임", 1, 1, "store");
const SUM = at("sum", "랙 합계", "본체 약 60%", 0, 2);
const BIG = at("big", "GPU 128장", "광 약 240개", 1, 2);
const ASK = at("ask", "여섯 가지", "견적 전에 확인", 0, 3, "accent");

const DOWN: ShortEdge = { from: "quote", to: "slot", dir: "none" };
const scene = (
  label: string,
  title: string,
  subtitle: string,
  nodes: readonly ShortNode[],
  highlight: readonly string[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  edges: readonly ShortEdge[] = [],
  extra: { marks?: ShortDiagram["marks"]; textOnly?: readonly string[] } = {},
) => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges, zoom: ZOOM, highlight, marks: extra.marks },
  takeaway,
  narration,
  mentions,
  textOnly: extra.textOnly,
});

const HEAD = [QUOTE("7050SX3…")];
const G1 = [...HEAD, RACK];
const G2 = [...HEAD, RACK, SLOT];
const G3 = [...G2, SIX];
const G4 = [...G3, CHIP, STACK];
const G5 = [...G4, NAME];
const G6 = [...G5, EDGE];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dcnet",
  tag: "장비 고르기",
  question: "이 한 줄은 무엇일까?",
  scenes: [
    scene("한 줄", "견적서의 문자열 하나에서 시작한다", "1절 · 모델명 한 줄", G1, ["quote"],
      "**견적서 한 줄**에서 포트와 값의 구조를 읽는다",
      "견적서 한 줄에 DCS-7050SX3-48YC8-F가 적혀 있고, 서버 랙에는 이 장비가 두 대 필요하다.", ["견적서 한 줄", "서버 랙", "두 대"], [], {
      marks: [{ x: 144, y: 130, text: "포트 · 바람 · 자리는?", anchor: "middle" }],
      textOnly: ["48YC8-F"], // 전체 주문 번호를 소리 내어 읽을 뿐, 조각 상자는 5절 장면에서 그린다
    }),
    scene("자리", "먼저 어느 자리의 장비인지 본다", "2절 · 놓이는 자리", G2, ["slot"],
      "**리프 자리**가 포트 모양과 버퍼를 거의 정한다",
      "이 장비는 일곱 칸 중 서버가 꽂히는 리프 자리에 놓인다.", ["리프 자리", "일곱 칸"], [DOWN]),
    scene("여섯 줄", "데이터시트에서는 여섯 줄을 읽는다", "3절 · 사양", G3, ["six"],
      "**사양 여섯 줄**이 자리 안의 크기를 말한다",
      "사양 여섯 줄은 처리 용량부터 냉각 방향까지이고, 이 리프의 처리 용량은 2.0 Tbps다.", ["사양 여섯 줄", "2.0 Tbps"], [DOWN]),
    scene("칩", "상표보다 칩을 먼저 본다", "4절 · 같은 칩, 다른 값", G4, ["chip", "nos"],
      "**칩 하나**는 같아도 쌓인 것이 값을 가른다",
      "같은 급의 칩 하나를 써도 NOS · 지원이 얹히면 본체 값이 약 2.2~4.7배로 표시된다.", ["칩 하나", "NOS · 지원", "약 2.2~4.7배"], [DOWN]),
    scene("해독", "주문 번호에서 포트 구성을 읽는다", "5절 · 모델명", G5, ["name"],
      "**48YC8-F**는 25G 48·100G 8과 바람 방향이다",
      "뒷조각 48YC8-F는 25G 48·100G 8이라는 포트 구성과 앞에서 뒤로 부는 바람을 뜻한다.", ["48YC8-F", "25G 48"], [DOWN]),
    scene("경계", "랙을 나가면 경계 라우터를 만난다", "6절 · 경로표", G6, ["edge"],
      "**경계 라우터**는 경로표 크기부터 본다",
      "경계 라우터는 인터넷 전체를 받으려면 경로 약 110만을 담아야 한다.", ["경계 라우터", "약 110만"], [DOWN]),
    scene("방화벽", "방화벽은 켠 상태의 줄로 읽는다", "7절 · 처리량", [...HEAD, FW], ["fw"],
      "**방화벽** 맨 윗줄 39는 검사를 켜면 6이 된다",
      "방화벽 처리량은 맨 윗줄이 39 → 6 Gbps로 줄어드는 위협 방어 줄로 잡는다.", ["방화벽", "39 → 6 Gbps"]),
    scene("ADC", "ADC는 처리량 옆의 두 열을 본다", "8절 · 등급", [...HEAD, FW, ADC], ["adc"],
      "**ADC** 등급은 TLS·테넌트에서 크게 갈린다",
      "ADC는 대역보다 TLS·테넌트 열이 더 크게 벌어진다.", ["ADC", "TLS·테넌트"]),
    scene("NIC", "서버 안의 카드에도 계단이 있다", "9절 · NIC와 DPU", [...HEAD, FW, ADC, NIC], ["nic"],
      "**NIC · DPU**는 속도와 기능에 따라 값이 오른다",
      "NIC · DPU 값은 범용에서 RDMA, DPU로 가며 값의 계단을 이룬다.", ["NIC · DPU", "값의 계단"]),
    scene("광", "선마다 양끝에 광이 든다", "10절 · 모듈과 케이블", [...HEAD, OPT], ["opt"],
      "**광 · DAC**는 선 수에 비례해 늘어난다",
      "광 · DAC는 선마다 양끝에 하나씩 들어 선이 늘수록 값이 불어난다.", ["광 · DAC", "선마다 양끝"]),
    scene("가격", "어느 종류의 값인지 붙인다", "11절 · 네 종류", [...HEAD, OPT, PRICE], ["price"],
      "**가격 네 종류**를 섞지 않고 확인일을 붙인다",
      "가격 네 종류는 정가, 판매점 표시가, 호환, 중고·리퍼이고 값마다 확인일을 붙임으로써 비교한다.", ["가격 네 종류", "확인일을 붙임"]),
    scene("랙", "랙 하나로 합쳐 본다", "12절 · 손계산", [...HEAD, OPT, PRICE, SUM], ["sum"],
      "일반 **랙 합계**에서 본체는 약 60%다",
      "서버 링크를 DAC로 잇는 일반 랙 합계에서 스위치는 본체 약 60%를 차지한다(가정).", ["랙 합계", "본체 약 60%"]),
    scene("규모", "규모가 커지면 모듈 수가 뛴다", "13절 · 장비 수", [...HEAD, OPT, PRICE, SUM, BIG], ["big"],
      "**GPU 128장**이면 광 약 240개가 든다",
      "GPU 128장 구성은 스위치가 네 대뿐이어도 광 약 240개가 필요하다.", ["GPU 128장", "광 약 240개"]),
    scene("질문", "견적을 받기 전에 묻는다", "14절 · 여섯 가지", [...HEAD, OPT, PRICE, SUM, BIG, ASK], ["ask"],
      "**여섯 가지**가 채워져야 비교할 견적이 된다",
      "견적 전에 확인할 여섯 가지가 모두 채워지면 견적서 한 줄을 다른 줄과 비교할 수 있다.", ["여섯 가지", "견적서 한 줄"]),
  ],
};
