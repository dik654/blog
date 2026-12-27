import type { ShortExplainerSpec, ShortNode, ShortScene, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. 숫자와 연대는 본문의 설명용 가정·출처 값 그대로다. */
type Box = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone];
type Link = readonly [from: string, to: string];

/** 앞 장면에 없던 상자를 이번 장면의 강조로 삼는다. */
function flow(
  tag: string,
  question: string,
  scenes: readonly (readonly [label: string, title: string, subtitle: string, boxes: readonly Box[], links: readonly Link[], takeaway: string, narration: string, mentions: readonly string[]])[],
): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: scenes.map(([label, title, subtitle, boxes, links, takeaway, narration, mentions], index): ShortScene => {
      const before = new Map((index ? scenes[index - 1][3] : []).map((box) => [box[0], box[2]]));
      const fresh = boxes.filter((box) => box[0] !== "record" && before.get(box[0]) !== box[2]).map((box) => box[0]);
      const nodes = boxes.map(([nodeId, name, role, col, row, tone]): ShortNode => ({
        id: nodeId, label: name, role, x: C[col], y: R[row], tone: tone ?? (fresh.includes(nodeId) ? "accent" : "base"),
      }));
      const last = links.at(-1);
      return {
        label, title, subtitle,
        diagram: {
          nodes,
          edges: links.map(([from, to]) => ({ from, to })),
          pulses: last ? [{ from: last[0], to: last[1], kind: "payload" }] : [],
          highlight: fresh.length ? fresh : ["record"],
        },
        takeaway, narration, mentions,
      };
    }),
  };
}

const rec = (role: string): Box => ["record", "기록 한 줄", role, 0, 0, "accent"];

const duty: Box = ["duty", "의무 장부", "잔여 20", 0, 1];
const market: Box = ["market", "시장 장부", "잔여 15", 1, 0];
const law: Box = ["law", "법적 변화", "의무 폐지", 1, 1];
export const OVERVIEW_SPEC: ShortExplainerSpec = { id: "hi-eu-over", ...flow("1절 남는 몫", "남는 몫은 왜 달랐나?", [
  ["의무", "수확에서 의무를 뺀다", "(가정) 수확 100", [rec("수확 100"), duty], [["record", "duty"]],
    "**의무 장부**에는 20이 남는다", "(가정) 수확 100에서 영주 의무 30, 국가 세금 10, 종자와 생계 40을 빼면 의무 장부의 잔여는 20이다.", ["의무 장부", "수확 100"]],
  ["시장", "생산이 늘어도 덜 남는다", "(가정) 생산 110", [rec("생산 110"), duty, market], [["record", "duty"], ["record", "market"]],
    "**시장 장부**에는 15만 남는다", "(가정) 임대료 25, 세금 15, 시장용 투입 20, 생계 35가 들면 생산 110에서도 시장 장부의 잔여는 15에 그친다.", ["시장 장부", "생산 110"]],
  ["구분", "법의 변화와 생활 몫은 다르다", "설명용 장부", [rec("생산 110"), duty, market, law], [["record", "duty"], ["record", "market"], ["law", "market"]],
    "**법적 변화**만으로 생활 몫은 모른다", "농노 의무가 사라지는 법적 변화가 있어도 현금 부담과 시장 위험까지 줄었다고 볼 수는 없다.", ["법적 변화"]],
]) };

const rural: Box = ["rural", "농촌", "노동·현물·돈", 0, 1];
const town: Box = ["town", "도시", "길드·자치", 1, 1];
const crown: Box = ["crown", "군주·의회", "전쟁 비용", 0, 2];
const works: Box = ["works", "산업 자본", "시점이 다름", 1, 2];
export const BOX_SPEC: ShortExplainerSpec = { id: "hi-eu-box", ...flow("2절 네 칸", "유럽을 어떻게 나눌까?", [
  ["농촌·도시", "농촌과 도시의 규칙", "첫 두 칸", [rec("네 칸으로 봄"), rural, town], [["record", "rural"], ["rural", "town"]],
    "**농촌**과 **도시**의 규칙은 다르다", "농촌에서는 토지 사용권과 의무가 지역마다 달랐고, 도시에서는 길드와 상인, 자치정부가 거래 규칙을 정했다.", ["농촌", "도시"]],
  ["전쟁 세금", "전쟁 비용을 마련한다", "셋째 칸", [rec("네 칸으로 봄"), rural, town, crown], [["record", "rural"], ["rural", "town"], ["town", "crown"]],
    "**군주·의회**가 전쟁 비용을 나눈다", "군주·의회는 전쟁 비용을 세금과 차입, 화폐로 나눠 마련했다.", ["군주·의회", "전쟁 비용"]],
  ["산업", "산업의 시점은 제각각", "넷째 칸", [rec("네 칸으로 봄"), rural, town, crown, works], [["record", "rural"], ["rural", "town"], ["town", "crown"], ["crown", "works"]],
    "**산업 자본**의 시점은 나라마다 달랐다", "석탄·항구·기술과 금융은 산업 자본이 자리 잡는 곳을 바꿨지만 그 시점은 지역마다 달랐다.", ["산업 자본"]],
]) };

