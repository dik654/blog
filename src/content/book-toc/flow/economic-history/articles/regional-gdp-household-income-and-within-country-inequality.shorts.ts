// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/regional-gdp-household-income-and-within-country-inequality.
 * 장 그림(10장 통계 속 몫)의 "주민의 소득" 칸(222,99)을 확대한다. 주인공은 "기록 한 줄"(왼쪽 위).
 * 180·120·1.8·0.6·1.2·0.9는 글의 설명용 가정이다.
 */
const ZOOM = { path: ["3권 경제사", "통계 속 몫", "주민의 소득"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REC = (role: string) => N("record", "기록 한 줄", role, 0, 0, "accent");

function draw(nodes: ShortNode[], edges: NonNullable<ShortDiagram["edges"]>, highlight: string[], marks?: ShortDiagram["marks"]): ShortDiagram {
  return { nodes, edges, highlight, zoom: ZOOM, ...(marks ? { marks } : {}) };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-reg-art",
  tag: "주민의 소득",
  question: "생산 3배면 소득도 3배?",
  scenes: [
    {
      label: "질문",
      title: "생산 1.8과 주민소득 1.2는 다른 숫자다",
      subtitle: "1절 · 두 지표 (가정)",
      diagram: draw(
        [REC("1인당 생산 1.8"), N("income", "주민소득", "1인당 1.2", 1, 0, "store")],
        [{ from: "record", to: "income", dashed: true, dir: "none" }],
        ["record", "income"],
        [{ x: 144, y: 99, text: "같은 도시, 다른 두 숫자", anchor: "middle" }],
      ),
      takeaway: "도시의 **1인당 생산 1.8**은 **주민소득** 1.2와 다르다",
      narration: "(가정) 도시의 1인당 생산은 1.8인데 같은 도시의 1인당 주민소득은 1.2다. 기록 한 줄에 적힌 생산이 모두 그곳 주민의 것은 아니다.",
      mentions: ["1인당 생산 1.8", "주민소득", "기록 한 줄"],
    },
    {
      label: "나누기",
      title: "일한 곳과 사는 곳을 따로 적는다",
      subtitle: "2절 · 장소·소유·이전",
      diagram: draw(
        [REC("생산 180"), N("work", "일한 곳", "지역 GDP", 0, 1), N("home", "사는 곳", "소득이 잡힘", 1, 1, "store")],
        [{ from: "record", to: "work" }, { from: "work", to: "home", dashed: true, dir: "none" }],
        ["work", "home"],
        [{ x: 144, y: 138, text: "기업 소유·세금·이전도 따로", anchor: "middle" }],
      ),
      takeaway: "생산은 **일한 곳**, 소득은 **사는 곳**에 적힌다",
      narration: "지역 GDP는 일한 곳의 생산을 세고 가계소득은 사는 곳의 주민을 따라간다. 기업 소유·세금·이전도 따로 본다.",
      mentions: ["일한 곳", "사는 곳", "기업 소유"],
    },
    {
      label: "계산",
      title: "생산 격차 3배, 소득 격차 약 1.33배",
      subtitle: "3절 · 두 지역 (가정)",
      diagram: draw(
        [REC("두 지역 장부"), N("gdp", "생산 격차", "1.8÷0.6=3", 0, 1), N("disp", "소득 격차", "약 1.33배", 1, 1, "store")],
        [{ from: "record", to: "gdp" }, { from: "gdp", to: "disp", dashed: true, dir: "none" }],
        ["gdp", "disp"],
        [{ x: 144, y: 138, text: "1인당 처분가능소득 기준", anchor: "middle" }],
      ),
      takeaway: "**생산 격차**는 3배, **소득 격차**는 약 1.33배다",
      narration: "(가정) 1인당 생산은 1.8과 0.6이라 생산 격차가 3배다. 1인당 처분가능소득은 1.2와 0.9여서 소득 격차는 약 1.33배에 그친다.",
      mentions: ["생산 격차", "소득 격차", "약 1.33배"],
    },
    {
      label: "측정 도구",
      title: "나라 합계를 지역과 집단으로 나눈다",
      subtitle: "4절 · 계정의 확장",
      diagram: draw(
        [REC("나라 합계"), N("regional", "지역계정", "지역에 배분", 1, 0), N("dist", "분포계정", "집단별 몫", 1, 1, "store")],
        [{ from: "record", to: "regional" }, { from: "regional", to: "dist" }],
        ["regional", "dist"],
      ),
      takeaway: "**지역계정**과 **분포계정**은 합계를 더 잘게 나눈다",
      narration: "국민계정의 나라 합계를 지역계정은 지역에 배분하고, 분포계정은 소득·부·지역 집단의 몫으로 나누려 한다. 그 사이를 가계조사와 행정자료가 받친다.",
      mentions: ["지역계정", "분포계정", "나라 합계"],
    },
    {
      label: "누구 몫",
      title: "생산이 늘어도 주민의 몫은 따로 묻는다",
      subtitle: "5절 · 통근·주거비·이전",
      diagram: draw(
        [REC("공장의 생산"), N("leak", "통근·주주", "밖으로 가는 몫", 1, 0, "warn"), N("transfer", "이전소득", "감소를 덜어 줌", 1, 1, "store")],
        [{ from: "record", to: "leak" }, { from: "transfer", to: "record", dashed: true }],
        ["leak", "transfer"],
      ),
      takeaway: "**통근·주주** 몫이 빠지고 **이전소득**이 감소를 덜 수 있다",
      narration: "공장의 생산이 늘어도 통근·주주에게 가는 몫과 높은 주거비를 빼면 주민의 몫은 달라 보인다. 쇠퇴 지역은 이전소득 덕에 생활소득이 덜 줄 수 있다.",
      mentions: ["통근·주주", "이전소득", "공장의 생산"],
    },
    {
      label: "이름",
      title: "지역 GDP, 처분가능소득, 경계 효과",
      subtitle: "6절 · 세 도구",
      diagram: draw(
        [REC("이름 붙이기"), N("grdp", "지역 GDP", "생산 지표", 0, 1), N("ydisp", "처분가능소득", "거주 지표", 1, 1, "store")],
        [{ from: "record", to: "grdp" }, { from: "grdp", to: "ydisp", dashed: true, dir: "none" }],
        ["grdp", "ydisp"],
        [{ x: 144, y: 138, text: "둘이 갈리는 곳: 경계 효과", anchor: "middle", tone: "warn" }],
      ),
      takeaway: "**지역 GDP**와 **처분가능소득** 사이에 **경계 효과**가 있다",
      narration: "지역 GDP는 생산 지표이고 지역 가계 처분가능소득은 거주 지표다. 통근이나 본사 위치 때문에 지표가 생활권과 다르게 보이면 경계 효과라고 부른다.",
      mentions: ["지역 GDP", "처분가능소득", "경계 효과"],
    },
    {
      label: "경로",
      title: "생산 180이 주민소득 120이 되는 길",
      subtitle: "7절 · 가계 장부 (가정)",
      diagram: draw(
        [REC("생산 180"), N("flow", "세금·이전", "빼고 더함", 1, 0), N("income", "주민소득", "120÷100=1.2", 1, 1, "store")],
        [{ from: "record", to: "flow" }, { from: "flow", to: "income" }],
        ["flow", "income"],
        [{ x: 66, y: 99, text: "임금·이익 이동", anchor: "middle" }],
      ),
      takeaway: "**세금·이전**까지 거친 **주민소득** 120을 100명으로 나눈다",
      narration: "(가정) 생산 180에서 임금·이익이 경계를 넘어 나가고 들어온 뒤 세금·이전을 거치면 주민소득 120이 남는다. 1인당 1.2다.",
      mentions: ["세금·이전", "주민소득", "임금·이익"],
    },
    {
      label: "원자료",
      title: "Eurostat은 생산 장소를 센다",
      subtitle: "8절 · 작성 규칙과 한계",
      diagram: draw(
        [REC("지역 부가가치"), N("eurostat", "Eurostat", "생산 단위 합산", 1, 0), N("ppp", "국가 PPP", "지역 물가 아님", 1, 1, "warn")],
        [{ from: "record", to: "eurostat" }, { from: "eurostat", to: "ppp" }],
        ["eurostat", "ppp"],
      ),
      takeaway: "**Eurostat**의 PPS 환산에는 **국가 PPP**를 쓴다",
      narration: "Eurostat은 지역 부가가치를 생산 단위에서 센다. 구매력 환산에는 지역 물가가 아닌 국가 PPP를 써서 지역 생활비 차이는 남는다.",
      mentions: ["Eurostat", "국가 PPP", "지역 부가가치"],
    },
    {
      label: "경고",
      title: "1인당 GDP가 크게 보이는 두 원인",
      subtitle: "9절 · Eurostat 2026",
      diagram: draw(
        [REC("1인당 GDP"), N("mne", "다국적기업", "자산 소재", 1, 0, "warn"), N("border", "국경 통근", "인구에서 빠짐", 1, 1, "warn")],
        [{ from: "mne", to: "record" }, { from: "border", to: "record" }],
        ["mne", "border"],
      ),
      takeaway: "**다국적기업**과 **국경 통근**이 1인당 GDP를 키울 수 있다",
      narration: "다국적기업의 자산 소재는 생산을 크게 잡히게 하고, 국경 통근자는 생산에는 들어가지만 거주 인구에는 빠진다. 그래서 1인당 GDP가 커질 수 있다.",
      mentions: ["다국적기업", "국경 통근", "1인당 GDP"],
    },
    {
      label: "한계",
      title: "다른 지역에 같은 해상도로 옮기지 않는다",
      subtitle: "10절 · NUTS 밖",
      diagram: draw(
        [REC("1.8·0.6 (가정)"), N("informal", "비공식 경제", "덜 포착될 수", 1, 0, "warn"), N("sample", "넓은 구역", "내부가 안 보임", 1, 1, "warn")],
        [{ from: "record", to: "informal", dashed: true, dir: "none" }, { from: "informal", to: "sample", dashed: true, dir: "none" }],
        ["informal", "sample"],
      ),
      takeaway: "**비공식 경제**와 **넓은 구역**은 차이를 가린다",
      narration: "비공식 경제가 큰 곳은 사업·세금 기록이 생활을 덜 담을 수 있고, 넓은 구역이나 작은 표본은 내부 격차를 가린다. 1.8·0.6은 가정이다.",
      mentions: ["비공식 경제", "넓은 구역", "1.8·0.6"],
    },
  ],
};
