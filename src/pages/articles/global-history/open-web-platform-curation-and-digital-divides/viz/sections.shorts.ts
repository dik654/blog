/** 절 머리 흐름 그림. 100·20·5·40은 글의 설명용 가정이고, 연대·수치는 본문 값 그대로다. */
import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 상자를 읽는 순서대로 지그재그로 놓는다. */
const CELLS = [[0, 0], [1, 0], [1, 1], [0, 1]] as const;
type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];
type Text = Omit<ShortScene, "diagram"> & { count: number; fresh: number };

/** 네 상자를 늘 두고, 아직 말하지 않은 상자는 흐리게 둔다. links는 상자 번호 쌍, count까지가 읽은 상자다. */
function steps(boxes: readonly Box[], links: readonly (readonly [number, number])[], scenes: readonly Text[]): ShortScene[] {
  return scenes.map(({ count, fresh, ...text }) => {
    const diagram: ShortDiagram = {
      nodes: boxes.map(([id, label, role, tone], i) => ({ id, label, role, x: C[CELLS[i][0]], y: R[CELLS[i][1]], tone: i >= count ? "muted" : (tone ?? (i >= count - fresh ? "accent" : "base")) })),
      edges: links.map(([from, to]) => ({ from: boxes[from][0], to: boxes[to][0], dashed: from >= count || to >= count })),
      highlight: boxes.slice(count - fresh, count).map(([id]) => id),
    };
    return { ...text, diagram };
  });
}

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-ow-over",
  tag: "발행과 발견",
  question: "올리면 보일까?",
  scenes: steps([
  ["link", "링크", "문서를 잇는다"], ["put", "발행", "누구나 올린다"],
  ["sort", "플랫폼", "순서를 정한다"], ["find", "발견", "보일 가능성"],
], [[0, 1], [1, 2], [2, 3]], [
  { count: 2, fresh: 2, label: "연결", title: "1990년대의 웹은 문서를 이었다", subtitle: "링크와 발행", takeaway: "**링크**로 이은 웹에서 **발행**의 길이 넓어졌다", narration: "서로 다른 컴퓨터의 문서를 링크로 이었고, 표준에 맞는 페이지를 만드는 발행이 퍼졌다.", mentions: ["링크", "발행"] },
  { count: 3, fresh: 1, label: "정렬", title: "플랫폼이 정보를 줄 세웠다", subtitle: "그 뒤의 검색·동영상", takeaway: "**플랫폼**이 올라온 글의 순서를 정한다", narration: "그 뒤 검색·사회관계망·동영상 플랫폼이 엄청난 양의 정보를 정렬했다.", mentions: ["플랫폼", "순서"] },
  { count: 4, fresh: 1, label: "갈라짐", title: "권한과 발견 가능성이 갈라졌다", subtitle: "이 글의 질문", takeaway: "**발행**할 수 있어도 **발견**은 따로다", narration: "올릴 권한이 있다고 실제로 발견되는 것은 아니다. 발행과 발견을 따로 센다.", mentions: ["발행", "발견"] },
  ]),
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-ow-pic",
  tag: "연결과 접근",
  question: "이어지면 평등할까?",
  scenes: steps([
  ["std", "공개 표준", "누구나 읽는다"], ["need", "접속 조건", "기기·요금·언어"],
  ["gain", "넓은 만남", "국경 밖 지식"], ["harm", "빠른 확산", "감시·허위정보", "warn"],
], [[0, 1], [1, 2]], [
  { count: 2, fresh: 2, label: "조건", title: "표준이 열려도 조건이 필요하다", subtitle: "접근의 평등", takeaway: "**공개 표준**만으로는 **접속 조건**이 채워지지 않는다", narration: "공개 표준이 있어도 기기·요금·언어 같은 접속 조건이 없으면 쓸 수 없다.", mentions: ["공개 표준", "접속 조건"] },
  { count: 3, fresh: 1, label: "만남", title: "연결된 사람은 밖을 만난다", subtitle: "연결의 확대", takeaway: "연결은 **넓은 만남**을 열어 준다", narration: "연결된 사람은 국경 밖 지식과 사람을 만나는 넓은 만남을 얻는다.", mentions: ["넓은 만남", "국경 밖 지식"] },
  { count: 4, fresh: 1, label: "피해", title: "같은 구조로 피해도 퍼진다", subtitle: "다른 면", takeaway: "**빠른 확산**은 감시와 허위정보에도 적용된다", narration: "같은 구조의 빠른 확산이 감시·괴롭힘·허위정보도 옮긴다. 연결의 수를 효용으로 셀 수 없다.", mentions: ["빠른 확산", "허위정보"] },
  ]),
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-ow-need",
  tag: "희소한 주의",
  question: "순서는 누가 정할까?",
  scenes: steps([
  ["many", "게시물", "다 읽지 못한다"], ["rank", "순위", "보일 차례"],
  ["rule", "규칙", "국가·플랫폼"], ["check", "견제", "기준·이의 제기"],
], [[0, 1], [1, 2], [2, 3]], [
  { count: 2, fresh: 2, label: "순위", title: "다 읽을 수 없어 순위를 매긴다", subtitle: "주의의 희소함", takeaway: "**게시물**이 넘치면 **순위**가 필요하다", narration: "모든 게시물을 읽을 수 없으니 검색어와 친구 관계 등을 써서 순위를 정한다.", mentions: ["게시물", "순위"] },
  { count: 3, fresh: 1, label: "규칙", title: "국가와 플랫폼의 규칙이 끼어든다", subtitle: "두 쪽의 위험", takeaway: "어느 쪽 **규칙**도 저절로 옳지는 않다", narration: "국가 규제는 지나치게 막을 수 있고, 플랫폼 규칙은 불투명하면 오류를 고치기 어렵다.", mentions: ["규칙", "국가", "플랫폼"] },
  { count: 4, fresh: 1, label: "견제", title: "공개 기준과 이의 제기가 필요하다", subtitle: "권리 검토", takeaway: "**견제**는 기준을 밝히고 다툴 길을 여는 일이다", narration: "견제 장치로는 공개 기준·이의 제기와 독립 연구, 권리 검토가 중요해진다.", mentions: ["견제", "기준·이의 제기"] },
  ]),
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-ow-name",
  tag: "세 이름",
  question: "무엇을 뭐라 부를까?",
  scenes: steps([
  ["open", "열린 웹 구조", "표준과 링크"], ["algo", "알고리즘 선별", "순서를 정함"],
  ["gap", "디지털 격차", "접근·활용 차이"], ["mid", "중개자", "서버·브라우저"],
], [[0, 1], [1, 2]], [
  { count: 2, fresh: 2, label: "설계", title: "잇는 설계와 고르는 과정", subtitle: "두 이름", takeaway: "**열린 웹 구조**와 **알고리즘 선별**은 다른 일이다", narration: "표준과 링크로 잇는 설계가 열린 웹 구조이고, 순서를 정하는 과정이 알고리즘 선별이다.", mentions: ["열린 웹 구조", "알고리즘 선별"] },
  { count: 3, fresh: 1, label: "격차", title: "접속 여부보다 넓은 차이", subtitle: "세 번째 이름", takeaway: "**디지털 격차**는 접속 뒤의 차이까지 본다", narration: "디지털 격차는 접속 여부뿐 아니라 품질·가격·기기와 접근·활용 차이를 가리킨다.", mentions: ["디지털 격차", "접근·활용 차이"] },
  { count: 4, fresh: 1, label: "경계", title: "열린 구조에도 중개자가 있다", subtitle: "이름의 한계", takeaway: "**중개자**가 있어 열림이 곧 무중개는 아니다", narration: "서버·도메인·브라우저 같은 중개자가 있고, 플랫폼 안에서도 이용자의 선택이 작동한다.", mentions: ["중개자", "서버"] },
  ]),
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-ow-src",
  tag: "CERN의 기록",
  question: "무엇이 공개됐나?",
  scenes: steps([
  ["idea", "1989 제안", "과학자의 공유"], ["free", "1993 공개", "퍼블릭 도메인"],
  ["use", "사용·개선", "누구에게나"], ["now", "지금의 시장", "따로 형성", "muted"],
], [[0, 1], [1, 2]], [
  { count: 2, fresh: 2, label: "두 해", title: "제안과 공개는 다른 해의 일이다", subtitle: "1989년과 1993년", takeaway: "**1989 제안** 뒤에 **1993 공개**가 있었다", narration: "CERN은 1989 제안을 설명하고, 1993 공개로 웹 소프트웨어를 퍼블릭 도메인에 두었다고 적는다.", mentions: ["1989 제안", "1993 공개", "퍼블릭 도메인"] },
  { count: 3, fresh: 1, label: "조건", title: "누구나 쓰고 고칠 수 있게 됐다", subtitle: "확산의 기반", takeaway: "**사용·개선**의 자유가 확산의 중요한 기반이었다", narration: "누구나 사용·개선할 수 있는 조건은 확산의 중요한 기반이었다.", mentions: ["사용·개선"] },
  { count: 4, fresh: 1, label: "경계", title: "오늘의 서비스가 다 열린 것은 아니다", subtitle: "읽을 때의 경계", takeaway: "**지금의 시장**은 그 결정만으로 설명되지 않는다", narration: "지금의 시장과 국가 규칙은 뒤에 서로 다르게 형성됐다. 모든 서비스가 무료라는 뜻은 아니다.", mentions: ["지금의 시장"] },
  ]),
};

