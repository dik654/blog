// 장면 1 overview, 장면 2 kinds, 장면 3 notations, 장면 4 tools, 장면 5 regress, 장면 6 backfill, 장면 7 extend, 장면 8 twelve, 장면 9 critique, 장면 10 sources-check, 장면 11 prediction-questions
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { ontoScenes } from "./onto-head-flow-bd19-21.ts";

// 글 머리 큰 그림: ai/ontology-schema-evolution-and-failures. 21장 곁가지(더 읽기), 본편 ontology-identifiers-time-history에서 갈라진다. 값은 모두 글에 있다.
const ZOOM = { path: ["4권 만들기", "업무 개체 모델", "키와 시간", "스키마 변경"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "se-head",
  tag: "스키마 변경",
  question: "바꾸면 무엇이 깨질까?",
  scenes: ontoScenes(ZOOM, [
    {"add": ["영업일 7일", "01-16 도착"], "label": "뒤집힘", "title": "값은 그대로인데 대체 발주가 뒤집힌다", "subtitle": "7일이 영업일 기준이었다", "takeaway": "**영업일 7일**이면 약속을 못 맞춘다", "narration": "키와 시간에서 갈라져, 지연 주문의 대체 발주가 영업일 7일 때문에 01-16 도착이 된다.", "mentions": ["지연 주문", "영업일 7일", "키와 시간"], "notes": ["열 이름 leadTimeDays", "값 7은 그대로"]},
    {"add": ["세 종류", "뜻 바꾸기"], "label": "세 종류", "title": "더하기, 바꾸기, 뜻 바꾸기로 가른다", "subtitle": "깨지는 방식이 다르다", "takeaway": "**세 종류**마다 확인할 것이 다르다", "narration": "세 종류 가운데 영업일 해석은 뜻 바꾸기다.", "mentions": ["세 종류"]},
    {"add": ["저장소", "빈 목록·오류"], "label": "저장소", "title": "같은 변경이 저장소마다 다르게 깨진다", "subtitle": "빈 목록 또는 오류", "takeaway": "**저장소**에 따라 조용히 깨진다", "narration": "저장소가 RDF면 옛 이름에 빈 목록을, Kùzu와 SQLite면 오류를 낸다.", "mentions": ["저장소"]},
    {"add": ["안전장치", "뜻은 못 봄"], "label": "도구", "title": "안전장치마다 잡는 범위가 다르다", "subtitle": "뜻은 앞의 넷이 놓친다", "takeaway": "**안전장치**는 형식을 비교한다", "narration": "안전장치인 계약, 지침, 모양, 질의는 뜻의 변화를 지나친다.", "mentions": ["안전장치"]},
    {"add": ["회귀 시험", "답 먼저"], "label": "시험", "title": "기대 답을 먼저 고친다", "subtitle": "Q4만 실패한다", "takeaway": "**회귀 시험**이 뜻을 잡는다", "narration": "회귀 시험의 기대 답을 먼저 고치면 구현이 옛 계산인 동안 실패한다.", "mentions": ["회귀 시험"]},
    {"add": ["백필", "3건 채움"], "label": "백필", "title": "채우고, 검사하고, 질의를 켠다", "subtitle": "필수 먼저면 3건 위반", "takeaway": "**백필**이 검사보다 먼저다", "narration": "validTo는 경고로 걸고 백필한 뒤 0건이 되면 필수로 올린다.", "mentions": ["백필"]},
    {"add": ["확장", "함께 제공"], "label": "확장", "title": "고치지 말고 확장하고 천천히 지운다", "subtitle": "키가 바뀌면 편집이 고아", "takeaway": "**확장**하면 옛 질의가 남는다", "narration": "확장은 구간 단가를 별도 개체로 두고, 지울 때는 두 쪽을 함께 제공한다.", "mentions": ["확장"]},
    {"set": {"2": ["실패 열둘", "징후와 처방"]}, "label": "실패", "title": "흔한 실패 열두 개를 징후로 잰다", "subtitle": "여덟과 넷", "takeaway": "**실패 열둘**은 질의로 잴 수 있다", "narration": "실패 열둘 가운데 여덟은 한 제품 문서, 넷은 저자의 정리다.", "mentions": ["실패 열둘"]},
    {"set": {"3": ["변경 비용", "낮추기"]}, "label": "낡음", "title": "낡는다는 비판에는 변경 비용으로 답한다", "subtitle": "비교한 측정은 없다", "takeaway": "**변경 비용**을 낮춘다", "narration": "낡음을 못 막아도 변경 비용을 낮추게 설계할 수는 있다.", "mentions": ["변경 비용"]},
    {"set": {"4": ["확인 범위", "12-25"]}, "label": "확인", "title": "확인한 것과 못 한 것", "subtitle": "제품은 문서만 읽었다", "takeaway": "**확인 범위** 밖은 말하지 않는다", "narration": "확인 범위는 문서 확인과 임시 가상환경 실행까지다.", "mentions": ["확인 범위"]},
  ]),
};
