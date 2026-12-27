import type { Article } from "../types";

export const institutionsArticles: Article[] = [
  {
    slug: "insurance-risk-pooling",
    title: "보험은 작은 보험료를 모아 큰 손실을 나누지만 모든 위험을 없애지는 못한다",
    subcategory: "institutions-risk",
    sections: [{"id": "overview", "title": "S · 혼자 감당하기 어려운 손실을 어떻게 나눌까?"}, {"id": "black-box", "title": "B · 가입자가 낸 돈을 모아 사고가 났을 때 지급한다"}, {"id": "case", "title": "0 · 1천 명이 10만 원씩 내고 20명이 300만 원씩 받는다"}, {"id": "picture", "title": "1 · 사고가 나면 어떤 계약에서 돈을 받을 수 있을까?"}, {"id": "need", "title": "2 · 보장 범위가 달라지면 가입할 사람과 가입 뒤 행동도 바뀐다"}, {"id": "names", "title": "3 · 보험료와 보험금, 면책과 한도, 자기부담금"}, {"id": "mechanism", "title": "4 · 손실 300만 원을 보험금 230만 원과 본인 부담 70만 원으로 나눈다"}, {"id": "source", "title": "5 · NAIC가 설명하는 보험의 출발점은 계약이다"}, {"id": "comparison", "title": "6 · 미국의 일반 주택보험과 홍수보험이 보장하는 범위"}, {"id": "limits", "title": "7 · 500명이 동시에 손해를 입으면 모은 돈으로 충분할까?"}],
    component: () => import("@/pages/articles/institutions/insurance-risk-pooling"),
  },
  {
    slug: "healthcare-payment-systems",
    title: "의료비는 환자·보험자·정부·병원 사이를 돌아서 움직인다",
    subcategory: "institutions-risk",
    sections: [{"id": "overview", "title": "S · 창구에서 2만 원을 냈다면 병원은 얼마를 받았을까?"}, {"id": "black-box", "title": "B · 미리 모은 돈과 창구에서 낸 돈이 병원에서 합쳐진다"}, {"id": "case", "title": "0 · 진료비 10만 원 중 환자가 2만 원, 공동 재원이 8만 원을 낸다"}, {"id": "picture", "title": "1 · 청구를 받으면 자격과 보장 대상, 가격을 확인한다"}, {"id": "need", "title": "2 · 아프면 치료비가 늘고 일해서 버는 돈은 줄 수 있다"}, {"id": "names", "title": "3 · 의료 재정의 세 가지 기능은 재원 조달, 위험 풀 형성, 구매다"}, {"id": "mechanism", "title": "4 · 건별 지급과 묶음 지급은 같은 두 번의 진료를 어떻게 셀까?"}, {"id": "source", "title": "5 · WHO가 말하는 위험 공유와 진료비 8만 원의 출처"}, {"id": "comparison", "title": "6 · 한국과 잉글랜드, 미국에서 지급 규칙을 적용하는 범위"}, {"id": "limits", "title": "7 · 비용이 줄었을 때 대기 시간과 건강은 어떻게 달라졌을까?"}],
    component: () => import("@/pages/articles/institutions/healthcare-payment-systems"),
  },
  {
    slug: "public-budget-and-taxes",
    title: "세금은 국가가 서비스를 사는 돈이고 예산은 우선순위의 기록이다",
    subcategory: "institutions-country",
    sections: [{"id": "overview", "title": "S · 정부가 올해 쓴 돈 중 나중에 갚을 돈은 얼마일까?"}, {"id": "black-box", "title": "B · 걷고 빌린 돈을 승인받은 목적에 따라 지급한다"}, {"id": "case", "title": "0 · 세금 80과 새로 빌린 돈 20으로 지출 100을 맞춘다"}, {"id": "picture", "title": "1 · 올해 쓴 서비스와 앞으로도 쓸 자산"}, {"id": "need", "title": "2 · 도로가 생겨도 당장 지급할 현금은 모자랄 수 있다"}, {"id": "names", "title": "3 · 세입과 비용, 자산 취득과 금융 조달"}, {"id": "mechanism", "title": "4 · 같은 해에 순운영수지 0과 순차입 20이 함께 나오는 이유"}, {"id": "source", "title": "5 · IMF의 정의로 순운영수지를 계산한다"}, {"id": "comparison", "title": "6 · 중앙정부만 셀까, 지방정부와 사회보험도 넣을까?"}, {"id": "limits", "title": "7 · 부채의 통화와 만기에 따라 재정 여력이 달라진다"}],
    component: () => import("@/pages/articles/institutions/public-budget-and-taxes"),
  },
  {
    slug: "education-skills-and-signals",
    title: "교육은 기술을 만들고 자격을 보여 주지만 두 효과는 다르다",
    subcategory: "institutions-capacity",
    sections: [{"id": "overview", "title": "S · 배워서 일을 더 잘하게 됐을까, 원래 잘하던 일을 보여 줬을까?"}, {"id": "black-box", "title": "B · 배우는 사람과 가르치는 곳, 채용하는 사람"}, {"id": "case", "title": "0 · 학비 1천만 원과 공부하느라 벌지 못한 2천만 원"}, {"id": "picture", "title": "1 · 같은 사람이 수업 뒤에 더 잘하는 일"}, {"id": "need", "title": "2 · 짧은 면접으로 알기 어려운 능력을 어떻게 판단할까?"}, {"id": "names", "title": "3 · 인적자본 축적과 신호 효과, 기회비용"}, {"id": "mechanism", "title": "4 · 3천만 원을 연 200만 원으로 나누면 15년이 걸린다"}, {"id": "source", "title": "5 · OECD는 학비가 처음 어디서 나왔는지 구분한다"}, {"id": "comparison", "title": "6 · 영국의 소득 연계 상환에서는 대출 잔액 외에 무엇을 볼까?"}, {"id": "limits", "title": "7 · 졸업자의 평균 임금 차이가 내게도 생길까?"}],
    component: () => import("@/pages/articles/institutions/education-skills-and-signals"),
  },
  {
    slug: "media-attention-and-public-belief",
    title: "정보는 사실이 전달되는 길과 주목을 파는 시장을 동시에 지난다",
    subcategory: "institutions-country",
    sections: [{"id": "overview", "title": "S · 사람들이 보는 정보의 순서도 시장을 움직일 수 있습니다"}, {"id": "black-box", "title": "B · 정보가 제작자와 배치 담당을 거쳐 독자에게 갑니다"}, {"id": "case", "title": "0 · 100개 중 10개가 반복 보이는 화면을 가정합니다"}, {"id": "picture", "title": "1 · 순서가 바뀌면 보지 못한 정보도 생깁니다"}, {"id": "need", "title": "2 · 취재비를 회수하는 방식이 제작과 배치에 영향을 줍니다"}, {"id": "names", "title": "3 · 노출과 수입, 원인을 구별하는 이름을 붙입니다"}, {"id": "mechanism", "title": "4 · 1천 회 노출에서 20번 클릭과 2건 구매를 분리합니다"}, {"id": "source", "title": "5 · EU 원문은 추천의 주요 기준을 설명하게 합니다"}, {"id": "comparison", "title": "6 · 미국의 광고 관계 공개는 추천 기준 공개와 다른 질문입니다"}, {"id": "limits", "title": "7 · 같은 관심을 가진 비교 대상이 없으면 원인을 확정하기 어렵습니다"}],
    component: () => import("@/pages/articles/institutions/media-attention-and-public-belief"),
  },
  {"slug": "how-to-read-a-country", "title": "어느 나라든 일곱 장부로 읽는 법", "subcategory": "institutions-country", "sections": [{"id": "overview", "title": "나라의 별명보다 누가 벌고 누가 부담하는지 봅니다"}, {"id": "black-box", "title": "사람·물건·돈이 국경을 오가고 결정이 그 흐름을 바꿉니다"}, {"id": "case", "title": "수출 100·밖에서 산 부품 60·갚을 외화 30을 놓습니다"}, {"id": "picture", "title": "판매 100에서 밖으로 60이 나가고 안쪽에 40이 남습니다"}, {"id": "need", "title": "전력 부족은 생산뿐 아니라 생활과 정치에도 닿습니다"}, {"id": "names", "title": "일곱 장부는 따로 적고 서로 연결합니다"}, {"id": "mechanism", "title": "A국의 40이 생활과 상환 능력이 되려면 조건이 더 필요합니다"}, {"id": "source", "title": "World Bank의 자료 설명을 A국 장부에 적용합니다"}, {"id": "comparison", "title": "250개 국가·지역을 같은 질문으로 탐색합니다"}, {"id": "limits", "title": "국가에 관한 주장은 틀릴 수 있는 질문으로 바꿉니다"}], "component": () => import("@/pages/articles/institutions/how-to-read-a-country")},
  {"slug": "population-migration-and-care", "title": "인구·이주·돌봄은 사람 수를 일할 시간과 생활 수요로 바꾼다", "subcategory": "institutions-capacity", "sections": [{"id": "overview", "title": "인구가 같은 두 마을에 같은 가게가 필요할까?"}, {"id": "black-box", "title": "새로 이사 오는 사람도 있고 남아서 나이를 먹는 사람도 있다"}, {"id": "case", "title": "마을의 100명과 한 가구의 하루 8시간"}, {"id": "picture", "title": "출생과 사망, 전입과 전출을 나눠 세는 이유"}, {"id": "need", "title": "같은 나이라도 일할 수 있는 조건이 다르다"}, {"id": "names", "title": "인구 장부와 연령 부양비, 돌봄 노동"}, {"id": "mechanism", "title": "마을 인구 102명과 가구에 더 남은 1만 원은 어떻게 계산했을까?"}, {"id": "source", "title": "UN은 같은 나이의 사람들을 한 해씩 옮겨 센다"}, {"id": "comparison", "title": "ILO의 돌봄 범위에는 집에서 가족을 돌본 4시간도 들어간다"}, {"id": "limits", "title": "인구의 연령 구성만으로 나라의 앞날을 알 수 있을까?"}], "component": () => import("@/pages/articles/institutions/population-migration-and-care")},
  {"slug": "culture-norms-and-coordination", "title": "문화와 규범은 서로의 행동을 예상하고 함께 일하는 방식을 바꾼다", "subcategory": "institutions-country", "sections": [{"id": "overview", "title": "계약서에 적지 않은 기대도 사람의 선택을 바꾼다"}, {"id": "black-box", "title": "돈을 모아 청소한 결과가 다음 달의 선택을 바꾼다"}, {"id": "case", "title": "가게 10곳이 2만 원씩 모아 청소비 16만 원을 낸다"}, {"id": "picture", "title": "깨끗한 거리만 봐서는 어느 가게가 회비를 냈는지 알 수 없다"}, {"id": "need", "title": "회비를 나누는 기준과 기록을 확인하고 고치는 방법"}, {"id": "names", "title": "사회 규범에는 다른 가게가 어떻게 행동할지에 대한 기대도 들어 있다"}, {"id": "mechanism", "title": "미납이 2곳에서 3곳이 되는 순간"}, {"id": "source", "title": "같은 나라 안에서도 때와 장소에 따라 규칙이 달라진다"}, {"id": "comparison", "title": "회비가 잘 걷히는 시장에서 누가 발언할 수 있을까?"}, {"id": "limits", "title": "문화라는 한마디에 가려지는 비용과 권력"}], "component": () => import("@/pages/articles/institutions/culture-norms-and-coordination")},
  {"slug": "evidence-measurement-and-causality", "title": "숫자를 믿기 전에 무엇을 재고 무엇과 비교했는지 묻는다", "subcategory": "institutions-capacity", "sections": [{"id": "overview", "title": "전기 사용량이 10에서 8로 줄면 장치 덕분일까?"}, {"id": "black-box", "title": "어느 집에서 어떻게 재고 무엇과 비교할까?"}, {"id": "case", "title": "A와 B 각각 10가구의 하루 평균 사용량은 처음에 10kWh로 같았다"}, {"id": "picture", "title": "A의 변화에서 B의 변화를 한 번 더 뺀다"}, {"id": "need", "title": "계기와 집의 특성, 같은 시기에 일어난 변화가 비교에 미치는 영향"}, {"id": "names", "title": "반복성과 반사실, 교란은 어떤 문제를 가리킬까?"}, {"id": "mechanism", "title": "추가로 줄어든 1을 장치 효과로 해석하는 조건"}, {"id": "source", "title": "NIST의 반복 측정 조건으로 계기 기록을 확인한다"}, {"id": "comparison", "title": "무작위 배정은 이미 참여한 가구 중 누가 장치를 쓸지 정한다"}, {"id": "limits", "title": "효과의 크기와 불확실성, 적용 범위를 함께 밝힌다"}], "component": () => import("@/pages/articles/institutions/evidence-measurement-and-causality")},
];
