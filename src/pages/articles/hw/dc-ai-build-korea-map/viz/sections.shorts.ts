import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 본문 대응: overview, rack-overflow, korea-gates, responses, read-status, reading-order
 * (gates 절은 gates.shorts.ts). 숫자는 모두 같은 절의 본문 값이고, 랙 1.5t와 면적은 가정이다.
 */
type Tone = ShortNode["tone"];
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const wide = (id: string, label: string, role: string, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[0], y: R[row], w: 284, tone });

const BUILT = box("built", "건물", "수전 90MW", 0, 0);
const DEAL = box("deal", "계약 전기", "45MW", 1, 0, "accent");
const EXTRA = box("extra", "추가 45MW", "분과위 미통과", 1, 1, "warn");

export const DC_MAP_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "dc-map-half",
  tag: "안양 사례",
  question: "다 지었는데 왜 반쪽일까?",
  scenes: [
    {
      label: "건물",
      title: "건물은 90MW를 받게 지었다",
      subtitle: "안양의 한 통신사 센터",
      diagram: { nodes: [BUILT], marks: [{ x: 144, y: 230, text: "받을 수 있는 용량 90MW", anchor: "middle", tone: "muted" }], highlight: ["built"] },
      takeaway: "**건물**은 수전 90MW 크기다",
      narration: "보도에 따르면 안양의 한 통신사 센터는 한전에서 받을 수 있는 용량을 90MW로 지었다.",
      mentions: ["건물", "90MW"],
    },
    {
      label: "계약",
      title: "계약한 전기는 45MW였다",
      subtitle: "지은 것과 켤 수 있는 것",
      diagram: { nodes: [BUILT, DEAL], edges: [{ from: "built", to: "deal" }], marks: [{ x: 144, y: 230, text: "45 ÷ 90 = 50%", anchor: "middle", tone: "accent" }], highlight: ["deal"] },
      takeaway: "**계약 전기**는 45MW뿐이다",
      narration: "건물은 다 섰지만 계약 전기는 45MW에 그쳤다. 쓸 수 있는 전기는 지은 용량의 절반이다.",
      mentions: ["계약 전기", "45MW", "건물"],
    },
    {
      label: "평가",
      title: "추가 45MW는 심사를 넘지 못했다",
      subtitle: "2025년 6월 산업부 분과위",
      diagram: {
        nodes: [BUILT, DEAL, EXTRA],
        edges: [{ from: "built", to: "deal" }, { from: "extra", to: "deal", dashed: true }],
        pulses: [{ from: "extra", to: "deal", kind: "request" }],
        highlight: ["extra"],
      },
      takeaway: "**추가 45MW**는 분과위를 넘지 못했다",
      narration: "추가 45MW 요청은 2025년 6월 산업부 계통평가 분과위원회에서 막혀 건물은 반쪽만 켤 수 있었다(한국경제 2025-07-04 보도).",
      mentions: ["추가 45MW", "분과위", "건물"],
    },
  ],
};

const RACK = wide("rack", "AI 랙 한 대", "옛 가정과 비교", 0, "accent");
const POWER = box("power", "전력", "120~135kW", 0, 1, "warn");
const FLOOR = box("floor", "바닥", "20.4kPa", 1, 1, "warn");
const COOL = box("cool", "냉각", "물 144L/분", 0, 2, "warn");
const OTHER = box("other", "통신·장비", "조건이 달라짐", 1, 2);

