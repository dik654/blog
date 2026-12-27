import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. black-box·case 절은 본문의 기존 그림이 절 첫 그림을 맡는다. 숫자는 글의 값이고 100 장부는 설명용 가정이다. */

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-oce-over",
  tag: "1절 섬 장부",
  question: "100은 어디서 올까?",
  scenes: [
    {
      label: "네 갈래",
      title: "섬 가구의 100은 네 곳에서 온다",
      subtitle: "설명용 가정",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "자원 100", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "현지 생산", role: "35", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "해외 송금", role: "25", x: 158, y: 76, tone: "base" },
          { id: "L2", label: "관광", role: "30", x: 2, y: 150, tone: "base" },
          { id: "R2", label: "지원금", role: "10", x: 158, y: 150, tone: "base" },
        ],
        highlight: ["L1", "R1", "L2", "R2"],
      },
      takeaway: "**현지 생산**, **해외 송금**, **관광**, **지원금**의 합이 100이다",
      narration: "(가정) 현지 생산 35, 해외 송금 25, 관광 30, 정부·공여 지원금 10을 더하면 100이다.",
      mentions: ["현지 생산", "해외 송금", "관광", "지원금"],
    },
    {
      label: "충격",
      title: "두 갈래가 함께 준다",
      subtitle: "항공·관광 충격",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "자원 75", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "현지 생산", role: "35", x: 2, y: 76, tone: "muted" },
          { id: "R1", label: "해외 송금", role: "25→20", x: 158, y: 76, tone: "warn" },
          { id: "L2", label: "관광", role: "30→10", x: 2, y: 150, tone: "warn" },
          { id: "R2", label: "지원금", role: "10", x: 158, y: 150, tone: "muted" },
        ],
        highlight: ["R1", "L2"],
      },
      takeaway: "**해외 송금**과 **관광**이 줄어 75가 남는다",
      narration: "(가정) 관광이 10, 해외 송금이 20으로 줄고 나머지가 같으면 총액은 75다.",
      mentions: ["해외 송금", "관광"],
    },
    {
      label: "성격",
      title: "어느 나라의 통계가 아니다",
      subtitle: "장부의 용도",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "설명용 장부", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "토지·해양", role: "권리", x: 2, y: 76, tone: "accent" },
          { id: "R1", label: "외부 연결", role: "이동·관광·재원", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "L1", to: "R1" }],
        highlight: ["L1", "R1"],
      },
      takeaway: "**토지·해양** 권리와 **외부 연결**을 보려는 장부다",
      narration: "특정 나라 통계가 아니다. 토지·해양의 권리가 이동·관광·공공재원 같은 외부 연결에 어떻게 닿는지 보려고 만든 설명용 장부다.",
      mentions: ["토지·해양", "외부 연결"],
    },
  ],
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-oce-pict",
  tag: "4절 긴 흐름",
  question: "무엇이 겹쳐 왔을까?",
  scenes: [
    {
      label: "정착 전",
      title: "섬과 대륙 사이에 망이 있었다",
      subtitle: "유럽 정착 이전",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "교환망", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "물건", role: "식량·도구·원료", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "지식과 의무", role: "노래까지", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "L1", to: "R1", dir: "none" }],
        highlight: ["L1", "R1"],
      },
      takeaway: "**물건**만이 아니라 **지식과 의무**도 움직였다",
      narration: "유럽 정착 전에도 식량·도구·원료 같은 물건과 지식과 의무, 노래가 이동하는 망이 있었다.",
      mentions: ["물건", "지식과 의무", "노래"],
    },
    {
      label: "전환",
      title: "정착민 정부가 땅을 다시 나눈다",
      subtitle: "철도·항구·자본",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "토지 배분", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "토지 배분", role: "철도·항구", x: 2, y: 76, tone: "accent" },
          { id: "R1", label: "수출", role: "양모·금·농산물", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "원주민", role: "토지·생계 상실", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "L1", to: "R1" }, { from: "R1", to: "R2", dir: "none" }],
        highlight: ["L1", "R2"],
      },
      takeaway: "**토지 배분**과 **수출**은 **원주민**의 상실과 함께 갔다",
      narration: "정착민 정부는 토지 배분에 이어 철도와 항구를 지어 영국 자본과 양모·금·농산물 수출을 연결했고, 그러면서 원주민의 토지와 생계를 빼앗았다.",
      mentions: ["토지 배분", "수출", "원주민"],
    },
    {
      label: "20세기",
      title: "두 갈래의 길로 갈린다",
      subtitle: "복지·재편과 섬 국가",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "20세기", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "호주·NZ", role: "복지→재편", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "태평양 섬", role: "외부소득 조합", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "감당할 것", role: "재난·운송비", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "R1", to: "R2" }],
        highlight: ["R1", "R2"],
      },
      takeaway: "**호주·NZ**와 **태평양 섬**은 다른 길을 걸었다",
      narration: "호주·NZ는 보호와 복지를 넓혔다가 아시아 시장으로 재편했다. 태평양 섬 국가는 외부소득을 조합하며 기후재난과 큰 운송비를 감당한다.",
      mentions: ["호주·NZ", "태평양 섬"],
    },
  ],
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-oce-need",
  tag: "5절 두 장부",
  question: "늘면 모두 이득일까?",
  scenes: [
    {
      label: "두 결과",
      title: "한 전환이 두 결과를 만든다",
      subtitle: "보상 없는 토지 전환",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "토지 전환", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "새 자산", role: "시장가치", x: 2, y: 76, tone: "store" },
          { id: "R1", label: "옛 권리", role: "사냥·의례·자치", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "L1", to: "R1", dir: "none" }],
        highlight: ["L1", "R1"],
      },
      takeaway: "**새 자산**이 늘어도 **옛 권리**의 손실은 남는다",
      narration: "목장·광산·도시의 시장가치가 새 자산으로 늘어도 사냥·어업·의례와 자치 같은 옛 권리는 사라질 수 있다.",
      mentions: ["새 자산", "옛 권리"],
    },
    {
      label: "법",
      title: "권리 문제는 법의 연표에 남았다",
      subtitle: "조약·판결·법",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "1840→1993", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "와이탕이", role: "1840 조약", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "마보 판결", role: "1992", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "권원법", role: "1993", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "R1", to: "R2" }],
        highlight: ["L1", "R1", "R2"],
      },
      takeaway: "**와이탕이**, **마보 판결**, **권원법**이 연표를 잇는다",
      narration: "1840년 와이탕이 조약, 1992년 마보 판결, 1993년 원주민 권원법이 토지 권리를 다룬 기록이다. 뉴질랜드와 호주는 서로 다른 나라의 경로다.",
      mentions: ["와이탕이", "마보 판결", "권원법"],
    },
    {
      label: "섬",
      title: "외부소득은 충격도 함께 전한다",
      subtitle: "작은 섬의 현금",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "완충력", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "현금·일자리", role: "관광·송금", x: 2, y: 76, tone: "store" },
          { id: "R1", label: "충격 통로", role: "항공·해외 노동", x: 158, y: 76, tone: "warn" },
          { id: "R2", label: "완충 수단", role: "자산·이주권", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "L1", to: "R1" }, { from: "R1", to: "R2", dir: "none" }],
        highlight: ["R1", "R2"],
      },
      takeaway: "**완충 수단**까지 봐야 취약한지 판단할 수 있다",
      narration: "관광과 송금은 현금·일자리를 주지만 항공·호텔·해외 노동시장의 충격 통로가 된다. 자산, 이주권, 재정지원, 지역 식량·에너지 같은 완충 수단을 함께 본다.",
      mentions: ["현금·일자리", "충격 통로", "완충 수단"],
    },
  ],
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-oce-name",
  tag: "6절 세 이름",
  question: "무엇이라 부를까?",
  scenes: [
    {
      label: "친족경제",
      title: "생산과 교환이 관계에 묶인다",
      subtitle: "첫째 이름",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "첫째 이름", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "친족경제", role: "원주민", x: 2, y: 76, tone: "accent" },
          { id: "R1", label: "묶는 것", role: "친족·의례·세대", x: 158, y: 76, tone: "base" },
        ],
        edges: [{ from: "L1", to: "R1", dir: "none" }],
        highlight: ["L1", "R1"],
      },
      takeaway: "**친족경제**는 **친족·의례·세대**의 책임과 연결된다",
      narration: "원주민 친족경제에서는 생산·교환·토지 관리가 친족·의례·세대의 책임과 이어진다.",
      mentions: ["친족경제", "친족·의례·세대"],
    },
    {
      label: "토지 전환",
      title: "영토를 수출 생산지로 바꾼다",
      subtitle: "둘째 이름",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "둘째 이름", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "토지 전환", role: "정착민 수출", x: 2, y: 76, tone: "accent" },
          { id: "R1", label: "바뀐 땅", role: "임대·목장·광산", x: 158, y: 76, tone: "base" },
        ],
        edges: [{ from: "L1", to: "R1" }],
        highlight: ["L1", "R1"],
      },
      takeaway: "**토지 전환**은 공동체 영토를 **임대·목장·광산**으로 바꿨다",
      narration: "정착민 수출 토지 전환은 공동체 영토를 왕령지와 임대·목장·광산으로 바꿔 외부 시장 상품을 생산한 과정이다.",
      mentions: ["토지 전환", "임대·목장·광산"],
    },
    {
      label: "소득 조합",
      title: "여러 흐름을 더해 장부를 유지한다",
      subtitle: "셋째 이름",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "셋째 이름", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "소득 조합", role: "섬 외부소득", x: 2, y: 76, tone: "accent" },
          { id: "R1", label: "MIRAB", role: "1985 원형", x: 158, y: 76, tone: "base" },
          { id: "R2", label: "더한 항목", role: "관광·어업권", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "R1", to: "R2" }, { from: "L1", to: "R1", dir: "none" }],
        highlight: ["R1", "R2"],
      },
      takeaway: "**소득 조합**은 **MIRAB**에 **관광·어업권**을 더해 넓힌 말이다",
      narration: "섬 외부소득 조합의 원형은 버트럼과 워터스의 MIRAB 모형이며, 이 글은 여기에 관광·어업권을 더해 넓혀 쓴다.",
      mentions: ["소득 조합", "MIRAB", "관광·어업권"],
    },
  ],
};

