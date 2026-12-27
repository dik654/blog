import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * economic-history/southeast-asia-ports-plantations-and-export-industrialization의 절 머리 흐름 그림.
 * 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다. 구체물은 글 머리 그림과 같은 "기록 한 줄"이다.
 * 숫자는 모두 해당 절 본문의 설명용 가정 값이다.
 */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const P = (role: string): ShortNode => N("rec", "기록 한 줄", role, 0, 0, "accent");
const D = (nodes: ShortNode[], from?: string, to?: string, highlight?: string[]): ShortDiagram => ({
  nodes,
  ...(from && to ? { edges: [{ from, to }] } : {}),
  ...(highlight ? { highlight } : {}),
});

/* 1절 overview */
export const SEA_OVERVIEW: ShortExplainerSpec = {
  id: "hi-sea-ov",
  tag: "1절 수출 100",
  question: "현지에 얼마 남나?",
  scenes: [
    {
      label: "판매액",
      title: "쌀·고무·주석을 100어치 팔았다고 하자",
      subtitle: "설명용 가정",
      diagram: D([P("수출 100"), N("goods", "원자재", "쌀·고무·주석", 1, 1)], "goods", "rec"),
      takeaway: "**수출 100**은 아직 현지 몫이 아니다",
      narration: "쌀·고무·주석 같은 원자재를 팔아 수출 100이 기록됐다고 하자. 설명용 가정이며 특정 나라의 통계가 아니다.",
      mentions: ["수출 100", "원자재"],
    },
    {
      label: "빼기",
      title: "비용과 밖으로 가는 몫 80을 뺀다",
      subtitle: "30 + 15 + 35",
      diagram: D([P("수출 100"), N("goods", "원자재", "쌀·고무·주석", 1, 1, "muted"), N("cut", "뺄 몫 80", "30·15·35", 0, 1, "warn")], "rec", "cut", ["cut"]),
      takeaway: "**뺄 몫 80**에는 성격이 다른 돈이 섞여 있다",
      narration: "뺄 몫 80은 생산 비용 30, 운송·보험 15, 식민정부·상사·해외 자본의 세금·이익 송금 35를 더한 값이다.",
      mentions: ["뺄 몫 80"],
    },
    {
      label: "남는 돈",
      title: "현지 임금과 소득은 20이다",
      subtitle: "수출액과 따로 본다",
      diagram: D([P("수출 100"), N("cut", "뺄 몫 80", "30·15·35", 0, 1, "muted"), N("left", "현지 몫 20", "임금과 소득", 0, 2, "accent")], "cut", "left", ["left"]),
      takeaway: "수출이 커진 것과 **현지 몫 20**이 커진 것은 따로다",
      narration: "남는 것은 현지 몫 20이다. 수출액이 커졌다는 사실만으로 산지·항구·노동자·국가에 남은 몫이 커졌다고 판단하지 않는다.",
      mentions: ["현지 몫 20"],
    },
  ],
};