const states: Box = ["states", "여러 국가", "세원 경쟁", 0, 1];
const industry: Box = ["industry", "산업화", "영국이 먼저", 1, 1];
const war: Box = ["war", "두 세계대전", "계획·복지", 0, 2];
const rome: Box = ["rome", "로마조약", "1958 발효", 1, 2];
export const PICTURE_SPEC: ShortExplainerSpec = { id: "hi-eu-pic", ...flow("4절 겹친 그림", "순서는 하나였을까?", [
  ["경쟁", "겹친 정치 단위의 경쟁", "중세·근세", [rec("겹쳐 보기"), states], [["record", "states"]],
    "**여러 국가**가 세원을 두고 겨뤘다", "왕국과 공국, 도시국가처럼 겹친 여러 국가가 상인·기술자와 세원을 두고 경쟁했다.", ["여러 국가"]],
  ["산업화", "산업화는 시차를 두고 퍼졌다", "영국과 그 뒤", [rec("겹쳐 보기"), states, industry], [["record", "states"], ["states", "industry"]],
    "**산업화**의 시계는 여럿이었다", "산업화는 영국에서 먼저 빨라졌고 다른 지역은 다른 자원과 제도를 가지고 뒤따랐다.", ["산업화"]],
  ["전쟁·통합", "전쟁 뒤에도 비용은 남았다", "20세기", [rec("겹쳐 보기"), states, industry, war, rome], [["record", "states"], ["states", "industry"], ["industry", "war"], ["war", "rome"]],
    "**로마조약**은 1958년에 발효했다", "두 세계대전과 전후 복지를 거친 뒤 1957년에 서명한 로마조약이 1958년에 발효했다. 통합은 장벽을 낮추는 한편 지역 산업의 재편 비용을 남겼다.", ["두 세계대전", "로마조약"]],
]) };

const choice: Box = ["choice", "옮길 선택", "상인·자본", 0, 1];
const reform: Box = ["reform", "개선 압력", "세율·법원", 1, 1];
const cost: Box = ["cost", "전쟁 비용", "징병·부채", 0, 2, "warn"];
const rights: Box = ["rights", "주민 권리", "따로 묻는다", 1, 2];
export const NEED_SPEC: ShortExplainerSpec = { id: "hi-eu-need", ...flow("5절 경쟁의 값", "경쟁은 좋기만 했나?", [
  ["압력", "옮길 곳이 압력이 된다", "경쟁의 한쪽", [rec("경쟁 설명"), choice, reform], [["record", "choice"], ["choice", "reform"]],
    "**옮길 선택**이 압력을 만들 수 있다", "상인과 자본에게 옮길 선택이 있으면 세율·법원·통화를 고치라는 개선 압력이 생길 수 있다.", ["옮길 선택", "개선 압력"]],
  ["전쟁", "같은 경쟁이 전쟁을 낳는다", "경쟁의 다른 쪽", [rec("경쟁 설명"), choice, reform, cost], [["record", "choice"], ["choice", "reform"], ["choice", "cost"]],
    "**전쟁 비용**도 함께 적어야 한다", "전쟁 비용은 징병·약탈·부채·인플레이션으로 돌아왔고 소수자 재산 몰수의 유인도 키웠다.", ["전쟁 비용"]],
  ["권리", "국가의 힘과 권리는 별개", "누가 대표됐나", [rec("경쟁 설명"), choice, reform, cost, rights], [["record", "choice"], ["choice", "reform"], ["choice", "cost"], ["cost", "rights"]],
    "**주민 권리**는 따로 확인한다", "의회가 과세를 통제해도 누가 대표됐고 세금이 누구에게 몰렸는지는 다르다. 주민 권리는 따로 물어야 한다.", ["주민 권리"]],
]) };

