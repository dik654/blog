import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case·mechanism 절은 기존 그림(ValueLedgerViz·ExportPathViz)이 절 첫 그림을 맡는다. */
export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-gx-over",
  tag: "국내 몫",
  question: "100은 누가 만들었을까?",
  scenes: [
    {
      label: "한 번 기록",
      title: "통관에서는 100이 한 번 잡힌다",
      subtitle: "통관 장부 (가정)",
      diagram: {
        nodes: [
          { id: "price", label: "통관가격", role: "100 (가정)", x: 2, y: 2, tone: "accent" },
          { id: "customs", label: "통관 장부", role: "한 번 기록", x: 158, y: 76, tone: "base" },
        ],
        edges: [{ from: "price", to: "customs" }],
        highlight: ["price","customs"],
      },
      takeaway: "**통관가격**은 완제품의 전체 값이다",
      narration: "(가정) 완제품의 통관가격은 100이다. 통관 장부에는 이 값이 한 번 잡힌다.",
      mentions: ["통관가격","통관 장부"],
    },
    {
      label: "갈라 보기",
      title: "생산망에서는 외국 40과 국내 60이다",
      subtitle: "가치 장부 (가정)",
      diagram: {
        nodes: [
          { id: "price", label: "통관가격", role: "100 (가정)", x: 2, y: 2, tone: "accent" },
          { id: "f", label: "외국 부품", role: "40", x: 158, y: 76, tone: "store" },
          { id: "d", label: "국내에서", role: "20 + 40 = 60", x: 2, y: 76, tone: "accent" },
        ],
        edges: [{ from: "price", to: "f" }, { from: "price", to: "d" }],
        highlight: ["f","d"],
      },
      takeaway: "**외국 부품** 40을 빼면 **국내에서** 더한 값은 60이다",
      narration: "외국 부품이 40이다. 국내에서 조립 20과 부품·물류·설계 40을 더해 60을 만들었다.",
      mentions: ["외국 부품","국내에서"],
    },
    {
      label: "바꿔 보기",
      title: "부품 10을 국내가 만들면 70이 된다",
      subtitle: "다른 조건이 같을 때",
      diagram: {
        nodes: [
          { id: "price", label: "통관가격", role: "100 (가정)", x: 2, y: 2, tone: "accent" },
          { id: "f2", label: "외국 가치", role: "30", x: 158, y: 150, tone: "store" },
          { id: "d2", label: "국내 가치", role: "70", x: 2, y: 150, tone: "accent" },
        ],
        edges: [{ from: "price", to: "f2" }, { from: "price", to: "d2" }],
        highlight: ["f2","d2"],
      },
      takeaway: "다른 조건이 같으면 **국내 가치**는 70, **외국 가치**는 30이다",
      narration: "(가정) 수입 부품 10을 국내 생산으로 바꾸고 다른 조건이 같으면 국내 가치는 70, 외국 가치는 30이 된다.",
      mentions: ["국내 가치","외국 가치"],
    },
  ],
};

