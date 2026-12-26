import { chain } from "../../../../../content/book-toc/flow/ai/articles/branch-chain.ts";

/** 절 머리 그림: hand(2절), real(3절), trend(4절), outside(5절), scores(7절). overview·asym은 pool·split 쇼츠. */
export const TVA_HAND_SHORT = {
  id: "tva-hand",
  ...chain({
    tag: "작은 셈", question: "64개 중 8개면?",
    nodes: [["one", "전문가 하나", "629만 개"], ["all", "올려 둠", "64개분"], ["use", "계산", "8개분"], ["share", "비율", "12.5%"]],
    scenes: [
      { label: "하나", title: "전문가 하나는 6,291,456개", subtitle: "은닉 2,048·중간 1,024(가정)", show: 3, on: ["one"], takeaway: "**전문가 하나**는 행렬 세 개다", narration: "게이트·업·다운 세 행렬을 곱해 전문가 하나의 크기가 나온다.", mentions: ["전문가 하나"] },
      { label: "메모리", title: "메모리는 64개분", subtitle: "402,653,184개", show: 3, on: ["all"], takeaway: "**올려 둠**은 전부를 센다", narration: "고르지 않은 전문가도 올려 둠에 들어간다.", mentions: ["올려 둠"] },
      { label: "계산", title: "계산은 8개분, 12.5%", subtitle: "50,331,648개", show: 4, on: ["use", "share"], takeaway: "**계산**은 고른 것만 센다", narration: "토큰 하나의 계산은 8개분이라 비율이 12.5%다.", mentions: ["계산", "비율"] },
    ],
  }),
};

export const TVA_REAL_SHORT = {
  id: "tva-real",
  ...chain({
    tag: "설정 검산", question: "671B는 어디서 나오나?",
    nodes: [["expert", "전문가 풀", "58개 층"], ["always", "항상 몫", "13.5B"], ["total", "총량", "670.9B"], ["active", "활성", "36.5B"]],
    scenes: [
      { label: "풀", title: "257개 전문가를 58개 층에 올린다", subtitle: "DeepSeek-V3 설정", show: 3, on: ["expert"], takeaway: "**전문가 풀**이 총량의 대부분이다", narration: "라우팅 256개와 공유 1개가 전문가 풀을 이룬다.", mentions: ["전문가 풀"] },
      { label: "항상", title: "어텐션·밀집 층·출력 표는 늘 든다", subtitle: "활성의 37%", show: 3, on: ["always"], takeaway: "**항상 몫**은 고르지 않아도 쓴다", narration: "전문가가 아닌 항상 몫이 약 13.5B다.", mentions: ["항상 몫"] },
      { label: "합", title: "총량 670.9B, 활성 36.5B", subtitle: "카드는 671B·37B", show: 4, on: ["total", "active"], takeaway: "설정만으로 **총량**과 **활성**이 맞는다", narration: "다 더하면 총량 670.9B, 활성 36.5B로 카드와 맞는다. 투영 모양은 설정 이름에서 읽은 가정이다.", mentions: ["총량", "활성"] },
    ],
  }),
};

export const TVA_TREND_SHORT = {
  id: "tva-trend",
  ...chain({
    tag: "비율 추세", question: "왜 비율은 그대로일까?",
    nodes: [["pick", "전문가 비율", "6.3~1.6%"], ["always", "항상 몫", "안 줄어듦"], ["ratio", "총량 비율", "1.4~16.7%"], ["small", "작은 모델", "15% 안팎"]],
    scenes: [
      { label: "드묾", title: "고르는 몫은 더 작아졌다", subtitle: "6.3%에서 1.6%까지", show: 3, on: ["pick"], takeaway: "**전문가 비율**은 내려간다", narration: "라우팅 전문가 중 고르는 전문가 비율은 1.6%까지 내려간다.", mentions: ["전문가 비율"] },
      { label: "몫", title: "항상 쓰는 몫이 바닥을 만든다", subtitle: "3절의 장부", show: 3, on: ["always", "ratio"], takeaway: "**항상 몫** 때문에 **총량 비율**이 덜 내려간다", narration: "항상 몫은 분자와 분모에 함께 남아 총량 비율을 붙든다.", mentions: ["항상 몫", "총량 비율"] },
      { label: "크기", title: "작은 모델은 전문가가 적다", subtitle: "비율 15% 안팎", show: 4, on: ["small"], takeaway: "**작은 모델**의 비율이 더 크다", narration: "작은 모델은 전문가가 적어 비율이 크게 남는다.", mentions: ["작은 모델"] },
    ],
  }),
};

export const TVA_OUTSIDE_SHORT = {
  id: "tva-outside",
  ...chain({
    tag: "조회 표", question: "표는 어디에 두나?",
    nodes: [["ids", "입력 토큰", "번호"], ["table", "조회 표", "51B·196B"], ["read", "읽는 양", "수 KB"], ["host", "가속기 밖", "미리 읽기"]],
    scenes: [
      { label: "조회", title: "행렬 곱 없이 한 줄을 읽는다", subtitle: "직전 토큰 번호로", show: 3, on: ["table"], takeaway: "**조회 표**는 커져도 계산이 거의 안 는다", narration: "입력 토큰 번호로 조회 표에서 한 줄을 읽는다.", mentions: ["입력 토큰", "조회 표"] },
      { label: "크기", title: "읽는 양은 전문가보다 훨씬 작다", subtitle: "헤드 차원 한 줄(가정)", show: 3, on: ["read"], takeaway: "**읽는 양**은 수 KB다", narration: "전문가는 수십 MB인데 조회의 읽는 양은 수 KB다.", mentions: ["읽는 양"] },
      { label: "위치", title: "주소가 일찍 정해져 밖에 둘 수 있다", subtitle: "지연은 따로 잰다", show: 4, on: ["host"], takeaway: "**가속기 밖**에서 미리 가져온다", narration: "주소가 계산 전에 정해지니 가속기 밖 표를 미리 읽을 수 있다. 가져오는 지연은 별도다.", mentions: ["가속기 밖"] },
    ],
  }),
};

export const TVA_SCORES_SHORT = {
  id: "tva-scores",
  ...chain({
    tag: "점수와 비용", question: "총량은 무엇을 바꾸나?",
    nodes: [["total", "총량", "284B~1.6T"], ["qa", "사실 점수", "30→55"], ["code", "코드 점수", "섞임"], ["cost", "서빙 비용", "메모리·통신"]],
    scenes: [
      { label: "사실", title: "SimpleQA는 총량 순서로 오른다", subtitle: "30.1·42.3·55.2", show: 3, on: ["qa"], takeaway: "**사실 점수**는 **총량**을 따라간다", narration: "공급자 표에서 총량이 클수록 사실 점수가 높다.", mentions: ["총량", "사실 점수"] },
      { label: "코드", title: "코드·수학 일부는 그렇지 않다", subtitle: "552B가 Pro를 앞서기도", show: 3, on: ["code"], takeaway: "**코드 점수**는 총량만으로 설명되지 않는다", narration: "코드 점수는 더 작은 모델이 앞서기도 한다. 학습 데이터와 구조도 달라 원인을 총량 하나로 지목할 수 없다.", mentions: ["코드 점수"] },
      { label: "비용", title: "총량은 서빙 비용으로 돌아온다", subtitle: "배치가 커지면 더", show: 4, on: ["cost"], takeaway: "**서빙 비용**에는 메모리와 통신이 든다", narration: "전부 올려 둬야 하고 배치가 커지면 읽는 전문가가 늘어 서빙 비용이 오른다.", mentions: ["서빙 비용"] },
    ],
  }),
};