/* 2절 black-box */
export const SEA_BLACKBOX: ShortExplainerSpec = {
  id: "hi-sea-bb",
  tag: "2절 누가 나누나",
  question: "항구 밖은 비었나?",
  scenes: [
    {
      label: "지배 전",
      title: "유럽 지배 전에도 항구국가가 교역했다",
      subtitle: "중국·인도·서아시아",
      diagram: D([P("옛 교역"), N("port", "항구·상인망", "물품·은·신용", 1, 1, "accent")], "rec", "port"),
      takeaway: "**항구·상인망**은 식민 지배보다 먼저 있었다",
      narration: "유럽 지배 전에도 항구·상인망은 중국·인도·서아시아와 물품·은·신용·종교를 주고받았다.",
      mentions: ["항구·상인망"],
    },
    {
      label: "규칙 변화",
      title: "식민 회사와 정부가 규칙을 바꿨다",
      subtitle: "항구·토지·조세·독점",
      diagram: D([P("바뀐 규칙"), N("port", "항구·상인망", "물품·은·신용", 1, 0, "muted"), N("rule", "식민 규칙", "토지·조세", 1, 1, "accent"), N("goods", "상품 수출", "쌀·고무·주석", 0, 1)], "rule", "goods", ["rule", "goods"]),
      takeaway: "**식민 규칙** 아래 **상품 수출**이 늘었다",
      narration: "식민 회사와 정부는 식민 규칙을 바꾸며 쌀·설탕·고무·주석·석유의 상품 수출을 늘렸다. 바뀐 때는 지역마다 달랐다.",
      mentions: ["식민 규칙", "상품 수출"],
    },
    {
      label: "사람과 돈",
      title: "맡은 역할은 나라와 업종마다 달랐다",
      subtitle: "이주 노동·농민·자본",
      diagram: D([P("역할 나누기"), N("goods", "상품 수출", "쌀·고무·주석", 0, 1, "muted"), N("people", "일한 사람", "이주·현지인", 0, 2), N("capital", "자본", "유럽·일·미", 1, 2)], "people", "goods", ["people", "capital"]),
      takeaway: "**일한 사람**과 **자본**의 몫은 한 모양이 아니다",
      narration: "일한 사람에는 중국·인도와 역내에서 옮겨 온 노동자와 현지 농민이 있었고, 자본은 현지 기업과 유럽·일본·미국에서 왔다.",
      mentions: ["일한 사람", "자본"],
    },
  ],
};

/* 5절 need */
export const SEA_NEED: ShortExplainerSpec = {
  id: "hi-sea-need",
  tag: "5절 고도화",
  question: "수출이 늘면 충분?",
  scenes: [
    {
      label: "원자재",
      title: "원자재는 외화를 벌지만 흔들리기 쉽다",
      subtitle: "가격·토지·환경",
      diagram: D([P("수출 증가"), N("raw", "원자재 수출", "외화·세수", 1, 1, "accent")], "rec", "raw"),
      takeaway: "**원자재 수출**은 가격 변동에 약하다",
      narration: "원자재 수출은 외화와 세수를 만들 수 있지만 가격 변동과 토지 집중, 환경 손상에 약하다.",
      mentions: ["원자재 수출"],
    },
    {
      label: "조립",
      title: "조립 수출은 판매액만큼 남지 않을 수 있다",
      subtitle: "설계·부품이 밖에 있으면",
      diagram: D([P("수출 증가"), N("raw", "원자재 수출", "외화·세수", 1, 0, "muted"), N("asm", "조립 수출", "주문·일자리", 1, 1, "accent"), N("abroad", "나라 밖", "설계·브랜드", 0, 1, "warn")], "abroad", "asm", ["asm", "abroad"]),
      takeaway: "**조립 수출**의 핵심이 **나라 밖**이면 남는 몫이 작을 수 있다",
      narration: "조립 수출은 주문과 일자리를 만든다. 설계·핵심 부품·브랜드·금융이 나라 밖에 있으면 국내 부가가치는 판매액보다 작을 수 있다.",
      mentions: ["조립 수출", "나라 밖"],
    },
    {
      label: "함께 자람",
      title: "공급업체와 기술자가 자라면 길이 넓어진다",
      subtitle: "같은 수출액이라도",
      diagram: D([P("학습과 임금"), N("asm", "조립 수출", "주문·일자리", 1, 1, "muted"), N("local", "현지 공급업체", "기술자·교육", 1, 2, "accent"), N("test", "정책 평가", "학습·경쟁", 0, 2)], "asm", "local", ["local", "test"]),
      takeaway: "**정책 평가**는 보호 여부에서 멈추지 않는다",
      narration: "현지 공급업체가 물류·금융·교육과 함께 자라면 배우고 임금을 받는 길이 넓어진다. 정책 평가는 학습 목표·경쟁·퇴출·노동보호·외화 위험으로 한다.",
      mentions: ["현지 공급업체", "정책 평가"],
    },
  ],
};