export const DC_MAP_RACK_SHORT: ShortExplainerSpec = {
  id: "dc-map-rack",
  tag: "옛 가정 넘기",
  question: "랙은 무엇을 넘어설까?",
  scenes: [
    {
      label: "전력",
      title: "전력은 옛 랙의 24배다",
      subtitle: "랙당 4~5kW 대 120~135kW",
      diagram: { nodes: [RACK, POWER], edges: [{ from: "rack", to: "power" }], highlight: ["power"] },
      takeaway: "**전력**이 옛 랙의 24배다(120÷5)",
      narration: "Uptime 2026 조사에서 가장 흔한 랙은 4~5kW인데 AI 랙 한 대의 전력은 공급자 공개값으로 120~135kW다.",
      mentions: ["전력", "AI 랙 한 대", "120~135kW"],
    },
    {
      label: "바닥",
      title: "1.5t 랙은 발자국에 20.4kPa를 싣는다",
      subtitle: "1.5t는 가정",
      diagram: {
        nodes: [RACK, POWER, FLOOR],
        edges: [{ from: "rack", to: "power" }, { from: "rack", to: "floor" }],
        highlight: ["floor"],
      },
      takeaway: "**바닥**은 발자국에서 20.4kPa를 받는다",
      narration: "1.5t 랙(가정)의 바닥 하중은 발자국 기준 20.4kPa다. 도면의 허용값은 건물마다 다르다.",
      mentions: ["바닥", "20.4kPa"],
    },
    {
      label: "냉각",
      title: "100kW의 열은 물이 실어 나른다",
      subtitle: "온도차 10K 가정",
      diagram: {
        nodes: [RACK, POWER, FLOOR, COOL],
        edges: [{ from: "rack", to: "power" }, { from: "rack", to: "floor" }, { from: "power", to: "cool" }],
        highlight: ["cool"],
      },
      takeaway: "**냉각**은 물 분당 약 144L를 요구한다",
      narration: "냉각은 100kW를 온도차 10K로 빼면 공기 약 3만 m³/h가 필요하지만 물은 분당 약 144L면 된다.",
      mentions: ["냉각", "144L"],
      textOnly: ["100kW"],
    },
    {
      label: "회선·장비",
      title: "통신과 장비의 전제도 달라진다",
      subtitle: "학습과 추론의 자리, 상위 기종",
      diagram: {
        nodes: [RACK, POWER, FLOOR, COOL, OTHER],
        edges: [{ from: "rack", to: "power" }, { from: "rack", to: "floor" }, { from: "power", to: "cool" }, { from: "floor", to: "other" }],
        highlight: ["other"],
      },
      takeaway: "**통신·장비**의 전제도 흔들린다",
      narration: "통신·장비 쪽은 학습과 추론의 자리가 다르다는 시장 보고서의 구분과, 부품값이 올라 GPU 목표가 바뀐 보도가 있다.",
      mentions: ["통신·장비"],
    },
  ],
};

const CENTER = wide("center", "센터", "문이 모두 열려야", 0);
const GRID = box("grid", "전기 평가", "10MW 이상", 0, 1, "accent");
const LINE = box("line", "송전선", "착수~운전 21년", 1, 1, "accent");
const PERMIT = box("permit", "허가", "착공신고", 0, 2, "accent");
const TELECOM = box("telecom", "통신", "접속점 수도권", 1, 2, "accent");
const GPU = box("gpu", "장비", "26만 장 발표", 0, 3, "accent");
const WATER = box("water", "냉각·물", "자료가 얇다", 1, 3, "accent");

