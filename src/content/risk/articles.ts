import type { Article } from "../types";

export const riskArticles: Article[] = [
  {
    slug: "risk-diversification-and-pricing",
    title: "분산투자로 줄어드는 위험과 요구 수익률을 정하는 위험",
    subcategory: "risk-portfolio",
    sections: [
      {
        id: "overview",
        title: "여러 종목에 나눠도 남는 위험이 있다",
      },
      {
        id: "measuring-risk",
        title: "1. 수익률이 평균에서 얼마나 흩어졌는지 잰다",
      },
      {
        id: "covariance",
        title: "2. 두 자산의 상관이 낮을수록 변동성이 더 줄어든다",
        subsections: [
          { id: "many-assets", title: "종목 수가 늘면 어떤 위험이 남을까?" },
        ],
      },
      {
        id: "systematic-risk",
        title: "3. 시장과 함께 움직이는 위험에만 왜 보상이 붙을까?",
      },
      {
        id: "capm",
        title: "4. 베타로 시장 위험을 재고 할인율 r을 구한다",
        subsections: [
          { id: "applying-r", title: "요구 수익률을 할인율로 쓸 때 무엇을 확인할까?" },
        ],
      },
      {
        id: "boundary",
        title: "위기에 상관이 오르면 분산투자의 효과가 줄어든다",
      },
    ],
    component: () => import("@/pages/articles/risk/risk-diversification-and-pricing"),
  },
  {
    slug: "capital-requirements-and-systemic-risk",
    title: "은행에 자본을 미리 쌓게 하는 이유와 손실이 번지는 경로",
    subcategory: "risk-capital",
    sections: [
      {
        id: "overview",
        title: "한 은행의 손실이 다른 은행으로 번지는 과정",
      },
      {
        id: "why-regulate",
        title: "1. 은행이 내린 결정에 다른 사람도 비용을 치른다",
      },
      {
        id: "loss-absorption",
        title: "2. 자산에서 부채를 뺀 자기자본이 먼저 손실을 흡수한다",
      },
      {
        id: "rwa",
        title: "3. 은행이 보유한 자산의 위험에 따라 요구 자본을 계산한다",
        subsections: [
          { id: "gaming-the-weights", title: "분모가 줄어도 실제 위험이 그대로라면?" },
        ],
      },
      {
        id: "liquidity",
        title: "4. 자본이 충분한 은행도 오늘 내줄 현금이 모자랄 수 있다",
        subsections: [
          { id: "two-axes", title: "자본과 유동성은 각각 어떤 위험에 대비할까?" },
        ],
      },
      {
        id: "boundary",
        title: "경기가 나쁠 때 대출을 더 줄이는 악순환에 어떻게 대비할까?",
      },
    ],
    component: () =>
      import("@/pages/articles/risk/capital-requirements-and-systemic-risk"),
  },
  {
    slug: "margin-collateral-and-leverage",
    title: "담보와 증거금 때문에 최종 손익을 알기 전에 현금이 필요한 이유",
    subcategory: "risk-collateral",
    sections: [{"id": "overview", "title": "1. 가격이 회복되기 전에 오늘 갚을 돈부터 마련해야 한다"}, {"id": "black-box", "title": "2. 대출자는 매일 자산 가치와 빚을 비교한다"}, {"id": "case", "title": "3. 자산이 100억 원에서 90억 원으로 줄면 자기 몫은 절반이 된다"}, {"id": "picture", "title": "4. 자기 몫이 남아 있어도 담보는 부족할 수 있다"}, {"id": "need", "title": "5. 담보를 팔기까지 가격이 더 내릴 수 있어 대출 한도를 둔다"}, {"id": "names", "title": "6. 레버리지와 담보 여력은 무엇을 나타낼까?"}, {"id": "mechanism", "title": "7. 빚을 갚거나 담보를 더 맡기거나 보유 자산을 팔 때 각각 얼마가 필요할까?"}, {"id": "source", "title": "8. 미국 증권사는 신용계좌의 자산을 사전 연락 없이 팔 수 있다"}, {"id": "comparison", "title": "9. 선물은 기초자산을 사지 않아도 정산할 현금이 필요하다"}, {"id": "limits", "title": "10. 매도가 몰리면 다른 투자자도 담보가 부족해질 수 있다"}],
    component: () => import("@/pages/articles/risk/margin-collateral-and-leverage"),
  },
];