/* 6절 names */
export const SEA_NAMES: ShortExplainerSpec = {
  id: "hi-sea-names",
  tag: "6절 세 이름",
  question: "무엇이 바뀌었나?",
  scenes: [
    {
      label: "길목",
      title: "길을 열어 주고 통행세를 받는다",
      subtitle: "항구국가 조세",
      diagram: D([P("배의 화물"), N("tax", "항구국가 조세", "통행세·관세", 1, 1, "accent")], "rec", "tax"),
      takeaway: "**항구국가 조세**는 접근과 보호의 값이다",
      narration: "항구국가 조세는 항만·해협·시장에 드나들 길과 상인 보호를 주고 통행세·관세를 받는 구조다.",
      mentions: ["항구국가 조세"],
    },
    {
      label: "거점",
      title: "농장·광산·철도·항구가 한 원자재를 향한다",
      subtitle: "식민 수출 거점",
      diagram: D([P("배의 화물"), N("tax", "항구국가 조세", "통행세·관세", 1, 1, "muted"), N("hub", "식민 수출 거점", "농장·광산·철도", 0, 2, "accent")], "rec", "hub", ["hub"]),
      takeaway: "**식민 수출 거점**의 수출액이 모두 현지 소득은 아니다",
      narration: "식민 수출 거점은 농장·광산·철도·항구가 특정 원자재를 바깥 시장에 보내는 데 몰린 생산망이다.",
      mentions: ["식민 수출 거점"],
    },
    {
      label: "전환",
      title: "무게중심이 제조 수출로 옮겨 간다",
      subtitle: "수출 제조 전환",
      diagram: D([P("완제품"), N("hub", "식민 수출 거점", "농장·광산·철도", 0, 2, "muted"), N("turn", "수출 제조 전환", "외국인투자·가공", 1, 2, "accent"), N("gap", "기술 축적", "저절로 아님", 1, 3, "warn")], "turn", "gap", ["turn", "gap"]),
      takeaway: "**수출 제조 전환**에서 고용과 **기술 축적**은 속도가 다를 수 있다",
      narration: "수출 제조 전환은 보호받던 국내 시장이나 원자재 수출에서 외국인투자·가공무역·공급망을 이용한 제조 수출로 옮겨 간 변화다. 고용이 늘어도 기술 축적이 저절로 따라오지는 않는다.",
      mentions: ["수출 제조 전환", "기술 축적"],
    },
  ],
};

/* 7절 mechanism */
export const SEA_MECHANISM: ShortExplainerSpec = {
  id: "hi-sea-mech",
  tag: "7절 돈의 길",
  question: "상품이 어디로 가나?",
  scenes: [
    {
      label: "항구",
      title: "산지의 상품이 항구에서 외화가 된다",
      subtitle: "운송·보험·세금·이익",
      diagram: D([P("산지 상품"), N("port", "항구 외화", "상사가 나눔", 1, 1, "accent")], "rec", "port"),
      takeaway: "**항구 외화**는 여러 몫으로 갈린다",
      narration: "농가와 광산의 상품이 항구로 가면 상사가 항구 외화를 받아 운송·보험·세금·이익으로 나눈다.",
      mentions: ["항구 외화"],
    },
    {
      label: "세입",
      title: "국가는 관세와 토지세를 거둔다",
      subtitle: "어디에 쓰는지는 다르다",
      diagram: D([P("산지 상품"), N("port", "항구 외화", "상사가 나눔", 1, 0), N("state", "국가 세입", "도로·교육·군대", 1, 1, "accent")], "port", "state", ["state"]),
      takeaway: "**국가 세입**의 쓰임은 식민정부와 독립국이 달랐다",
      narration: "국가 세입은 도로·교육·군대에 쓸 수 있다. 다만 식민정부의 지출 목적과 독립국의 예산 선택은 다르다.",
      mentions: ["국가 세입"],
    },
    {
      label: "공장",
      title: "외화로 기계와 부품을 들여 공장을 짓는다",
      subtitle: "제조 수출의 길",
      diagram: D([P("제조 수출"), N("port", "항구 외화", "상사가 나눔", 1, 0), N("state", "국가 세입", "도로·교육·군대", 1, 1, "muted"), N("plant", "공장 투자", "기계·부품", 0, 1, "accent")], "port", "plant", ["plant"]),
      takeaway: "**공장 투자**가 있어야 제조 수출이 가능해진다",
      narration: "외화를 기계·부품 수입과 공장 건설에 쓰는 공장 투자를 거치면 제조 수출이 가능해진다.",
      mentions: ["공장 투자"],
    },
    {
      label: "외화 빚",
      title: "단기 외화 빚은 거꾸로 위기가 될 수 있다",
      subtitle: "통화 하락과 자금 이탈",
      diagram: D([P("불어난 부채"), N("state", "국가 세입", "도로·교육·군대", 1, 1, "muted"), N("plant", "공장 투자", "기계·부품", 0, 1), N("debt", "외화 빚", "단기 대출", 0, 2, "warn")], "debt", "plant", ["debt"]),
      takeaway: "**외화 빚**은 통화 값이 떨어지면 불어난다",
      narration: "외화 빚으로 토지와 공장을 늘린 뒤 통화 가치가 떨어지고 자금이 빠지면, 현지 통화로 환산한 부채가 급증해 은행·기업·노동자의 위기로 번질 수 있다.",
      mentions: ["외화 빚"],
    },
  ],
};