export const DC_MAP_KOREA_SHORT: ShortExplainerSpec = {
  id: "dc-map-korea",
  tag: "한국의 문",
  question: "문마다 무엇에 걸릴까?",
  scenes: [
    {
      label: "평가",
      title: "가장 오래 닫힌 문은 전기다",
      subtitle: "전력계통영향평가",
      diagram: { nodes: [CENTER, GRID], edges: [{ from: "grid", to: "center" }], highlight: ["grid"] },
      takeaway: "**전기 평가**는 10MW 이상이면 받는다",
      narration: "10MW 이상을 쓰려는 센터는 전기 평가를 통과해야 한다. 평가는 근처 변전소에 자리가 있는지를 먼저 본다.",
      mentions: ["센터", "전기 평가", "10MW 이상"],
    },
    {
      label: "송전선",
      title: "새 선로는 평가보다 더 느리다",
      subtitle: "북당진–신탕정 345kV",
      diagram: { nodes: [CENTER, GRID, LINE], edges: [{ from: "grid", to: "center" }, { from: "line", to: "center" }], highlight: ["line"] },
      takeaway: "**송전선**은 착수에서 운전까지 21년",
      narration: "2003년에 착수한 송전선이 2024년 11월에야 처음 돌았다. 새 선로가 필요한 지역의 센터는 그 일정에 기댄다.",
      mentions: ["송전선", "센터"],
    },
    {
      label: "허가",
      title: "허가는 착공신고에서 터진다",
      subtitle: "건축허가는 기속행위라는 구청의 답",
      diagram: { nodes: [CENTER, GRID, LINE, PERMIT], edges: [{ from: "grid", to: "center" }, { from: "line", to: "center" }, { from: "permit", to: "grid", dir: "none" }], highlight: ["permit"] },
      takeaway: "**허가** 단계의 반대는 착공신고에서 터진다",
      narration: "보도에 따르면 구청은 건축허가 취소에 한계가 있어서, 주민의 반대는 착공신고 때 터진다. 허가 문은 전기와 다른 방식으로 막힌다.",
      mentions: ["허가", "착공신고"],
    },
    {
      label: "통신",
      title: "통신 문은 전기가 풀린 뒤에 드러난다",
      subtitle: "육양국은 동남권, 접속점은 수도권",
      diagram: { nodes: [CENTER, GRID, LINE, PERMIT, TELECOM], edges: [{ from: "grid", to: "center" }, { from: "line", to: "center" }, { from: "permit", to: "grid", dir: "none" }, { from: "telecom", to: "line", dir: "none" }], highlight: ["telecom"] },
      takeaway: "**통신**은 접속점이 수도권에 있다",
      narration: "한 칼럼은 국제 해저케이블 육양국이 동남권에 몰려 있고 통신 접속점은 수도권에 있다고 적는다. 지방 단지는 회선 길까지 계약해야 한다.",
      mentions: ["통신", "수도권"],
    },
    {
      label: "물·장비",
      title: "물은 자료가 얇고 장비는 발표가 섞인다",
      subtitle: "확인된 만큼만",
      diagram: {
        nodes: [CENTER, GRID, LINE, PERMIT, TELECOM, GPU, WATER],
        edges: [{ from: "grid", to: "center" }, { from: "line", to: "center" }, { from: "permit", to: "grid", dir: "none" }, { from: "telecom", to: "line", dir: "none" }],
        highlight: ["gpu", "water"],
      },
      takeaway: "**냉각·물**은 자료가 얇고 **장비**는 발표다",
      narration: "냉각·물 문은 국내 통계를 확인하지 못했고, 장비 문의 GPU 26만 장은 공급자와 납품 일정이 빠진 확보 발표다.",
      mentions: ["냉각·물", "장비", "26만 장"],
    },
  ],
};

const BLOCKED = wide("blocked", "막힌 문", "전기·평가", 0, "warn");
const MOVE = box("move", "비수도권", "착공", 0, 1, "accent");
const BUY = box("buy", "자산 거래", "전기·인허가 포함", 1, 1, "accent");
const COST = box("cost", "새로 지는 문", "통신·인력", 0, 2, "warn");
const LAW = box("law", "특별법", "2027-03-10", 1, 2, "store");
const FEE = box("fee", "지역요금제", "2027-04-01", 1, 3, "store");

export const DC_MAP_RESPONSE_SHORT: ShortExplainerSpec = {
  id: "dc-map-response",
  tag: "문 여는 법",
  question: "막히면 어떻게 할까?",
  scenes: [
    {
      label: "옮기기",
      title: "문이 열린 곳으로 옮긴다",
      subtitle: "비수도권 산업단지·간척지",
      diagram: { nodes: [BLOCKED, MOVE], edges: [{ from: "blocked", to: "move" }], pulses: [{ from: "blocked", to: "move", kind: "request" }], highlight: ["move"] },
      takeaway: "사업자는 **비수도권**에서 착공한다",
      narration: "막힌 문을 피해 사업자는 비수도권 산업단지와 간척지에서 착공한다. 울산, 포항, 해남, 동해가 예다.",
      mentions: ["막힌 문", "비수도권", "착공"],
    },
    {
      label: "사기",
      title: "이미 열린 자산을 사고판다",
      subtitle: "전기와 인허가를 받아 둔 부지",
      diagram: { nodes: [BLOCKED, MOVE, BUY], edges: [{ from: "blocked", to: "move" }, { from: "blocked", to: "buy" }], highlight: ["buy"] },
      takeaway: "열린 전기는 **자산 거래** 대상이다",
      narration: "이미 열린 전기와 인허가에는 값이 붙는다. 한 시장 보고서는 안산 사례의 자산 거래에 그 프리미엄이 들었다고 적는다.",
      mentions: ["자산 거래", "전기", "인허가"],
    },
    {
      label: "대가",
      title: "옮기면 다른 문을 새로 진다",
      subtitle: "전기 문을 피한 값",
      diagram: { nodes: [BLOCKED, MOVE, BUY, COST], edges: [{ from: "blocked", to: "move" }, { from: "blocked", to: "buy" }, { from: "move", to: "cost" }], highlight: ["cost"] },
      takeaway: "옮기면 **새로 지는 문**이 생긴다",
      narration: "비수도권에 가면 통신과 인력이 새로 지는 문이 된다. 한국은행 강원본부는 강원의 가장 큰 약점으로 전문 인력을 꼽았다.",
      mentions: ["새로 지는 문", "통신", "인력"],
    },
    {
      label: "제도",
      title: "규칙을 바꾸는 쪽은 아직 시행 전이다",
      subtitle: "특별법과 지역요금제",
      diagram: {
        nodes: [BLOCKED, MOVE, BUY, COST, LAW, FEE],
        edges: [{ from: "blocked", to: "move" }, { from: "blocked", to: "buy" }, { from: "move", to: "cost" }, { from: "buy", to: "law", dir: "none", dashed: true }],
        highlight: ["law", "fee"],
      },
      takeaway: "**특별법**과 **지역요금제**는 2027년부터다",
      narration: "특별법은 2027년 3월 10일, 산업용 지역요금제는 2027년 4월 1일 시행 예정이다. 2026년 12월에는 둘 다 시행 전이다.",
      mentions: ["특별법", "지역요금제"],
    },
  ],
};

