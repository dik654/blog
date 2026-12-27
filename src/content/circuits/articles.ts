import type { Article } from "../types";

export const circuitsArticles: Article[] = [
  {
    slug: "lumped-circuit-and-conservation",
    title: "회로를 선과 점으로 줄여도 되는 이유",
    subcategory: "circuit-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 갈라지는 길의 숫자는 어떻게 함께 정해질까?"
  },
  {
    "id": "outside",
    "title": "2. 넣는 조건과 얻을 답 나누기"
  },
  {
    "id": "case",
    "title": "3. 12에서 시작하는 세 부품"
  },
  {
    "id": "picture",
    "title": "4. 갈림길과 되돌아오는 길"
  },
  {
    "id": "why",
    "title": "5. 갈림길 조건 하나로는 왜 모자랄까?"
  },
  {
    "id": "small-circuit",
    "title": "6. 흐름·차이·부품의 이름과 단위"
  },
  {
    "id": "solve",
    "title": "7. 갈림길 하나를 구해 세 흐름까지"
  },
  {
    "id": "junction",
    "title": "8. 원문의 전하 보존 조건에 6·3·3 넣기"
  },
  {
    "id": "loop",
    "title": "9. 원문의 한 바퀴 조건에 12·6·6 넣기"
  },
  {
    "id": "power",
    "title": "10. 에너지의 합으로 따로 검산하기"
  },
  {
    "id": "limits",
    "title": "11. 점과 선으로 줄일 수 없는 순간"
  },
  {
    "id": "handoff",
    "title": "12. 하나를 바꾸고 결과부터 예측하기"
  }
],
    component: () =>
      import("@/pages/articles/circuits/lumped-circuit-and-conservation"),
  },
  {
    slug: "resistance-and-power-dissipation",
    title: "저항을 합친 뒤 각 부품의 열을 다시 세는 이유",
    subcategory: "circuit-foundations",
    sections: [
  {
    "id": "overview",
    "title": "1. 손대지 않은 부품이 더 뜨거워진다"
  },
  {
    "id": "outside",
    "title": "2. 상자 하나로 줄였다가 다시 열기"
  },
  {
    "id": "case",
    "title": "3. 오른쪽의 2를 1로 바꾸면"
  },
  {
    "id": "picture",
    "title": "4. 모두 지나는 길, 나눠 지나는 길"
  },
  {
    "id": "why",
    "title": "5. 입구에서 같아야 바꿔 넣는다"
  },
  {
    "id": "names",
    "title": "6. 직렬·병렬·등가라는 이름"
  },
  {
    "id": "two-paths",
    "title": "7. 줄였다가 펼치면 7.2·2.4·4.8"
  },
  {
    "id": "heat",
    "title": "8. 전력식에 부품마다 다른 숫자를"
  },
  {
    "id": "rating",
    "title": "9. 표의 허용값과 같은 단위로 견주기"
  },
  {
    "id": "limits",
    "title": "10. 허용차와 장착 조건이 바뀐다면"
  }
],
    component: () => import("@/pages/articles/circuits/resistance-and-power-dissipation"),
  },
  {
    slug: "storage-elements-and-transients",
    title: "전하와 자기장을 담으면 변화에 시간이 걸린다",
    subcategory: "circuit-dynamics",
    sections: [
  {
    "id": "overview",
    "title": "1. 켠 직후와 오래 뒤 사이"
  },
  {
    "id": "outside",
    "title": "2. 입력만으로는 모자란 상자"
  },
  {
    "id": "case",
    "title": "3. 처음 0 V인 두 판에 5 V를 연결하면"
  },
  {
    "id": "picture",
    "title": "4. 공급·통로·저장·관측, 네 자리"
  },
  {
    "id": "why",
    "title": "5. 왜 시간이 드는가"
  },
  {
    "id": "capacitor",
    "title": "6. 두 판의 이름, 축전기와 정전용량"
  },
  {
    "id": "trace",
    "title": "7. 0 V에서 1 ms와 3 ms까지"
  },
  {
    "id": "rc",
    "title": "8. 원문의 변화식을 적분한 3.16 V와 1% 시간"
  },
  {
    "id": "inductor",
    "title": "9. 저장 방식을 바꾸면 이어지는 변수도 바뀐다"
  },
  {
    "id": "boundary",
    "title": "10. 저항을 늘리면 두 시간이 왜 반대로 갈까"
  },
  {
    "id": "handoff",
    "title": "11. 식 없이 먼저 예측해 보기"
  }
],
    component: () => import("@/pages/articles/circuits/storage-elements-and-transients"),
  },
  {
    slug: "steady-state-and-impedance",
    title: "반복 신호에서는 크기와 늦는 각도를 함께 센다",
    subcategory: "circuit-dynamics",
    sections: [
  {
    "id": "overview",
    "title": "1. 흔들리는 출력은 크기와 늦는 정도로 본다"
  },
  {
    "id": "outside",
    "title": "2. 켠 직후가 지나간 뒤의 상자"
  },
  {
    "id": "case",
    "title": "3. 1 ms에 반응하던 회로를 계속 흔들면"
  },
  {
    "id": "picture",
    "title": "4. 같은 전류, 다른 순간에 커지는 두 전압"
  },
  {
    "id": "why",
    "title": "5. 5 V를 크기만으로 나누면 왜 틀릴까"
  },
  {
    "id": "wave",
    "title": "6. 반복 속도와 진폭, 정상 상태"
  },
  {
    "id": "trace",
    "title": "7. 입력의 봉우리에서 출력의 봉우리까지"
  },
  {
    "id": "complex",
    "title": "8. 원문에서 미분은 크기와 각도의 곱셈이 된다"
  },
  {
    "id": "divider",
    "title": "9. 원문의 전압 분배에 같은 두 부품 넣기"
  },
  {
    "id": "limits",
    "title": "10. 한 주파수로 요약할 수 있는 범위"
  },
  {
    "id": "handoff",
    "title": "11. 속도를 바꾸면 어떻게 될지 먼저 맞혀 보자"
  }
],
    component: () => import("@/pages/articles/circuits/steady-state-and-impedance"),
  },
  {
    slug: "frequency-shaping-and-bode",
    title: "느린 신호와 빠른 신호를 나누는 주파수 지도",
    subcategory: "circuit-dynamics",
    sections: [
  {
    "id": "overview",
    "title": "1. 느리게 흔들 때와 빠르게 흔들 때"
  },
  {
    "id": "outside",
    "title": "2. 상자 앞뒤에서 재는 비"
  },
  {
    "id": "case",
    "title": "3. 같은 부품, 세 가지 반복 속도"
  },
  {
    "id": "picture",
    "title": "4. 출력점은 그대로, 속도만 바꾼다"
  },
  {
    "id": "why",
    "title": "5. 열 배 간격을 왜 같은 거리로 그릴까"
  },
  {
    "id": "names",
    "title": "6. 통과 방향과 눈금의 이름"
  },
  {
    "id": "corner",
    "title": "7. 1 ms에서 159.15 Hz까지"
  },
  {
    "id": "db",
    "title": "8. 전압비를 dB로 옮기고 되돌리기"
  },
  {
    "id": "plot",
    "title": "9. 정확한 곡선과 근사 기울기"
  },
  {
    "id": "other-output",
    "title": "10. 출력 부품을 바꿔 읽으면"
  },
  {
    "id": "limits",
    "title": "11. 부하까지 넣고 통과 범위 판단하기"
  }
],
    component: () => import("@/pages/articles/circuits/frequency-shaping-and-bode"),
  },
  {
    slug: "feedback-gain-and-stability",
    title: "되먹임은 이득을 고치면서 흔들림도 바꾼다",
    subcategory: "circuit-dynamics",
    sections: [
  {
    "id": "overview",
    "title": "1. 100배 장치로 약 10배를 얻는 법"
  },
  {
    "id": "outside",
    "title": "2. 결과를 다시 읽고 남은 차이만 키운다"
  },
  {
    "id": "case",
    "title": "3. 10%를 돌려보내는 1 V 입력"
  },
  {
    "id": "picture",
    "title": "4. 비교하는 곳과 되돌리는 길"
  },
  {
    "id": "why",
    "title": "5. 배율만 구하면 왜 부족할까?"
  },
  {
    "id": "names",
    "title": "6. 되먹임의 경로와 배율에 붙는 이름"
  },
  {
    "id": "loop",
    "title": "7. 같은 1 V가 9.09 V에 머무는 경로"
  },
  {
    "id": "source-gain",
    "title": "8. 자료의 식으로 읽는 유한한 배율의 오차"
  },
  {
    "id": "delay",
    "title": "9. 두 지연을 넣고 원문의 교차 조건을 적용한다"
  },
  {
    "id": "margin",
    "title": "10. 위상 여유에 두 지연 각도를 대입하면"
  },
  {
    "id": "limits",
    "title": "11. 모델의 여유와 실제 부하의 안정성 구분"
  }
],
    component: () => import("@/pages/articles/circuits/feedback-gain-and-stability"),
  },
];