export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "hi-oc-mech",
  tag: "7절 권리와 현금",
  question: "권리는 어떻게 돈이 될까?",
  scenes: [
    {
      label: "대륙",
      title: "토지가 담보와 수출 기반이 된다",
      subtitle: "호주·뉴질랜드",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "대륙", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "토지 권리", role: "임대·소유", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "담보·수출", role: "목장·농장·광산", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "L1", to: "R1" }],
        highlight: ["L1", "R1"],
      },
      takeaway: "**토지 권리**가 **담보·수출**의 바탕이 됐다",
      narration: "호주·뉴질랜드에서는 토지 임대와 소유권이 목장·농장·광산을 담보·수출의 기반으로 만들었다.",
      mentions: ["토지 권리", "담보·수출"],
    },
    {
      label: "배분",
      title: "가격과 몫은 서로 다르게 정해진다",
      subtitle: "항구·은행·수요",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "가격과 몫", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "가격 형성", role: "영국·아시아 수요", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "몫의 배분", role: "임금·세금·이익", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "원주민", role: "토지 상실", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "L1", to: "R1" }, { from: "R1", to: "R2", dir: "none" }],
        highlight: ["R1", "R2"],
      },
      takeaway: "**몫의 배분**에서 **원주민**은 토지를 잃었다",
      narration: "항구·철도·은행과 영국·아시아 수요가 가격 형성을 맡았고, 몫의 배분은 임금·세금·기업 이익과 원주민의 토지 상실로 갈렸다.",
      mentions: ["가격 형성", "몫의 배분", "원주민"],
    },
    {
      label: "섬",
      title: "바다와 사람이 현금을 만든다",
      subtitle: "태평양 섬",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "섬", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "네 흐름", role: "어업권·송금 등", x: 2, y: 76, tone: "accent" },
          { id: "R1", label: "대는 곳", role: "서비스·수입품", x: 158, y: 76, tone: "base" },
          { id: "R2", label: "동시 충격", role: "재난·항공 중단", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "L1", to: "R1" }, { from: "R1", to: "R2", dir: "none" }],
        highlight: ["L1", "R2"],
      },
      takeaway: "**동시 충격**은 **네 흐름**을 함께 흔들 수 있다",
      narration: "배타적경제수역의 어업권, 송금, 관광객 지출, 공여 자금이라는 네 흐름이 정부 서비스와 수입 식품·연료를 댄다. 사이클론·화산·해수면·항공 중단 같은 동시 충격이 올 수 있다.",
      mentions: ["네 흐름", "동시 충격"],
    },
  ],
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-oce-src",
  tag: "8절 원문",
  question: "기록은 무엇을 말할까?",
  scenes: [
    {
      label: "교환",
      title: "물건 너머까지 망을 탔다",
      subtitle: "NSW Treasury",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "원문", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "식량·원료", role: "물건", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "지식·노래", role: "혼인 상대까지", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "조직 원리", role: "친족·의례", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "L1", to: "R1", dir: "none" }, { from: "R1", to: "R2", dir: "none" }],
        highlight: ["R1", "R2"],
      },
      takeaway: "**지식·노래**의 교환을 **친족·의례**가 조직했다",
      narration: "NSW Treasury의 원주민 경제사는 식량·원료뿐 아니라 지식·노래와 혼인 상대까지 교환망을 따라 움직였고 친족·의례가 경제 관계를 조직했다고 설명한다.",
      mentions: ["식량·원료", "지식·노래", "친족·의례"],
    },
    {
      label: "적응",
      title: "빼앗긴 뒤에도 적응했다",
      subtitle: "식민 확장 이후",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "식민 이후", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "빼앗김", role: "토지·자원", x: 2, y: 76, tone: "warn" },
          { id: "R1", label: "적응", role: "어업·관광 등", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "자율성", role: "지키려 함", x: 158, y: 150, tone: "base" },
        ],
        edges: [{ from: "L1", to: "R1" }, { from: "R1", to: "R2" }],
        highlight: ["R1", "R2"],
      },
      takeaway: "**빼앗김** 뒤에도 **적응**하며 **자율성**을 지키려 했다",
      narration: "식민지 확장은 토지와 자원의 빼앗김을 낳았다. 원주민은 어업·관광·임대·목축 등으로 적응하고 자율성을 지키려 했다.",
      mentions: ["빼앗김", "적응", "자율성"],
    },
    {
      label: "범위",
      title: "이 개관이 대신하지 않는 곳",
      subtitle: "읽을 때의 한계",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "범위", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "NSW 자료", role: "정부 개관", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "더할 자료", role: "당사자 기록", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "L1", to: "R1" }],
        highlight: ["R1"],
      },
      takeaway: "**NSW 자료**에 지역별 **당사자 기록**을 더해야 한다",
      narration: "NSW 자료는 사례와 보존 범위를 가진 정부 개관이다. 대륙 전체, 마오리, 태평양 섬은 당사자 기록을 더해 읽는다.",
      mentions: ["NSW 자료", "당사자 기록"],
    },
  ],
};

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-oce-comp",
  tag: "9절 섬의 수입",
  question: "섬 수입은 다 같을까?",
  scenes: [
    {
      label: "두 유형",
      title: "외부소득의 바탕이 다르다",
      subtitle: "World Bank 보고서",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "두 유형", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "관광·송금", role: "팔라우 등 4국", x: 2, y: 76, tone: "accent" },
          { id: "R1", label: "주권 수입", role: "FSM 등 5국", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "따로 다룸", role: "피지·솔로몬", x: 158, y: 150, tone: "base" },
        ],
        highlight: ["L1", "R1", "R2"],
      },
      takeaway: "**관광·송금**과 **주권 수입** 경제를 가른다",
      narration: "보고서는 팔라우·사모아·통가·바누아투의 관광·송금 중심 경제와, 미크로네시아연방 등 다섯 나라의 주권 수입 중심 경제를 구분한다. 피지와 솔로몬제도는 따로 다룬다.",
      mentions: ["관광·송금", "주권 수입", "팔라우", "피지"],
    },
    {
      label: "날",
      title: "어업 수입의 단위는 하루다",
      subtitle: "선박조업일제도",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "하루 단위", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "연간 상한", role: "TAE", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "나라별 몫", role: "거래 가능", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "흔드는 것", role: "가격·어군·입찰", x: 158, y: 150, tone: "warn" },
        ],
        edges: [{ from: "L1", to: "R1" }, { from: "R1", to: "R2", dir: "none" }],
        highlight: ["L1", "R1"],
      },
      takeaway: "**연간 상한**을 **나라별 몫**으로 나눠 날을 판다",
      narration: "연간 상한인 총허용노력(TAE)을 나라별 몫으로 배분한다. 수입은 참치 가격·어군 이동·입찰 경쟁에 따라 달라진다.",
      mentions: ["연간 상한", "TAE", "나라별 몫", "어군", "입찰"],
    },
    {
      label: "범위",
      title: "현재 정책 분석이라는 경계",
      subtitle: "장기 역사와 잇기",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "현재 분석", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "현금흐름", role: "2026 보고서", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "장기 자료", role: "행정·독립·권리", x: 158, y: 76, tone: "accent" },
        ],
        edges: [{ from: "R1", to: "L1" }],
        highlight: ["R1"],
      },
      takeaway: "**현금흐름**은 **장기 자료**의 변화와 이어 읽어야 한다",
      narration: "이 분류는 오세아니아 전체의 역사 모형이 아니다. 식민 행정·독립·이주권·토지와 해양 권리의 변화를 담은 장기 자료에 지금의 현금흐름을 연결해야 한다.",
      mentions: ["현금흐름", "장기 자료"],
    },
  ],
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-oce-lim",
  tag: "10절 한계",
  question: "평균 하나로 될까?",
  scenes: [
    {
      label: "나라 사이",
      title: "규모와 제도가 다르다",
      subtitle: "평균 하나의 함정",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "평균 밖", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "호주", role: "광물·서비스", x: 2, y: 76, tone: "base" },
          { id: "R1", label: "뉴질랜드", role: "농식품·관광", x: 158, y: 76, tone: "base" },
          { id: "L2", label: "파푸아뉴기니", role: "자원·농촌", x: 2, y: 150, tone: "base" },
          { id: "R2", label: "작은 섬", role: "외부소득", x: 158, y: 150, tone: "base" },
        ],
        highlight: ["L1", "R1", "L2", "R2"],
      },
      takeaway: "**호주**와 **작은 섬**을 한 평균으로 묶지 않는다",
      narration: "호주, 뉴질랜드, 파푸아뉴기니, 작은 섬 국가는 소득의 바탕과 규모·제도가 다르다.",
      mentions: ["호주", "뉴질랜드", "파푸아뉴기니", "작은 섬"],
    },
    {
      label: "나라 안",
      title: "같은 나라에서도 결과가 갈린다",
      subtitle: "주민 사이의 차이",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "나라 안", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "주민 집단", role: "원주민·이주자", x: 2, y: 76, tone: "accent" },
          { id: "R1", label: "다른 결과", role: "토지·임금·건강", x: 158, y: 76, tone: "warn" },
        ],
        edges: [{ from: "L1", to: "R1" }],
        highlight: ["L1", "R1"],
      },
      takeaway: "**주민 집단**에 따라 **다른 결과**가 나온다",
      narration: "한 나라 안에서도 원주민·정착민·최근 이주자의 토지·임금·건강 결과는 같지 않다.",
      mentions: ["주민 집단", "다른 결과", "원주민"],
    },
    {
      label: "빈칸",
      title: "75라는 장부가 못 담는 것",
      subtitle: "함께 기록할 것",
      diagram: {
        nodes: [
          { id: "rec", label: "기록 한 줄", role: "가정 75", x: 2, y: 2, tone: "accent" },
          { id: "L1", label: "비공식 몫", role: "돌봄·자급·바다", x: 2, y: 76, tone: "warn" },
          { id: "R1", label: "함께 볼 것", role: "환율·부채·재난", x: 158, y: 76, tone: "accent" },
          { id: "R2", label: "지원 조건", role: "지원금의 조건", x: 158, y: 150, tone: "accent" },
        ],
        edges: [{ from: "L1", to: "R1", dir: "none" }],
        highlight: ["L1", "R1", "R2"],
      },
      takeaway: "**비공식 몫**과 **지원 조건**까지 적어야 한다",
      narration: "100에서 75로 줄어드는 장부는 충격 경로를 보는 가정이다. 비공식 몫, 환율·부채·재난 피해, 지원금의 조건을 함께 기록해야 한다.",
      mentions: ["비공식 몫", "환율·부채·재난", "지원 조건"],
    },
  ],
};