const gap: Box = ["gap", "지역차", "이동·지대", 0, 1];
const fiscal: Box = ["fiscal", "재정국가", "세금·국채", 1, 1];
const prussia: Box = ["prussia", "프로이센", "1807 칙령", 0, 2];
const russia: Box = ["russia", "러시아", "1861 선언", 1, 2];
const converge: Box = ["converge", "불균등 수렴", "속도 차이", 0, 3];
export const NAMES_SPEC: ShortExplainerSpec = { id: "hi-eu-names", ...flow("6절 세 이름", "차이를 뭐라 부를까?", [
  ["두 이름", "의무의 차이와 국가의 경쟁", "첫 두 이름", [rec("차이에 이름"), gap, fiscal], [["record", "gap"], ["gap", "fiscal"]],
    "**지역차**와 **재정국가**를 가른다", "농촌 의무의 지역차는 이동 제한과 지대의 차이를, 재정국가 경쟁은 세금·관료·국채가 커진 과정을 가리킨다.", ["지역차", "재정국가"]],
  ["해방", "같은 해방, 다른 조건", "1807년과 1861년", [rec("차이에 이름"), gap, fiscal, prussia, russia], [["record", "gap"], ["gap", "fiscal"], ["gap", "prussia"], ["prussia", "russia"]],
    "**프로이센**과 **러시아**는 조건이 달랐다", "프로이센은 1807년 칙령에서 예속 종료를 정했다. 러시아는 1861년 선언 뒤에도 지주가 땅의 소유권을 유지했다.", ["프로이센", "러시아"]],
  ["수렴", "생산성만 따라잡을 수 있다", "셋째 이름", [rec("차이에 이름"), gap, fiscal, prussia, russia, converge], [["record", "gap"], ["gap", "fiscal"], ["gap", "prussia"], ["prussia", "russia"], ["prussia", "converge"]],
    "**불균등 수렴**은 속도의 차이다", "늦게 산업화한 지역이 생산성을 따라잡아도 소득·자산·고용은 다른 속도로 움직인다. 이것이 불균등 수렴이다.", ["불균등 수렴"]],
]) };

const farm: Box = ["farm", "농가 판매", "세금·임대료", 0, 1];
const state: Box = ["state", "국가 차입", "세원을 담보", 1, 1];
const bank: Box = ["bank", "은행·상인", "자금 배분", 1, 2];
const plant: Box = ["plant", "기업·공장", "투자", 0, 2];
const region: Box = ["region", "밀린 지역", "전환 비용", 0, 3, "warn"];
export const MECHANISM_SPEC: ShortExplainerSpec = { id: "hi-eu-mech", ...flow("7절 현금의 길", "현금은 어디로 갔나?", [
  ["판매", "현금을 내려고 더 판다", "농가에서 국가로", [rec("현금의 길"), farm, state], [["record", "farm"], ["farm", "state"]],
    "**농가 판매**가 현금 흐름을 키운다", "세금과 임대료를 내려는 농가 판매가 늘면 현금 흐름이 커지고, 국가 차입은 세원을 담보로 삼는다.", ["농가 판매", "국가 차입"]],
  ["배분", "국채와 공장 사이의 자금", "은행과 상인", [rec("현금의 길"), farm, state, bank, plant], [["record", "farm"], ["farm", "state"], ["state", "bank"], ["bank", "plant"]],
    "**은행·상인**이 자금을 나눈다", "은행·상인은 국가채권과 기업·공장 사이에서 자금을 배분한다.", ["은행·상인", "기업·공장"]],
  ["비용", "넓어진 시장의 다른 쪽", "철도·관세동맹", [rec("현금의 길"), farm, state, bank, plant, region], [["record", "farm"], ["farm", "state"], ["state", "bank"], ["bank", "plant"], ["plant", "region"]],
    "**밀린 지역**에는 비용이 남는다", "철도와 관세동맹은 시장을 넓히지만 밀린 지역에는 전환 비용이 남는다. 토지 없는 노동자의 생활도 저절로 나아지지 않는다.", ["밀린 지역", "전환 비용"]],
]) };