const S1 = box("say", "발표", "계획 공개", 0, 0, "accent");
const S2 = box("permit", "인허가", "허락을 받음", 1, 0, "accent");
const S3 = box("start", "착공", "행사일 수 있음", 1, 1, "accent");
const S4 = box("done", "준공", "건물이 끝남", 0, 1, "accent");
const S5 = box("run", "가동", "서버가 돎", 0, 2, "accent");
const LAWDATE = box("law", "공포≠시행", "날짜 둘", 1, 2, "warn");

export const DC_MAP_STATUS_SHORT: ShortExplainerSpec = {
  id: "dc-map-status",
  tag: "기사 읽기",
  question: "그 센터는 어디까지 왔나?",
  scenes: [
    {
      label: "발표",
      title: "발표는 아직 땅과 전기가 없을 수 있다",
      subtitle: "MOU·의향서·계획 공개",
      diagram: { nodes: [S1], marks: [{ x: 144, y: 230, text: "상태를 다섯 칸으로 읽기", anchor: "middle", tone: "muted" }], highlight: ["say"] },
      takeaway: "**발표**는 확정이 아닐 수 있다",
      narration: "발표는 MOU나 의향서, 계획 공개다. 땅과 전기가 정해지지 않은 상태일 수 있다.",
      mentions: ["발표"],
    },
    {
      label: "인허가",
      title: "인허가는 허락을 받은 상태다",
      subtitle: "건축허가나 평가 통과",
      diagram: { nodes: [S1, S2], edges: [{ from: "say", to: "permit" }], marks: [{ x: 144, y: 230, text: "착공은 2027-03 예정", anchor: "middle", tone: "muted" }], highlight: ["permit"] },
      takeaway: "**인허가**는 착공 전일 수 있다",
      narration: "인허가는 건축허가나 평가 통과 같은 허락이다. 새만금 165MW는 2026-12-23 건축허가를 받았고 착공은 2027-03 예정이다.",
      mentions: ["인허가", "착공"],
    },
    {
      label: "착공",
      title: "착공식은 행사 날짜일 수 있다",
      subtitle: "공정은 따로 확인",
      diagram: { nodes: [S1, S2, S3], edges: [{ from: "say", to: "permit" }, { from: "permit", to: "start" }], highlight: ["start"] },
      takeaway: "**착공**은 공정을 따로 확인한다",
      narration: "착공은 착공식이나 착공 신고를 가리킨다. 해남은 2026-08-03 착공식을 했고 전기 사용은 신청 상태라고 보도됐다.",
      mentions: ["착공"],
    },
    {
      label: "준공",
      title: "준공은 전기 계약과 별개다",
      subtitle: "건물이 끝난 상태",
      diagram: { nodes: [S1, S2, S3, S4], edges: [{ from: "say", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "done" }], highlight: ["done"] },
      takeaway: "**준공**해도 전기 계약은 별개다",
      narration: "준공은 건물이 끝난 상태다. 하남 센터는 2023-11-28 준공에 목표 IT 부하 25.44MW, 계약 전력 40MW를 함께 적었다.",
      mentions: ["준공"],
    },
    {
      label: "가동",
      title: "고객 서버가 돌아야 가동이다",
      subtitle: "마지막 상태",
      diagram: { nodes: [S1, S2, S3, S4, S5], edges: [{ from: "say", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "done" }, { from: "done", to: "run" }], highlight: ["run"] },
      takeaway: "**가동**은 고객 서버가 실제로 도는 상태다",
      narration: "가동은 고객 서버가 실제로 도는 상태다. KT 가산 센터는 2025-11 개소에 운영 용량 152MW라고 보도됐다.",
      mentions: ["가동"],
    },
    {
      label: "시행",
      title: "법은 공포일과 시행일이 따로다",
      subtitle: "시행 전에는 적용되지 않음",
      diagram: { nodes: [S1, S2, S3, S4, S5, LAWDATE], edges: [{ from: "say", to: "permit" }, { from: "permit", to: "start" }, { from: "start", to: "done" }, { from: "done", to: "run" }], highlight: ["law"] },
      takeaway: "**공포≠시행**, 시행일을 붙여 읽는다",
      narration: "공포≠시행이다. 공포된 법도 시행일 전에는 면제나 요금 인하를 적용받지 못하므로 시행 날짜를 붙여 읽는다.",
      mentions: ["공포≠시행", "시행"],
    },
  ],
};