/* 8절 source */
export const SEA_SOURCE: ShortExplainerSpec = {
  id: "hi-sea-src",
  tag: "8절 강의계획",
  question: "강의계획의 범위는?",
  scenes: [
    {
      label: "출발",
      title: "근세의 상품과 무역 접근에서 시작한다",
      subtitle: "LSE EH434",
      diagram: D([P("강의 범위"), N("lse", "LSE EH434", "강의계획", 1, 0, "accent"), N("early", "근세 교역", "동·동남아", 1, 1)], "lse", "early"),
      takeaway: "**LSE EH434**는 **근세 교역**에서 출발한다",
      narration: "LSE EH434는 근세 동아시아와 동남아시아의 풍부한 상품과 국제무역 접근에서 출발한다. 근세 교역이 첫 질문이다.",
      mentions: ["LSE EH434", "근세 교역"],
    },
    {
      label: "잇기",
      title: "식민화에서 독립과 ASEAN까지 잇는다",
      subtitle: "오늘의 세계경제로",
      diagram: D([P("강의 범위"), N("early", "근세 교역", "동·동남아", 1, 1, "muted"), N("colony", "식민화", "서구 세력", 1, 2), N("post", "독립 뒤", "ASEAN까지", 0, 2, "accent")], "colony", "post", ["colony", "post"]),
      takeaway: "**식민화**와 **독립 뒤** 성장이 한 흐름에 놓인다",
      narration: "서구의 식민화, 전후의 독립과 아시아 호랑이·ASEAN까지 다룬다. 식민화와 독립 뒤를 한 흐름으로 읽는다.",
      mentions: ["식민화", "독립 뒤"],
    },
    {
      label: "한계",
      title: "효과의 방향까지 정해 주지는 않는다",
      subtitle: "다시 볼 것",
      diagram: D([P("질문의 범위"), N("colony", "식민화", "서구 세력", 1, 2, "muted"), N("post", "독립 뒤", "ASEAN까지", 0, 2, "muted"), N("open", "효과 방향", "정하지 않음", 0, 1, "warn")], "rec", "open", ["open"]),
      takeaway: "**효과 방향**은 자료로 다시 봐야 한다",
      narration: "강의계획은 식민 수출이나 외국인투자의 효과 방향을 확정하지 않는다. 소유와 국내 부가가치는 나라·상품·시기별 자료로 다시 본다.",
      mentions: ["효과 방향"],
    },
  ],
};