const course: Box = ["course", "LSE EH314", "강의 범위", 1, 0];
const ask: Box = ["ask", "묻는 것", "봉건제·국가", 1, 1];
const compare: Box = ["compare", "비교", "추방·조세", 1, 2];
const check: Box = ["check", "다시 검증", "원사료·가격", 0, 2];
export const SOURCE_SPEC: ShortExplainerSpec = { id: "hi-eu-src", ...flow("8절 강의 범위", "강의는 무엇을 묻나?", [
  ["질문", "봉건제와 국가를 함께 묻는다", "2026/27", [rec("질문의 범위"), course, ask], [["record", "course"], ["course", "ask"]],
    "**LSE EH314**는 질문을 묶는다", "LSE EH314는 봉건제와 국가 형성, 국가 경쟁과 헌정 변화가 성장에 준 영향을 묻는다.", ["LSE EH314"]],
  ["비교", "여러 제도를 견준다", "추방에서 조세까지", [rec("질문의 범위"), course, ask, compare], [["record", "course"], ["course", "ask"], ["ask", "compare"]],
    "**비교** 대상은 하나가 아니다", "이어서 소수자 추방과 중상주의, 화폐가치 저하와 조세 방식을 비교한다.", ["비교"]],
  ["한계", "강의 범위는 증명이 아니다", "원사료로 확인", [rec("질문의 범위"), course, ask, compare, check], [["record", "course"], ["course", "ask"], ["ask", "compare"], ["compare", "check"]],
    "효과는 **다시 검증**해야 한다", "강의계획은 효과를 직접 잰 연구가 아니다. 원사료와 가격·임금·세금 자료로 다시 검증해야 한다.", ["다시 검증"]],
]) };

const money: Box = ["money", "LSE EH204", "800년~현대", 1, 0];
const five: Box = ["five", "여섯 나라", "영국~미국", 1, 1];
const invest: Box = ["invest", "장기 투자", "돕는다", 0, 2];
const loss: Box = ["loss", "손실 전파", "국채·은행", 1, 2, "warn"];
const guard: Box = ["guard", "누가 보호", "예금·납세자", 0, 3];
export const COMPARE_SPEC: ShortExplainerSpec = { id: "hi-eu-comp", ...flow("9절 금융의 길", "금융의 길은 하나인가?", [
  ["범위", "여러 나라를 나란히", "영국·스페인 등", [rec("금융 비교"), money, five], [["record", "money"], ["money", "five"]],
    "**여섯 나라**의 길을 견준다", "LSE EH204는 800년부터 현대까지를 영국·스페인·이탈리아·프랑스·독일과 미국, 여섯 나라에서 비교한다.", ["LSE EH204", "여섯 나라"]],
  ["양면", "깊은 시장의 두 얼굴", "투자와 손실", [rec("금융 비교"), money, five, invest, loss], [["record", "money"], ["money", "five"], ["five", "invest"], ["five", "loss"]],
    "**장기 투자**와 **손실 전파**가 함께 있다", "깊은 금융시장은 장기 투자를 돕지만 전쟁국채와 은행위기의 손실 전파도 일어날 수 있다.", ["장기 투자", "손실 전파"]],
  ["보호", "규모와 보호는 다른 값", "채무자까지", [rec("금융 비교"), money, five, invest, loss, guard], [["record", "money"], ["money", "five"], ["five", "invest"], ["five", "loss"], ["invest", "guard"]],
    "**누가 보호**받았는지 따로 본다", "시장이 커졌다는 사실만으로는 채무자·예금자·납세자 가운데 누가 보호받았는지 알 수 없다.", ["누가 보호"]],
]) };

const border: Box = ["border", "옛 경계", "제국·민족국", 0, 1];
const people: Box = ["people", "다른 권리", "소수자·식민", 1, 1];
const average: Box = ["average", "평균 하나", "차이를 가림", 0, 2, "warn"];
const village: Box = ["village", "마을 자료", "장부·법원", 1, 2];
export const LIMITS_SPEC: ShortExplainerSpec = { id: "hi-eu-limit", ...flow("10절 남는 차이", "평균 하나면 될까?", [
  ["경계", "오늘의 국경과 다르다", "제국과 권리", [rec("비교의 한계"), border, people], [["record", "border"], ["border", "people"]],
    "**옛 경계**와 권리를 확인한다", "제국과 민족국가의 옛 경계는 오늘의 나라와 달랐고, 소수자와 식민지 주민은 다른 권리를 가졌다.", ["옛 경계", "다른 권리"]],
  ["평균", "평균 하나는 차이를 가린다", "동서·남북", [rec("비교의 한계"), border, people, average], [["record", "border"], ["border", "people"], ["border", "average"]],
    "**평균 하나**로 닫지 않는다", "동서·남북·도시농촌의 차이는 평균 하나에 담기지 않는다.", ["평균 하나"]],
  ["자료", "여러 자료를 겹쳐 본다", "장부와 법원 기록", [rec("비교의 한계"), border, people, average, village], [["record", "border"], ["border", "people"], ["border", "average"], ["average", "village"]],
    "**마을 자료**로 생활을 확인한다", "마을 자료인 장부·법원 기록에 가격·신장·사망·이주 자료를 더해야 생산 증가와 생활 변화를 가를 수 있다.", ["마을 자료", "장부·법원"]],
]) };