const START = wide("map", "이 지도", "문마다 한 편", 0, "accent");
const F = box("floor", "바닥 글", "하중 계산", 0, 1);
const W = box("liquid", "수냉 글", "배관·층고", 1, 1);
const G = box("grid", "심사 글", "평가와 일정", 0, 2);
const CK = box("check", "점검표 글", "세 편을 묶음", 1, 2);

export const DC_MAP_ORDER_SHORT: ShortExplainerSpec = {
  id: "dc-map-order",
  tag: "읽는 순서",
  question: "다음은 무엇을 읽을까?",
  scenes: [
    {
      label: "바닥",
      title: "건물 안의 바닥부터 읽는다",
      subtitle: "1.5톤 랙 계산",
      diagram: { nodes: [START, F], edges: [{ from: "map", to: "floor" }], highlight: ["floor"] },
      takeaway: "먼저 **바닥 글**로 하중을 잰다",
      narration: "이 지도 다음에는 바닥 글에서 설계 활하중과 1.5톤 랙의 하중을 계산한다.",
      mentions: ["이 지도", "바닥 글", "하중"],
    },
    {
      label: "수냉",
      title: "배관과 층고를 본다",
      subtitle: "개조가 어려운 이유",
      diagram: { nodes: [START, F, W], edges: [{ from: "map", to: "floor" }, { from: "floor", to: "liquid" }], highlight: ["liquid"] },
      takeaway: "**수냉 글**에서 배관과 층고를 본다",
      narration: "수냉 글은 건물이 물길을 받으려면 무엇이 필요한지와 개조가 어려운 이유를 푼다. 배관과 층고가 걸린다.",
      mentions: ["수냉 글", "배관", "층고"],
    },
    {
      label: "심사",
      title: "건물 밖의 심사로 나간다",
      subtitle: "10MW를 넘으면",
      diagram: { nodes: [START, F, W, G], edges: [{ from: "map", to: "floor" }, { from: "floor", to: "liquid" }, { from: "floor", to: "grid" }], highlight: ["grid"] },
      takeaway: "**심사 글**은 평가와 일정을 푼다",
      narration: "심사 글은 10MW를 넘으면 받는 전력계통영향평가와 그 일정을 푼다.",
      mentions: ["심사 글", "평가", "일정"],
    },
    {
      label: "점검표",
      title: "마지막에 물을 것을 점검표로 묶는다",
      subtitle: "센터를 고를 때",
      diagram: { nodes: [START, F, W, G, CK], edges: [{ from: "map", to: "floor" }, { from: "floor", to: "liquid" }, { from: "floor", to: "grid" }, { from: "grid", to: "check" }], highlight: ["check"] },
      takeaway: "**점검표 글**이 앞의 세 편을 묶는다",
      narration: "점검표 글은 AI 랙을 넣을 센터를 고를 때 물을 것을 모아 앞의 세 편을 묶는다.",
      mentions: ["점검표 글", "세 편"],
    },
  ],
};