export const BLACKBOX_SPEC: ShortExplainerSpec = {
  id: "hi-gx-four",
  tag: "네 이름",
  question: "총수출 안에 무엇이 있나?",
  scenes: [
    {
      label: "전체 값",
      title: "총수출은 국경을 넘을 때의 전체 값이다",
      subtitle: "바깥 상자",
      diagram: {
        nodes: [
          { id: "gross", label: "총수출", role: "국경의 전체 값", x: 2, y: 2, tone: "accent" },
          { id: "fva", label: "외국 가치", role: "앞선 나라 몫", x: 158, y: 76, tone: "store" },
        ],
        edges: [{ from: "fva", to: "gross" }],
        highlight: ["gross","fva"],
      },
      takeaway: "**총수출** 안에는 앞선 나라의 **외국 가치**가 들어 있다",
      narration: "총수출에는 들여온 원료·부품·서비스에 앞선 나라가 더한 외국 가치가 섞여 있다.",
      mentions: ["총수출","외국 가치"],
    },
    {
      label: "국내 둘",
      title: "국내 몫은 직접과 간접으로 갈린다",
      subtitle: "누가 더했나",
      diagram: {
        nodes: [
          { id: "gross", label: "총수출", role: "국경의 전체 값", x: 2, y: 2, tone: "accent" },
          { id: "fva", label: "외국 가치", role: "앞선 나라 몫", x: 158, y: 76, tone: "store" },
          { id: "ddc", label: "국내 직접", role: "수출 업종", x: 2, y: 76, tone: "accent" },
          { id: "idc", label: "국내 간접", role: "공급한 업종", x: 2, y: 150, tone: "accent" },
        ],
        edges: [{ from: "fva", to: "gross" }, { from: "gross", to: "ddc" }, { from: "idc", to: "ddc" }],
        highlight: ["ddc","idc"],
      },
      takeaway: "**국내 직접**은 수출 업종, **국내 간접**은 공급 업종의 몫이다",
      narration: "국내 직접가치는 수출 업종이 더한 임금·이익·세금이다. 국내 간접가치는 전력·금융·운송·부품을 댄 업종의 몫이다.",
      mentions: ["국내 직접","국내 간접"],
    },
    {
      label: "풀어 보기",
      title: "겹쳐 잡힌 값은 표로 단계를 풀어야 한다",
      subtitle: "투입산출표",
      diagram: {
        nodes: [
          { id: "gross", label: "총수출", role: "국경의 전체 값", x: 2, y: 2, tone: "accent" },
          { id: "many", label: "여러 번 통과", role: "거듭 잡힘", x: 2, y: 150, tone: "warn" },
          { id: "table", label: "투입산출표", role: "단계를 푼다", x: 158, y: 150, tone: "store" },
        ],
        edges: [{ from: "gross", to: "many" }, { from: "many", to: "table" }],
        highlight: ["many","table"],
      },
      takeaway: "**투입산출표**가 단계를 풀어 실제 몫을 보인다",
      narration: "중간재가 국경을 여러 번 통과하면 총무역에는 거듭 잡힐 수 있다. 실제 국내 몫을 보려면 투입산출표로 단계를 풀어야 한다.",
      mentions: ["여러 번 통과","투입산출표"],
    },
  ],
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-gx-time",
  tag: "분업의 흐름",
  question: "분업은 곧게 커지기만 했나?",
  scenes: [
    {
      label: "나누기",
      title: "일을 여러 나라에 나누기 쉬워졌다",
      subtitle: "배경",
      diagram: {
        nodes: [
          { id: "tool", label: "컨테이너·통신", role: "무역협정과 함께", x: 2, y: 2, tone: "store" },
          { id: "split", label: "일 나누기", role: "설계부터 판매", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "tool", to: "split" }],
        highlight: ["tool","split"],
      },
      takeaway: "**컨테이너·통신**이 **일 나누기**를 쉽게 했다",
      narration: "다국적기업과 컨테이너·통신·무역협정은 설계·부품·조립·판매의 일 나누기를 쉽게 만들었다.",
      mentions: ["컨테이너·통신","일 나누기"],
    },
    {
      label: "확대",
      title: "1990년대 이후 빠르게 커졌다",
      subtitle: "일자리와 기술",
      diagram: {
        nodes: [
          { id: "split", label: "일 나누기", role: "설계부터 판매", x: 158, y: 2, tone: "base" },
          { id: "grow", label: "1990년대 이후", role: "빠른 확대", x: 158, y: 76, tone: "accent" },
          { id: "gain", label: "일부 개발국", role: "일자리와 기술", x: 2, y: 76, tone: "store" },
        ],
        edges: [{ from: "split", to: "grow" }, { from: "grow", to: "gain" }],
        highlight: ["grow","gain"],
      },
      takeaway: "**1990년대 이후** 확대 속에서 **일부 개발국**이 일자리를 얻었다",
      narration: "1990년대 이후 중간재가 국경을 여러 번 넘었다. 일부 개발국은 제조·서비스 일자리와 기술을 얻었다.",
      mentions: ["1990년대 이후","일부 개발국"],
    },
    {
      label: "둔화",
      title: "2008년 뒤 둔해지고 의존이 드러났다",
      subtitle: "남는 교환",
      diagram: {
        nodes: [
          { id: "grow", label: "1990년대 이후", role: "빠른 확대", x: 158, y: 76, tone: "base" },
          { id: "slow", label: "2008년 뒤", role: "확대 둔화", x: 158, y: 150, tone: "warn" },
          { id: "risk", label: "공급자 의존", role: "충격에 드러남", x: 2, y: 150, tone: "warn" },
        ],
        edges: [{ from: "grow", to: "slow" }, { from: "slow", to: "risk", dir: "none" }],
        highlight: ["slow","risk"],
      },
      takeaway: "**2008년 뒤** 둔화했고 **공급자 의존**이 드러났다",
      narration: "2008년 뒤 확대는 둔해졌다. 팬데믹·전쟁·수출통제·기후 재해는 공급자 의존을 드러냈고, 효율·비용·안보의 교환은 남는다.",
      mentions: ["2008년 뒤","공급자 의존"],
    },
  ],
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-gx-need",
  tag: "남는 값",
  question: "수출이 늘면 다 좋을까?",
  scenes: [
    {
      label: "조립",
      title: "수출이 늘어도 국내 몫은 작을 수 있다",
      subtitle: "조립 재수출",
      diagram: {
        nodes: [
          { id: "exp", label: "총수출·고용", role: "늘어난다", x: 2, y: 2, tone: "accent" },
          { id: "low", label: "조립 재수출", role: "몫이 작을 수도", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "low", to: "exp" }],
        highlight: ["exp","low"],
      },
      takeaway: "**조립 재수출**은 **총수출·고용**을 늘려도 몫이 작을 수 있다",
      narration: "수입 부품의 조립 재수출은 총수출·고용을 늘리지만 국내 부가가치는 작을 수 있다.",
      mentions: ["조립 재수출","총수출·고용"],
    },
    {
      label: "숨은 일",
      title: "보이지 않는 일이 값을 남기기도 한다",
      subtitle: "반대 방향",
      diagram: {
        nodes: [
          { id: "low", label: "조립 재수출", role: "몫이 작을 수도", x: 158, y: 2, tone: "warn" },
          { id: "svc", label: "설계·금융", role: "국내에 있으면", x: 2, y: 76, tone: "store" },
          { id: "more", label: "남는 가치", role: "통관액 이상", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "svc", to: "more" }],
        highlight: ["svc","more"],
      },
      takeaway: "**설계·금융**이 국내에 있으면 **남는 가치**가 커질 수 있다",
      narration: "보이지 않는 설계·금융·소프트웨어·물류가 국내에 있으면 제조 통관액보다 남는 가치가 많을 수 있다.",
      mentions: ["설계·금융","남는 가치"],
    },
    {
      label: "따질 것",
      title: "모두 안에서 만들라는 뜻은 아니다",
      subtitle: "단계별 판단",
      diagram: {
        nodes: [
          { id: "all", label: "모두 국내화", role: "비용·품질 위험", x: 2, y: 76, tone: "warn" },
          { id: "step", label: "단계별 점검", role: "병목·전환비용", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "all", to: "step" }],
        highlight: ["all","step"],
      },
      takeaway: "**모두 국내화**보다 **단계별 점검**이 먼저다",
      narration: "작은 시장에 중복 설비를 세우는 모두 국내화는 위험을 키울 수 있다. 병목·학습 효과·전환비용·노동·환경을 단계별 점검해야 한다.",
      mentions: ["모두 국내화","단계별 점검"],
    },
  ],
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-gx-name",
  tag: "세 이름",
  question: "몫과 길을 뭐라 부를까?",
  scenes: [
    {
      label: "몫",
      title: "더한 값으로 나눈 것이 부가가치다",
      subtitle: "무역의 부가가치",
      diagram: {
        nodes: [
          { id: "tva", label: "부가가치", role: "더한 값 나누기", x: 2, y: 2, tone: "accent" },
          { id: "ex", label: "수출 100", role: "60 + 40", x: 158, y: 76, tone: "store" },
        ],
        edges: [{ from: "ex", to: "tva" }],
        highlight: ["tva","ex"],
      },
      takeaway: "**수출 100**을 더한 값으로 나눈 것이 **부가가치**다",
      narration: "(가정) 수출 100을 국내 60과 외국 40으로 나눈다. 나라·업종이 새로 더한 값이 무역의 부가가치다.",
      mentions: ["수출 100","부가가치"],
    },
    {
      label: "방향",
      title: "후방은 거슬러 보고 전방은 따라간다",
      subtitle: "두 참여",
      diagram: {
        nodes: [
          { id: "tva", label: "부가가치", role: "더한 값 나누기", x: 2, y: 2, tone: "base" },
          { id: "back", label: "후방 참여", role: "수출 속 외국", x: 2, y: 76, tone: "store" },
          { id: "fwd", label: "전방 참여", role: "남의 수출 속", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "back", to: "tva" }, { from: "tva", to: "fwd" }],
        highlight: ["back","fwd"],
      },
      takeaway: "**후방 참여**는 들어온 몫, **전방 참여**는 나간 길이다",
      narration: "후방 참여는 수출품에 들어온 외국 부가가치를 본다. 전방 참여는 자국 중간재가 다른 나라 수출에 들어간 길을 본다.",
      mentions: ["후방 참여","전방 참여"],
    },
    {
      label: "재편",
      title: "재편은 비용과 위험의 자리를 옮긴다",
      subtitle: "공급망 재편",
      diagram: {
        nodes: [
          { id: "move", label: "바꾸는 것", role: "공급자·재고", x: 2, y: 76, tone: "base" },
          { id: "risk", label: "위험의 자리", role: "다시 정함", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "move", to: "risk" }],
        highlight: ["move","risk"],
      },
      takeaway: "**바꾸는 것**에 따라 **위험의 자리**가 달라진다",
      narration: "공급망 재편에서 바꾸는 것은 공급자·지역·재고·운송·기술이다. 그러면 비용과 위험의 자리가 다시 정해진다. 국내화·우호국 조달·다변화는 서로 다른 선택이다.",
      mentions: ["바꾸는 것","위험의 자리"],
    },
  ],
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-gx-tiva",
  tag: "OECD TiVA",
  question: "통계는 어디까지 보여 주나?",
  scenes: [
    {
      label: "방법",
      title: "국가 간 투입산출표로 총수출을 나눈다",
      subtitle: "TiVA 지표",
      diagram: {
        nodes: [
          { id: "io", label: "국가 간 표", role: "투입산출표", x: 2, y: 2, tone: "store" },
          { id: "tiva", label: "TiVA 지표", role: "국내·외국 나눔", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "io", to: "tiva" }],
        highlight: ["io","tiva"],
      },
      takeaway: "**TiVA 지표**는 **국가 간 표**에서 나온다",
      narration: "OECD의 TiVA 지표는 국가 간 표, 곧 투입산출표로 국내·외국 부가가치와 서비스 기여, 최종수요 목적지를 계산한다.",
      mentions: ["TiVA 지표","국가 간 표"],
    },
    {
      label: "두 판",
      title: "현행 판과 보관판은 범위가 다르다",
      subtitle: "확인일 2026-10-09",
      diagram: {
        nodes: [
          { id: "tiva", label: "TiVA 지표", role: "국내·외국 나눔", x: 158, y: 2, tone: "base" },
          { id: "now", label: "2025년 판", role: "81개·1995~2022", x: 2, y: 76, tone: "accent" },
          { id: "old", label: "2023년 판", role: "76개·1995~2020", x: 158, y: 76, tone: "muted" },
        ],
        edges: [{ from: "tiva", to: "now" }, { from: "tiva", to: "old" }],
        highlight: ["now","old"],
      },
      takeaway: "81개 경제는 **2025년 판**, 76개 경제는 **2023년 판**이다",
      narration: "현행 2025년 판은 81개 경제·50개 업종·1995~2022년이다. 76개 경제·1995~2020년은 보관된 2023년 판의 범위다.",
      mentions: ["2025년 판","2023년 판"],
    },
    {
      label: "가정",
      title: "업종 평균이라는 모형 가정이 있다",
      subtitle: "읽을 때의 경계",
      diagram: {
        nodes: [
          { id: "now", label: "2025년 판", role: "81개·1995~2022", x: 2, y: 76, tone: "base" },
          { id: "model", label: "업종 평균", role: "비슷한 투입", x: 2, y: 150, tone: "warn" },
          { id: "live", label: "개별 기업", role: "실시간 아님", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "now", to: "model" }, { from: "model", to: "live", dashed: true, dir: "none" }],
        highlight: ["model","live"],
      },
      takeaway: "**업종 평균**은 **개별 기업**의 지금을 보여 주지 않는다",
      narration: "표는 업종 안 기업의 투입 구조가 비슷하다고 보는 업종 평균이다. 개별 기업의 공급망을 실시간으로 보여 주지 않고, 판이 바뀌면 버전을 함께 적는다.",
      mentions: ["업종 평균","개별 기업"],
    },
  ],
};

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-gx-wto",
  tag: "WTO 2025",
  question: "재편은 무엇을 따지나?",
  scenes: [
    {
      label: "조건",
      title: "보고서는 세 조건 속의 재편을 다룬다",
      subtitle: "WTO 2025 보고서",
      diagram: {
        nodes: [
          { id: "cond", label: "세 조건", role: "기술·녹색·지정학", x: 2, y: 2, tone: "warn" },
          { id: "shift", label: "재편", role: "생산·무역·투자", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "cond", to: "shift" }],
        highlight: ["cond","shift"],
      },
      takeaway: "**세 조건** 속에서 생산·무역·투자의 **재편**이 일어난다",
      narration: "WTO의 2025 보고서는 세 조건, 곧 기술 변화·녹색전환·지정학 속에서 생산·무역·투자의 재편을 다룬다.",
      mentions: ["세 조건","재편"],
    },
    {
      label: "두 흐름",
      title: "모이는 단계와 멀리 잇는 흐름이 함께 있다",
      subtitle: "후퇴만은 아님",
      diagram: {
        nodes: [
          { id: "shift", label: "재편", role: "생산·무역·투자", x: 158, y: 2, tone: "base" },
          { id: "near", label: "어떤 단계", role: "지역화", x: 2, y: 76, tone: "store" },
          { id: "far", label: "서비스·데이터", role: "더 멀리 연결", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "shift", to: "near" }, { from: "shift", to: "far" }],
        highlight: ["near","far"],
      },
      takeaway: "**어떤 단계**는 모이고 **서비스·데이터**는 멀리 갈 수 있다",
      narration: "재편을 세계화의 후퇴로만 볼 수 없다. 어떤 단계는 지역화되고 서비스·데이터 흐름은 더 멀리 연결될 수 있다.",
      mentions: ["어떤 단계","서비스·데이터"],
    },
    {
      label: "증거",
      title: "국내 몫이 올라도 성과는 따로 따진다",
      subtitle: "따로 댈 증거",
      diagram: {
        nodes: [
          { id: "up", label: "국내 몫 상승", role: "계산 결과", x: 2, y: 76, tone: "base" },
          { id: "proof", label: "따로 증거", role: "임금·배출·안정", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "up", to: "proof", dashed: true }],
        highlight: ["up","proof"],
      },
      takeaway: "**국내 몫 상승**만으로 끝나지 않고 **따로 증거**가 필요하다",
      narration: "국내 몫 상승이 곧 성과는 아니다. 생산성·임금·배출·공급 안정은 따로 증거를 요구한다.",
      mentions: ["국내 몫 상승","따로 증거"],
    },
  ],
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-gx-limit",
  tag: "경계",
  question: "평균으로 어디까지 말할까?",
  scenes: [
    {
      label: "기업 차이",
      title: "같은 업종 안에서도 기업은 다르다",
      subtitle: "평균의 한계",
      diagram: {
        nodes: [
          { id: "avg", label: "업종 평균", role: "2022년까지", x: 2, y: 2, tone: "store" },
          { id: "firm", label: "기업별 차이", role: "부품·계약·재고", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "avg", to: "firm", dashed: true, dir: "none" }],
        highlight: ["avg","firm"],
      },
      takeaway: "**업종 평균**은 **기업별 차이**를 담지 못한다",
      narration: "2022년까지의 업종 평균 뒤에는 부품·계약·재고·기술의 기업별 차이가 있다.",
      mentions: ["업종 평균","기업별 차이"],
    },
    {
      label: "가격 효과",
      title: "물량이 같아도 비중이 바뀔 수 있다",
      subtitle: "명목값",
      diagram: {
        nodes: [
          { id: "avg", label: "업종 평균", role: "2022년까지", x: 2, y: 2, tone: "store" },
          { id: "fx", label: "환율·원자재", role: "가격 상승", x: 2, y: 76, tone: "base" },
          { id: "share", label: "명목 비중", role: "바뀔 수 있음", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "fx", to: "share" }],
        highlight: ["fx","share"],
      },
      takeaway: "**환율·원자재**만 올라도 **명목 비중**은 바뀔 수 있다",
      narration: "환율·원자재 가격이 오르면 물량이 그대로여도 명목 비중이 바뀔 수 있다. 비공식 생산과 데이터·지식재산의 위치도 재기 어렵다.",
      mentions: ["환율·원자재","명목 비중"],
    },
    {
      label: "함께 재기",
      title: "정책은 제품별로 여러 값을 함께 잰다",
      subtitle: "가정 밖의 판단",
      diagram: {
        nodes: [
          { id: "sum", label: "100·60·40", role: "계산용 가정", x: 2, y: 76, tone: "muted" },
          { id: "real", label: "제품별 측정", role: "병목·재고·비용", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "sum", to: "real" }],
        highlight: ["sum","real"],
      },
      takeaway: "**100·60·40**은 가정이고 정책에는 **제품별 측정**이 필요하다",
      narration: "100·60·40과 국내화 10은 계산용 가정이다. 실제 정책은 병목·대체 기간·재고일수·비용·임금·배출·보조금·우회 수입의 제품별 측정이 필요하다.",
      mentions: ["100·60·40","제품별 측정"],
    },
  ],
};