export const COMPARE_SPEC: ShortExplainerSpec = {
  id: "hi-ow-cmp",
  tag: "UNESCO 지침",
  question: "무엇을 따져야 하나?",
  scenes: steps([
  ["act", "삭제와 추천", "둘 다 대상"], ["rule", "2023년 지침", "원칙 제시"],
  ["duty", "투명성·책임", "인권·위험 점검"], ["proof", "실제 효과", "따로 검증", "warn"],
], [[0, 1], [1, 2]], [
  { count: 2, fresh: 2, label: "대상", title: "지우는 일만 문제가 아니다", subtitle: "선별도 대상", takeaway: "**삭제와 추천**이 모두 **2023년 지침**의 대상이다", narration: "UNESCO의 2023년 지침은 삭제와 추천을 아우르는 조정·선별 원칙을 제시한다.", mentions: ["삭제와 추천", "2023년 지침"] },
  { count: 3, fresh: 1, label: "원칙", title: "투명성과 책임을 함께 묻는다", subtitle: "지침의 항목", takeaway: "**투명성·책임**과 이의 제기 길을 살핀다", narration: "지침은 인권·투명성·책임과 위험 점검을 다룬다. 결정에 이의를 제기할 길도 살펴야 한다.", mentions: ["투명성·책임", "위험 점검"] },
  { count: 4, fresh: 1, label: "검증", title: "원칙이 결과를 보증하지는 않는다", subtitle: "지침의 경계", takeaway: "**실제 효과**는 법·판례·경험으로 확인한다", narration: "지침은 법률이 아니다. 실제 효과는 법과 판례, 플랫폼 자료, 영향받은 집단의 경험으로 검증한다.", mentions: ["실제 효과"] },
  ]),
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-ow-lim",
  tag: "남는 차이",
  question: "다 연결된 세계일까?",
  scenes: steps([
  ["on", "온라인", "약 60억 명"], ["off", "오프라인", "22억 명", "warn"],
  ["vary", "다른 조건", "나라마다 다름"], ["act", "이용자", "거부·우회"],
], [[0, 2], [2, 3]], [
  { count: 2, fresh: 2, label: "추계", title: "오프라인인 사람이 남아 있다", subtitle: "ITU의 2025년 추계", takeaway: "**온라인** 옆에 **22억 명**의 오프라인이 있다", narration: "ITU는 2025년에 약 60억 명이 온라인, 22억 명이 오프라인이라고 추계했다.", mentions: ["온라인", "22억 명", "오프라인"] },
  { count: 3, fresh: 1, label: "온라인 속", title: "온라인이라도 조건은 다르다", subtitle: "국가별 차이", takeaway: "**다른 조건**은 접속한 사람 사이에도 있다", narration: "접속 뒤에도 다른 조건이 있다. 차단·언어·결제·기기·플랫폼 점유율이 ‘나라마다 다름’을 봐야 한다.", mentions: ["다른 조건", "나라마다 다름"] },
  { count: 4, fresh: 1, label: "이용자", title: "이용자는 받기만 하지 않는다", subtitle: "통제의 한계", takeaway: "**이용자**의 거부·우회는 완전한 통제와 다른 장면이다", narration: "이용자는 정보를 공유하고 거부·우회도 한다. 정보 권력은 크지만 완전한 통제는 아니다.", mentions: ["이용자", "거부·우회"] },
  ]),
};
