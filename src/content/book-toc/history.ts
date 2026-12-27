import type { CategoryBook } from "./types";

/** 역사의 다섯 분류를 세 권으로 묶었다. 세계사와 경제사는 category-reading-paths 순서를 따른다. */
export const HISTORY_BOOK: CategoryBook = {
  category: "testimony",
  title: "역사 목차",
  description: "돌에 새긴 숫자 한 줄에서 무엇을 알아낼 수 있을까? 사료를 읽는 법을 익히고 세계사에서 사람과 물자의 이동을 따라간다. 경제사에서는 같은 기록을 두고 누구에게 얼마가 돌아갔는지 묻는다.",
  goals: [
    {
      goal: "옛 기록을 어디까지 믿을지 가려 보고 싶다",
      volume: "sources",
    },
    {
      goal: "사람과 물자가 오가는 길이 어떻게 달라졌는지 알고 싶다",
      volume: "world",
    },
    {
      goal: "생산과 수출이 늘 때 누구 몫이 커졌는지 확인하고 싶다",
      volume: "economies",
    },
  ],
  volumes: [
    {
      id: "sources",
      title: "사료 읽기",
      question: "같은 전쟁사에 실린 연설과 병력 수를 어떻게 읽을까?",
      howToRead: [
        "저자가 연설을 어떻게 옮겼는지 살핀 뒤 병력 수를 적은 절차를 되짚는다.",
        "돌기둥의 빈자리까지 읽고 나면 사료에 적힌 말과 후대에 보탠 해석을 가릴 수 있다.",
      ],
      guides: [
        {
          kind: "article",
          route: "testimony/speeches-were-reconstructed",
          label: "전쟁사에 실린 연설을 읽는 법",
        },
      ],
      parts: [
        {
          id: "source-reading",
          title: "사료와 주장",
          summary: "기록을 만든 사람부터 숫자를 얻은 절차와 후대의 해석까지 거슬러 올라간다.",
          chapters: [
            {
              id: "witness",
              title: "증언을 읽는 법",
              summary: "전쟁사에서 저자가 다시 쓴 말과 전해 들은 말, 직접 본 일을 가른다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "speeches-were-reconstructed",
                  "told-but-not-believed",
                  "the-writer-was-there",
                ],
              }
            },
            {
              id: "counts",
              title: "숫자의 출처",
              summary: "군대를 센 절차를 복원하고, 계산으로 얻은 총계와 법에서 정한 액수를 구분한다.",
              requires: [
                "witness",
              ],
              source: {
                kind: "list",
                main: [
                  "record-numbers/how-the-army-was-counted",
                  "record-numbers/what-the-total-cannot-tell",
                  "record-numbers/numbers-that-command",
                ],
              }
            },
            {
              id: "inference",
              title: "추론의 한계",
              summary: "폐허와 비문에 남은 흔적을 살피고, 후대에 붙인 번호와 이름의 뜻을 따진다.",
              requires: [
                "counts",
              ],
              source: {
                kind: "list",
                main: [
                  "inference-from-sources/ruins-mislead",
                  "inference-from-sources/the-gap-was-made",
                  "inference-from-sources/naming-the-past",
                ],
              }
            },
          ]
        },
      ]
    },
    {
      id: "world",
      title: "세계사",
      question: "길이 멀리 이어지면 누가 자원을 얻고 누가 결정에 참여할까?",
      howToRead: [
        "식량을 구해 나누는 일에서 출발해 도시와 제국이 먼 곳을 어떻게 이었는지 본다.",
        "교역로와 학교, 초원의 역사는 시기가 겹친다. 사람과 지식이 움직인 길을 나란히 비교한다.",
        "대양을 건너간 은부터 오늘날 화면에 뜨는 글까지, 길목마다 누가 선택권을 쥐었는지 묻는다.",
      ],
      guides: [
        {
          kind: "article",
          route: "global-history/human-dispersal-foraging-and-social-networks",
          label: "가뭄이 들면 어디서 식량을 구할까",
        },
      ],
      parts: [
        {
          id: "settlement",
          title: "이동과 정착",
          summary: "채집과 농경, 도시의 배급을 비교한 뒤 도로와 바닷길에서 사람과 지식의 이동을 살핀다.",
          chapters: [
            {
              id: "food",
              title: "먹을거리와 도시",
              summary: "먼 곳에서 식량을 구하고, 씨앗을 남기고, 창고의 곡물을 나누는 과정을 비교한다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "global-history/human-dispersal-foraging-and-social-networks",
                  "global-history/agriculture-settlement-and-neolithic-tradeoffs",
                  "global-history/cities-writing-rations-and-early-law",
                ],
              }
            },
            {
              id: "routes",
              title: "길과 지식",
              summary: "세금과 물자가 오간 길을 따라가며 문헌을 베끼고 가축을 기르는 데 필요한 조건도 따진다.",
              requires: [
                "food",
              ],
              source: {
                kind: "list",
                main: [
                  "global-history/empires-roads-taxes-and-law",
                  "global-history/trade-religion-and-translation-networks",
                  "global-history/monasteries-schools-manuscripts-and-knowledge-transmission",
                  "global-history/pastoral-mobility-steppe-empires-and-settled-frontiers",
                ],
              }
            },
          ]
        },
        {
          id: "borders",
          title: "바다와 국경",
          summary: "광산과 항구를 이은 길에서 강제 노동을 살피고, 정치와 정보에 참여할 기회를 누가 얻었는지 본다.",
          chapters: [
            {
              id: "citizens",
              title: "정복과 시민권",
              summary: "은을 캐는 노동과 결제의 이익을 나눠 보고, 권리 선언을 실제 선거인 명부와 대조한다.",
              source: {
                kind: "list",
                main: [
                  "global-history/conquest-disease-silver-and-oceanic-exchange",
                  "global-history/revolutions-citizenship-and-industrial-empires",
                ],
              }
            },
            {
              id: "participation",
              title: "동원과 참여",
              summary: "전시 가구와 독립국의 선택을 살핀 뒤, 열린 웹에서 누가 어떤 글을 보게 되는지 묻는다.",
              requires: [
                "citizens",
              ],
              source: {
                kind: "list",
                main: [
                  "global-history/world-wars-depression-and-mass-states",
                  "global-history/cold-war-decolonization-and-globalization",
                  "global-history/open-web-platform-curation-and-digital-divides",
                ],
              }
            },
          ]
        },
      ]
    },
    {
      id: "economies",
      title: "경제사",
      question: "장부의 합계에서 한 가구에 돌아가는 몫까지 어떻게 내려갈까?",
      howToRead: [
        "다시 고대의 곡물 창고에서 시작해 산업화와 국제 결제, 외채 위기까지 시간순으로 읽는다.",
        "2부부터는 지역과 주제에 따라 시기를 거슬러 간다. 같은 가격 변화도 가구와 정부에 미친 영향이 다르다.",
        "마지막에는 연금과 지역소득, 수출액을 직접 나눠 보고 통계에 잡힌 몫의 주인을 찾는다.",
      ],
      guides: [
        {
          kind: "article",
          route: "economic-history/agrarian-surplus-and-state",
          label: "창고의 곡물과 장부에 적힌 권리",
        },
      ],
      parts: [
        {
          id: "payment",
          title: "생산과 결제",
          summary: "곡물 배급과 은 대출에서 출발해 산업화와 국제 결제 뒤에 남는 비용을 살핀다.",
          chapters: [
            {
              id: "exchange",
              title: "곡물과 교역",
              summary: "창고의 재고와 상인의 빚을 따로 센 뒤 설탕 판매액에서 빠진 노동의 대가를 묻는다.",
              opening: "big-picture",
              source: {
                kind: "list",
                main: [
                  "economic-history/agrarian-surplus-and-state",
                  "economic-history/trade-credit-and-long-distance-networks",
                  "economic-history/colonial-plantations-slavery-and-extraction",
                ],
              }
            },
            {
              id: "debt",
              title: "산업과 외채",
              summary: "기계 한 대를 들일 때 드는 비용에서 한 나라의 수입 대금과 빚으로 범위를 넓힌다.",
              requires: [
                "exchange",
              ],
              source: {
                kind: "list",
                main: [
                  "economic-history/industrial-revolution-wages-and-energy",
                  "economic-history/gold-standard-depression-bretton-woods",
                  "economic-history/decolonization-oil-shocks-and-debt",
                ],
              }
            },
          ]
        },
        {
          id: "choices",
          title: "지역별 선택",
          summary: "농가와 공장이 생산을 늘릴 조건을 짚고 수출 가격이 떨어질 때 줄어드는 몫을 비교한다.",
          chapters: [
            {
              id: "investment",
              title: "아시아의 투자",
              summary: "중국 농가의 수확과 일본 공장의 자금, 남아시아 철도의 운송비를 각각 계산한다.",
              source: {
                kind: "list",
                main: [
                  "economic-history/china-since-1800-households-markets-and-reform",
                  "economic-history/japan-money-banks-industry-and-catchup",
                  "economic-history/south-asia-markets-colonial-railways-and-development-state",
                ],
              }
            },
            {
              id: "exports",
              title: "수출과 세금",
              summary: "작물과 석유를 팔아 세금과 이자를 치른 뒤 농가와 정부에 얼마가 남는지 본다.",
              requires: [
                "investment",
              ],
              source: {
                kind: "list",
                main: [
                  "economic-history/africa-slave-trades-colonial-tax-and-commodity-dependence",
                  "economic-history/mena-land-debt-oil-and-diversification",
                  "economic-history/latin-america-exports-import-substitution-and-debt",
                ],
              }
            },
          ]
        },
        {
          id: "households",
          title: "가계와 비용",
          summary: "토지와 가족의 변화가 생계에 미친 영향부터 보험과 물가가 바꾼 살림까지 살핀다.",
          chapters: [
            {
              id: "risk",
              title: "생계와 위험",
              summary: "마을의 공동 이용권과 돌봄을 살피고, 화재와 실직 같은 손실을 누가 나누는지 묻는다.",
              source: {
                kind: "list",
                main: [
                  "economic-history/land-rights-enclosure-rent-and-urbanization",
                  "economic-history/demography-family-economy-and-care",
                  "economic-history/firms-banks-insurance-and-institutional-investors",
                  "economic-history/labor-bargaining-social-insurance-and-welfare-state",
                ],
              }
            },
            {
              id: "prices",
              title: "물가와 운송",
              summary: "같은 장바구니를 사는 데 드는 돈과 상품 한 개에 붙는 운송비를 비교한다.",
              requires: [
                "risk",
              ],
              source: {
                kind: "list",
                main: [
                  "economic-history/great-inflation-disinflation-and-financialization",
                  "economic-history/containers-value-chains-platforms-and-climate-transition",
                ],
              }
            },
          ]
        },
        {
          id: "land",
          title: "땅과 이동",
          summary: "땅을 쓸 권리와 노동의 대가를 따지고, 수출길과 물길이 여러 지역의 살림에 남긴 차이를 읽는다.",
          chapters: [
            {
              id: "labour",
              title: "토지와 노동",
              summary: "북아메리카와 유럽의 사례에서 생산액과 노동자의 권리, 농가에 남은 몫을 따로 살핀다.",
              source: {
                kind: "list",
                main: [
                  "economic-history/north-america-land-slavery-railroads-and-mass-production",
                  "economic-history/europe-serfdom-states-industrialization-and-integration",
                ],
              }
            },
            {
              id: "livelihood",
              title: "교역과 생계",
              summary: "동남아시아의 수출과 중앙아시아의 물, 오세아니아의 관광 수입에서 현지 주민의 몫을 찾는다.",
              requires: [
                "labour",
              ],
              source: {
                kind: "list",
                main: [
                  "economic-history/southeast-asia-ports-plantations-and-export-industrialization",
                  "economic-history/central-asia-pastoralism-irrigation-planning-and-corridors",
                  "economic-history/oceania-indigenous-land-settler-exports-and-island-economies",
                ],
              }
            },
          ]
        },
        {
          id: "distribution",
          title: "제도와 분배",
          summary: "정부와 기업이 돈을 모으고 나누는 규칙을 확인한 뒤, 합계에서 실제 수령액을 가려낸다.",
          chapters: [
            {
              id: "claims",
              title: "채무와 배분",
              summary: "전쟁 뒤에 남은 빚에서 출발해 채권자와 조합원, 정책 대출을 받는 기업의 몫을 구분한다.",
              source: {
                kind: "list",
                main: [
                  "economic-history/war-finance-public-debt-and-welfare-state-capacity",
                  "economic-history/commercial-law-limited-liability-and-insolvency",
                  "economic-history/cooperatives-member-governance-and-surplus",
                  "economic-history/development-banks-mandates-credit-and-governance",
                ],
              }
            },
            {
              id: "measures",
              title: "통계 속 몫",
              summary: "연금의 분모를 바꾸고, 지역 생산과 수출에 담긴 소득이 누구에게 가는지 다시 센다.",
              requires: [
                "claims",
              ],
              source: {
                kind: "list",
                main: [
                  "economic-history/pay-as-you-go-pensions-demography-and-fiscal-balance",
                  "economic-history/regional-gdp-household-income-and-within-country-inequality",
                  "economic-history/gross-exports-domestic-value-added-and-supply-chain-rewiring",
                ],
              }
            },
          ]
        },
      ]
    },
  ]
};