/* 9절 comparison */
export const SEA_COMPARISON: ShortExplainerSpec = {
  id: "hi-sea-cmp",
  tag: "9절 운송비",
  question: "싸진 뱃길의 결과는?",
  scenes: [
    {
      label: "운송비",
      title: "증기선과 수에즈 운하가 운송비를 낮췄다",
      subtitle: "하야미의 설명",
      diagram: D([P("1869 수에즈"), N("freight", "운송비 하락", "유럽까지", 1, 1, "accent")], "rec", "freight"),
      takeaway: "**운송비 하락**은 뱃길 양쪽에 작용했다",
      narration: "하야미 유지로에 따르면 증기선과 1869년 수에즈 운하가 유럽까지의 운송비 하락을 불렀다.",
      mentions: ["운송비 하락"],
    },
    {
      label: "나감과 들어옴",
      title: "쌀이 나가고 싼 공산품이 들어왔다",
      subtitle: "같은 뱃길",
      diagram: D([P("1869 수에즈"), N("freight", "운송비 하락", "유럽까지", 1, 0), N("out", "상품 수출", "쌀 등 큰 짐", 1, 1, "accent"), N("in", "서구 공산품", "수공업과 경쟁", 0, 1, "warn")], "freight", "out", ["out", "in"]),
      takeaway: "**상품 수출**과 **서구 공산품** 경쟁이 함께 왔다",
      narration: "쌀처럼 부피 큰 상품 수출이 가능해졌고, 서구 공산품은 더 싸게 들어와 현지 수공업과 경쟁했다.",
      mentions: ["상품 수출", "서구 공산품"],
    },
    {
      label: "순효과",
      title: "가격과 고용을 함께 놓고 본다",
      subtitle: "이득만 보지 않는다",
      diagram: D([P("순효과 판단"), N("out", "상품 수출", "쌀 등 큰 짐", 1, 1, "muted"), N("price", "두 가격", "항구와 내륙", 1, 2), N("jobs", "현지 고용", "산업 일자리", 0, 2)], "price", "jobs", ["price", "jobs"]),
      takeaway: "**두 가격**과 **현지 고용**을 봐야 순효과가 보인다",
      narration: "시장은 넓어졌지만 식민 수출 구조가 강해졌을 수도 있다. 항구와 내륙의 두 가격, 현지 고용을 함께 봐야 한다.",
      mentions: ["두 가격", "현지 고용"],
    },
  ],
};

/* 10절 limits */
export const SEA_LIMITS: ShortExplainerSpec = {
  id: "hi-sea-lim",
  tag: "10절 경계",
  question: "하나의 모형이면 될까?",
  scenes: [
    {
      label: "열한 나라",
      title: "식민 통치도 독립의 길도 달랐다",
      subtitle: "태국은 공식 식민지 아님",
      diagram: D([P("열한 나라"), N("thai", "태국", "공식 식민지 아님", 1, 0, "accent"), N("other", "다른 경로", "통치와 독립", 1, 1)], "rec", "thai"),
      takeaway: "**태국**과 **다른 경로**를 한데 묶지 않는다",
      narration: "태국은 공식 식민지가 아니었고, 필리핀·인도네시아·베트남·말레이시아·미얀마·싱가포르는 다른 경로를 걸었다.",
      mentions: ["태국", "다른 경로"],
    },
    {
      label: "전쟁·에너지",
      title: "제조 수출 모형 밖의 나라도 있다",
      subtitle: "전쟁과 에너지 구조",
      diagram: D([P("모형의 밖"), N("other", "다른 경로", "통치와 독립", 1, 1, "muted"), N("war", "전쟁과 국가", "캄·라·동티모르", 0, 1, "warn"), N("oil", "브루나이", "에너지 구조", 0, 2)], "rec", "war", ["war", "oil"]),
      takeaway: "**브루나이**나 **전쟁과 국가** 형성은 같은 모형이 아니다",
      narration: "캄보디아·라오스·동티모르의 전쟁과 국가 형성, 브루나이의 에너지 구조도 같은 제조 수출 모형으로 설명할 수 없다.",
      mentions: ["브루나이", "전쟁과 국가"],
    },
    {
      label: "장부의 끝",
      title: "100 장부는 실제 비율이 아니다",
      subtitle: "다시 조사할 것",
      diagram: D([P("보는 도구"), N("oil", "브루나이", "에너지 구조", 0, 2, "muted"), N("tool", "100 장부", "계약 보는 도구", 0, 1, "accent"), N("check", "기업별 조사", "세금·임금·원산지", 1, 2)], "tool", "check", ["tool", "check"]),
      takeaway: "**기업별 조사** 없이는 실제 몫을 알 수 없다",
      narration: "100 장부는 계약을 보는 도구일 뿐이다. 세금·임금·부품 원산지·이익 송금과 비공식 노동, 환경 비용을 기업별 조사로 다시 확인해야 한다.",
      mentions: ["100 장부", "기업별 조사"],
    },
  ],
};
