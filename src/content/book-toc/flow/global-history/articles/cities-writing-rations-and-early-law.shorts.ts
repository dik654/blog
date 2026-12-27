// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names,
// 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: global-history/cities-writing-rations-and-early-law.
 * 장 그림(1장 먹을거리와 도시)의 "도시의 배급" 칸(C0·R1)을 확대한다. 주인공은 장 층과 같은 "기록 한 줄"(C0·R0)이다.
 * 곡물 수치는 글의 설명용 가정이고, 연대와 판단 수는 본문이 소개한 값 그대로다.
 */
const ZOOM = { path: ["2권 세계사", "먹을거리와 도시", "창고와 배급 장부가 10만큼 어긋난다"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REC = (role: string): ShortNode => N("record", "기록 한 줄", role, C[0], R[0], "accent");
const E = (from: string, to: string): ShortEdge => ({ from, to });
const scene = (nodes: ShortNode[], edges: ShortEdge[], highlight: string[]) => ({ nodes, edges, zoom: ZOOM, highlight });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-cw-art",
  tag: "도시의 배급",
  question: "빠진 10은 어떻게 가리나?",
  scenes: [
    {
      label: "도시",
      title: "낯선 사람과 일을 맞춰야 했다",
      subtitle: "식량을 모아 보관한다",
      diagram: scene([REC("누구에게 얼마"), N("work", "서로 다른 일", "장인·서기관 등", C[1], R[0]), N("store", "식량 창고", "모아 보관", C[1], R[1], "store")], [E("record", "work"), E("store", "work")], ["work", "store"]),
      takeaway: "**식량 창고**의 몫은 **누구에게 얼마**인지 남겨야 한다",
      narration: "서로 다른 일을 하는 사람이 가까이 살았다. 농사 밖의 일을 계속하려면 식량 창고가 필요했고, 누구에게 얼마를 주었는지 기억해야 했다.",
      mentions: ["서로 다른 일", "식량 창고", "누구에게 얼마"],
    },
    {
      label: "사슬",
      title: "수확이 창고와 장부를 거친다",
      subtitle: "어긋나면 법정으로 간다",
      diagram: scene([REC("날짜·배급 대상"), N("village", "주변 마을", "곡물·가축", C[1], R[0]), N("store", "식량 창고", "무게와 양 확인", C[1], R[1], "store"), N("court", "법정", "분쟁을 다룸", C[0], R[1])], [E("village", "store"), E("store", "record"), E("record", "court")], ["village", "court"]),
      takeaway: "**식량 창고**가 재고 **법정**이 다툼을 다룬다",
      narration: "주변 마을에서 곡물이 들어오면 식량 창고가 양을 확인하고 서기관이 적는다. 장부가 어긋나면 관습·사원·왕실의 법정이 다룬다.",
      mentions: ["주변 마을", "식량 창고", "법정"],
    },
    {
      label: "몫",
      title: "100바구니를 다섯 몫으로 나눈다",
      subtitle: "(가정) 40을 30으로 적으면",
      diagram: scene([REC("100바구니"), N("labor", "노동자 배급", "40바구니", C[1], R[0]), N("ledger", "장부 기재", "30바구니", C[1], R[1], "warn"), N("rest", "다른 네 몫", "20·15·10·15", C[0], R[1])], [E("record", "labor"), E("labor", "ledger"), E("record", "rest")], ["labor", "ledger"]),
      takeaway: "**노동자 배급** 40과 **장부 기재** 30이 10만큼 다르다",
      narration: "(가정) 노동자 배급 40바구니와 다른 네 몫을 합치면 100바구니다. 장부 기재가 30바구니면 장부에는 10이 남고 사람에게는 모자란다.",
      mentions: ["노동자 배급", "40바구니", "장부 기재", "30바구니", "다른 네 몫"],
    },
    {
      label: "점토판",
      title: "남는 일과 빠지는 일이 갈린다",
      subtitle: "서기관의 분류를 따른다",
      diagram: scene([REC("날짜·양·이름"), N("next", "다음 담당자", "거래를 확인", C[1], R[0]), N("out", "기록 밖", "돌봄·가사", C[0], R[1], "muted"), N("oral", "다른 기억", "구술·매듭 등", C[1], R[1], "store")], [E("record", "next"), { from: "record", to: "out", dashed: true }], ["out", "oral"]),
      takeaway: "**기록 밖**에 남은 일은 나중에 보기 어렵다",
      narration: "날짜·양·이름이 남아 다음 담당자가 거래를 확인한다. 돌봄과 가사는 기록 밖에 남기 쉽고, 문자가 없어도 구술과 매듭 같은 다른 기억이 있었다.",
      mentions: ["다음 담당자", "기록 밖", "다른 기억"],
    },
    {
      label: "약속",
      title: "모르는 사이에는 증거가 필요하다",
      subtitle: "글을 모르면 불리할 수 있다",
      diagram: scene([REC("날짜·수량"), N("party", "낯선 당사자", "빚·품삯", C[1], R[0]), N("proof", "담보·증인", "다툼을 좁힘", C[1], R[1], "store"), N("weak", "글을 모름", "불리할 수 있음", C[0], R[1], "warn")], [E("party", "record"), E("record", "proof"), { from: "weak", to: "record", dashed: true }], ["proof", "weak"]),
      takeaway: "**담보·증인**이 다툼을 좁혀도 고르게 돕지는 않는다",
      narration: "낯선 당사자끼리는 날짜·수량과 담보·증인을 남겨 분쟁의 범위를 줄인다. 그러나 글을 모름은 기록에 불리하게 묶이는 까닭이 될 수 있다.",
      mentions: ["낯선 당사자", "담보·증인", "글을 모름"],
    },
    {
      label: "이름",
      title: "세 장치에 이름을 붙인다",
      subtitle: "기록·생산·판단",
      diagram: scene([REC("세 장치"), N("script", "행정 문자", "다시 확인", C[1], R[0]), N("divide", "도시 분업", "전문 일", C[1], R[1]), N("law", "사례형 법 모음", "사건과 판단", C[0], R[1])], [E("record", "script"), E("script", "divide"), E("record", "law")], ["script", "law"]),
      takeaway: "**행정 문자**가 있어도 저절로 공정하지는 않다",
      narration: "행정 문자는 조직이 다시 확인할 기록이고, 도시 분업은 전문 일이 이어지는 구조다. 사례형 법 모음은 사건과 판단을 배열한다.",
      mentions: ["행정 문자", "도시 분업", "사례형 법 모음"],
    },
    {
      label: "대조",
      title: "40 대신 30만 받았다면 대조한다",
      subtitle: "(가정) 빠진 10을 따진다",
      diagram: scene([REC("받을 몫 40"), N("got", "받은 양", "30", C[1], R[0], "warn"), N("check", "대조할 것", "곡물·판·인장·증언", C[1], R[1], "store"), N("judge", "판단자", "오류인가 고의인가", C[0], R[1])], [E("record", "got"), E("got", "check"), E("check", "judge")], ["check", "judge"]),
      takeaway: "**판단자**가 보충 배급이나 처벌을 정한다",
      narration: "(가정) 받을 몫 40 가운데 받은 양이 30이면 대조할 것을 맞춘다. 판단자는 단순 오류인지 고의 누락인지 가른다. 신분에 따라 벌이 다를 수 있다.",
      mentions: ["받을 몫 40", "받은 양", "대조할 것", "판단자"],
    },
    {
      label: "실물",
      title: "전령 배급을 적은 점토판이 있다",
      subtitle: "메트로폴리탄박물관 소장",
      diagram: scene([REC("연·월·일"), N("tablet", "점토판", "BC 2028 무렵", C[1], R[0], "store"), N("goods", "전령 배급", "맥주·빵·기름 등", C[1], R[1]), N("scope", "한 거래", "전체 대표 아님", C[0], R[1], "warn")], [E("record", "tablet"), E("tablet", "goods"), { from: "goods", to: "scope", dashed: true }], ["tablet", "scope"]),
      takeaway: "**점토판** 하나는 **한 거래**의 기록이다",
      narration: "기원전 2028년 무렵의 점토판은 전령 배급과 연·월·일을 적었다. 한 거래의 기록이라 도시 전체의 식단을 대표하지 않는다.",
      mentions: ["점토판", "전령 배급", "한 거래"],
    },
    {
      label: "비문",
      title: "왕의 판단 모음은 장부와 다르다",
      subtitle: "BC 1750 무렵의 비문",
      diagram: scene([REC("새긴 판단문"), N("stele", "함무라비 비문", "282개 판단", C[1], R[0], "store"), N("rank", "신분 차이", "성별·자유 여부", C[1], R[1], "warn"), N("code", "현대 법전", "같지 않음", C[0], R[1], "muted")], [E("record", "stele"), E("stele", "rank"), { from: "stele", to: "code", dashed: true }], ["stele", "code"]),
      takeaway: "**함무라비 비문**은 **현대 법전**과 같지 않다",
      narration: "기원전 1750년 무렵의 함무라비 비문에는 282개 판단과 신분 차이가 담겼다. 루브르는 현대 법전이 아닌 사례형 판단 모음으로 설명한다.",
      mentions: ["함무라비 비문", "282개 판단", "신분 차이", "현대 법전"],
    },
    {
      label: "한계",
      title: "남은 기록이 모두를 말하지 않는다",
      subtitle: "다른 흔적도 함께 본다",
      diagram: scene([REC("남은 시선"), N("top", "남긴 쪽", "사원·왕실·상인", C[1], R[0]), N("miss", "빠진 경험", "노동자·여성 등", C[1], R[1], "warn"), N("other", "우회 단서", "주거·뼈·도구", C[0], R[1], "store")], [E("top", "record"), { from: "miss", to: "record", dashed: true }, E("other", "miss")], ["miss", "other"]),
      takeaway: "**빠진 경험**은 **우회 단서**로 찾아야 한다",
      narration: "보존된 기록은 남긴 쪽인 사원·왕실·상인의 시선을 많이 담는다. 빠진 경험은 주거·뼈·도구 같은 우회 단서와 다른 사람의 문서에서 찾는다.",
      mentions: ["남긴 쪽", "빠진 경험", "우회 단서"],
    },
  ],
};
