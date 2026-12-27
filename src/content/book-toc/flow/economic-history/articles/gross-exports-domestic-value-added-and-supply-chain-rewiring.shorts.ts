// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names,
// 장면 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: economic-history/gross-exports-domestic-value-added-and-supply-chain-rewiring.
 * 장 그림(10장 통계 속 몫)의 "수출의 몫" 칸(66,99)을 확대한다. 주인공은 "기록 한 줄". 100·60·40·10은 글의 가정이다.
 */
export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hi-gx-art",
  tag: "수출의 몫",
  question: "수출 100 중 국내 몫은?",
  scenes: [
    {
      label: "총수출",
      title: "수출 100 중 국내에서 더한 값은 60이다",
      subtitle: "1절 · 국내 몫 (가정)",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "총수출 100", x: 2, y: 2, tone: "accent" },
          { id: "dom", label: "국내 가치", role: "60", x: 2, y: 76, tone: "accent" },
          { id: "for", label: "외국 가치", role: "40", x: 158, y: 76, tone: "store" },
        ],
        edges: [{ from: "record", to: "dom" }, { from: "record", to: "for" }],
        highlight: ["dom","for"],
        zoom: {"path":["3권 경제사","통계 속 몫","수출의 몫"],"origin":{"x":66,"y":99}},
      },
      takeaway: "**총수출 100**은 **국내 가치** 60과 **외국 가치** 40으로 갈린다",
      narration: "(가정) 총수출 100이라고 적힌 기록 한 줄을 따라간다. 생산망을 거슬러 보면 국내 가치는 60이고 외국 가치는 40이다.",
      mentions: ["총수출 100","기록 한 줄","국내 가치","외국 가치"],
    },
    {
      label: "네 갈래",
      title: "국내 몫은 직접 20과 간접 40이다",
      subtitle: "2절 · 직접과 간접 (가정)",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "총수출 100", x: 2, y: 2, tone: "accent" },
          { id: "for", label: "외국 가치", role: "40", x: 158, y: 76, tone: "store" },
          { id: "ddc", label: "국내 직접", role: "수출 업종 20", x: 2, y: 76, tone: "accent" },
          { id: "idc", label: "국내 간접", role: "공급 업종 40", x: 2, y: 150, tone: "accent" },
        ],
        edges: [{ from: "record", to: "for" }, { from: "record", to: "ddc" }, { from: "idc", to: "ddc" }],
        highlight: ["ddc","idc"],
      },
      takeaway: "**국내 직접** 20과 **국내 간접** 40을 더하면 60이 된다",
      narration: "수출 업종이 스스로 더한 국내 직접가치는 20이다. 전력·금융·운송·부품을 댄 업종의 국내 간접가치는 40이고, 나머지 40이 외국 가치다.",
      mentions: ["국내 직접","국내 간접","외국 가치"],
    },
    {
      label: "대신 만들기",
      title: "수입 부품 10을 국내가 대신 만들면",
      subtitle: "3절 · 장부 맞추기 (가정)",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "총수출 100", x: 2, y: 2, tone: "accent" },
          { id: "dom70", label: "국내 몫", role: "60 → 70", x: 2, y: 150, tone: "accent" },
          { id: "for30", label: "외국 몫", role: "40 → 30", x: 158, y: 150, tone: "store" },
        ],
        edges: [{ from: "record", to: "dom70" }, { from: "record", to: "for30" }],
        highlight: ["dom70","for30"],
      },
      takeaway: "**총수출 100**은 그대로인데 **국내 몫**은 70이 된다",
      narration: "(가정) 수입 부품 10을 국내 공급자가 대신하면 외국 몫은 30, 국내 몫은 70이다. 총수출 100은 바뀌지 않는다. 다만 비용이 올라 판매가나 수출량이 달라지면 이 단순 비교는 쓸 수 없다.",
      mentions: ["외국 몫","국내 몫","총수출 100"],
    },
    {
      label: "분업의 시간",
      title: "국경을 넘는 분업은 커지다가 둔해졌다",
      subtitle: "4절 · 가치사슬의 흐름",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "분업의 배경", x: 2, y: 2, tone: "accent" },
          { id: "grow", label: "1990년대 이후", role: "빠른 확대", x: 2, y: 76, tone: "accent" },
          { id: "slow", label: "2008년 뒤", role: "확대 둔화", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "record", to: "grow", dir: "none" }, { from: "grow", to: "slow" }],
        highlight: ["grow","slow"],
      },
      takeaway: "**1990년대 이후** 빠른 확대, **2008년 뒤** 둔화가 이어졌다",
      narration: "1990년대 이후 중간재가 국경을 여러 번 넘으며 가치사슬이 빠르게 커졌다. 2008년 뒤에는 확대가 둔해졌고, 팬데믹·전쟁·수출통제·기후 재해가 특정 공급자 의존을 드러냈다.",
      mentions: ["1990년대 이후","2008년 뒤"],
    },
    {
      label: "남는 값",
      title: "수출이 늘어도 국내에 남는 값은 다를 수 있다",
      subtitle: "5절 · 규모와 능력",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "수출액", x: 2, y: 2, tone: "accent" },
          { id: "asm", label: "조립 재수출", role: "몫이 작을 수도", x: 2, y: 76, tone: "warn" },
          { id: "svc", label: "설계·물류", role: "더 남을 수도", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "record", to: "asm" }, { from: "record", to: "svc" }],
        highlight: ["asm","svc"],
      },
      takeaway: "**수출액**만으로는 국내에 남는 값을 알 수 없다",
      narration: "수입 부품을 조립 재수출하면 수출액과 고용이 늘어도 국내 부가가치는 작을 수 있다. 거꾸로 설계·물류 같은 일이 국내에 있으면 제조 통관액보다 많은 가치가 남을 수 있다.",
      mentions: ["조립 재수출","설계·물류","수출액"],
    },
    {
      label: "두 방향",
      title: "참여는 뒤로도 앞으로도 따라간다",
      subtitle: "6절 · 이름 붙이기",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "나눈 부가가치", x: 2, y: 2, tone: "accent" },
          { id: "back", label: "후방 참여", role: "내 수출 속 외국", x: 2, y: 76, tone: "store" },
          { id: "fwd", label: "전방 참여", role: "남의 수출 속 나", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "back", to: "record" }, { from: "record", to: "fwd" }],
        highlight: ["back","fwd"],
      },
      takeaway: "**후방 참여**와 **전방 참여**는 보는 방향이 다르다",
      narration: "총수출을 나라·업종이 더한 값으로 나눈 것이 무역의 부가가치다. 후방 참여는 내 수출에 들어온 외국 부분을, 전방 참여는 다른 나라 수출에 들어간 내 중간재를 본다.",
      mentions: ["후방 참여","전방 참여"],
    },
    {
      label: "세관 너머",
      title: "세관의 100은 소비되거나 다시 수출된다",
      subtitle: "7절 · 앞단과 뒷단 (가정)",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "세관 기록 100", x: 2, y: 2, tone: "accent" },
          { id: "buyer", label: "구매국", role: "소비 또는 가공", x: 2, y: 76, tone: "base" },
          { id: "next", label: "제3국 수출", role: "국내 60도 실림", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "record", to: "buyer" }, { from: "buyer", to: "next", dashed: true }],
        highlight: ["buyer","next"],
      },
      takeaway: "**국내 60**은 다음 나라의 수출에 다시 실릴 수 있다",
      narration: "세관 기록 100이 구매국에 닿아 소비되면 최종수요다. 구매국이 다시 가공해 제3국 수출로 보내면 국내 60도 그 안에 실려 간다.",
      mentions: ["세관 기록 100","구매국","제3국 수출","국내 60"],
    },
    {
      label: "TiVA 이름",
      title: "통계에서는 EXGR 100을 두 갈래로 나눈다",
      subtitle: "8절 · OECD 지표 이름",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "EXGR 100", x: 2, y: 2, tone: "accent" },
          { id: "dva", label: "EXGR_DVA", role: "국내 60 (가정)", x: 2, y: 76, tone: "accent" },
          { id: "fva", label: "EXGR_FVA", role: "외국 40 (가정)", x: 158, y: 76, tone: "store" },
        ],
        edges: [{ from: "record", to: "dva" }, { from: "record", to: "fva" }],
        highlight: ["dva","fva"],
      },
      takeaway: "**EXGR 100**은 **EXGR_DVA**와 **EXGR_FVA**로 나뉜다",
      narration: "OECD TiVA는 국가 간 투입산출표로 총수출을 나눈다. 이 글의 장부를 지표 이름으로 읽으면 EXGR 100은 EXGR_DVA 60과 EXGR_FVA 40이다.",
      mentions: ["EXGR 100","EXGR_DVA","EXGR_FVA"],
    },
    {
      label: "재편 기준",
      title: "WTO 보고서는 재편을 넓은 조건에서 본다",
      subtitle: "9절 · WTO 2025 보고서",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "몫을 센 뒤", x: 2, y: 2, tone: "accent" },
          { id: "cond", label: "새 조건", role: "녹색전환·지정학", x: 2, y: 76, tone: "warn" },
          { id: "hub", label: "새 지역 허브", role: "생산·무역·투자", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "record", to: "cond", dir: "none" }, { from: "cond", to: "hub" }],
        highlight: ["cond","hub"],
      },
      takeaway: "**새 조건** 속에서 **새 지역 허브**와 기업망이 짜인다",
      narration: "WTO의 2025 보고서는 기술 변화까지 더한 새 조건 속에서 생산·무역·투자가 새 지역 허브와 기업망으로 재편되는 과정을 다룬다.",
      mentions: ["새 조건","새 지역 허브"],
    },
    {
      label: "자료의 끝",
      title: "업종 평균은 2022년까지다",
      subtitle: "10절 · 말할 수 없는 것",
      diagram: {
        nodes: [
          { id: "record", label: "기록 한 줄", role: "총수출 100", x: 2, y: 2, tone: "accent" },
          { id: "avg", label: "업종 평균", role: "2022년까지", x: 2, y: 76, tone: "store" },
          { id: "prod", label: "2026년 제품", role: "단정 못 함", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "record", to: "avg", dir: "none" }, { from: "avg", to: "prod", dashed: true, dir: "none" }],
        highlight: ["avg","prod"],
      },
      takeaway: "**업종 평균**은 **2026년 제품**의 원산지를 말해 주지 않는다",
      narration: "2025년 판의 업종 평균은 2022년까지다. 이것으로 2026년 제품 하나의 원산지와 위험을 단정할 수는 없다.",
      mentions: ["업종 평균","2026년 제품"],
    },
  ],
};
