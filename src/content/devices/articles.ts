import type { Article } from "../types";

export const deviceArticles: Article[] = [
  {
    slug: "pn-junction-and-rectification",
    title: "두 실리콘 조각을 붙이면 한쪽 방향으로 잘 흐르는 이유",
    subcategory: "junction-devices",
    sections: [
  {
    "id": "overview",
    "title": "1. 방향만 바꿨는데 왜 이렇게 다를까"
  },
  {
    "id": "outside",
    "title": "2. 양끝 전압과 단자 전류"
  },
  {
    "id": "case",
    "title": "3. 300 K의 한 소자, 바꾸는 것은 전압뿐"
  },
  {
    "id": "picture",
    "title": "4. 건너가는 전하와 제자리에 남는 전하"
  },
  {
    "id": "why",
    "title": "5. 퍼지기만 한다면 평형은 어디서 올까"
  },
  {
    "id": "diffusion",
    "title": "6. 퍼짐·빈 경계·내부 전위차의 이름"
  },
  {
    "id": "bias",
    "title": "7. 같은 경계에 +0.5·+0.6·−0.5 V를 차례로 걸면"
  },
  {
    "id": "calculation",
    "title": "8. 두 전류 성분을 합친 원문의 식에 넣어 보기"
  },
  {
    "id": "ratio",
    "title": "9. 약 48배를 지수 항으로 검산하기"
  },
  {
    "id": "limits",
    "title": "10. 켜짐의 기준과 이상식이 맞는 범위"
  },
  {
    "id": "handoff",
    "title": "11. 방향과 전압을 바꾸면 어떻게 될까"
  }
],
    component: () => import("@/pages/articles/devices/pn-junction-and-rectification"),
  },
  {
    slug: "mos-capacitor-and-inversion",
    title: "전극을 닿지 않게 놓아도 실리콘 표면은 바뀐다",
    subcategory: "field-effect-devices",
    sections: [
  {
    "id": "overview",
    "title": "1. 전하의 길을 끊고도 표면을 조절하는 법"
  },
  {
    "id": "outside",
    "title": "2. 전극 전압은 입력, 표면 전하는 결과"
  },
  {
    "id": "case",
    "title": "3. 10 nm와 100 µm²의 작은 면"
  },
  {
    "id": "picture",
    "title": "4. 제어하는 전극과 전하가 모이는 자리"
  },
  {
    "id": "why",
    "title": "5. 두께만으로는 전자 수를 정할 수 없다"
  },
  {
    "id": "stack",
    "title": "6. 세 층에 붙이는 이름, MOS"
  },
  {
    "id": "states",
    "title": "7. 낮은 전압에서 높은 전압까지 같은 표면"
  },
  {
    "id": "numbers",
    "title": "8. 원문의 면적당 식에 면적과 여분 전압 넣기"
  },
  {
    "id": "source-supply",
    "title": "9. 원문이 둔 전자 공급 조건"
  },
  {
    "id": "limits",
    "title": "10. 치수와 전압을 바꾸면 무엇을 다시 확인할까?"
  },
  {
    "id": "handoff",
    "title": "11. 그림과 단위로 다음 결과 예측하기"
  }
],
    component: () => import("@/pages/articles/devices/mos-capacitor-and-inversion"),
  },
  {
    slug: "mosfet-regions-and-transfer",
    title: "문 하나로 두 단자 사이의 전류를 조절한다",
    subcategory: "field-effect-devices",
    sections: [
  {
    "id": "overview",
    "title": "1. 같은 전극 전압인데 흐름은 왜 더 늘지 않을까?"
  },
  {
    "id": "outside",
    "title": "2. 두 전압을 정하고 읽는 전류 하나"
  },
  {
    "id": "case",
    "title": "3. 한 소자에 걸어 보는 세 전압"
  },
  {
    "id": "picture",
    "title": "4. 출구 쪽 표면에는 전자가 덜 모인다"
  },
  {
    "id": "why",
    "title": "5. 전하를 모으는 일과 옮기는 일이 모두 필요한 까닭"
  },
  {
    "id": "terminals",
    "title": "6. 조절·공급·수집·바탕에 붙는 이름"
  },
  {
    "id": "channel",
    "title": "7. 같은 길에서 위치마다 읽는 전하량"
  },
  {
    "id": "states",
    "title": "8. 0.2·1.0·1.5 V에서 길의 끝은 어떻게 다를까?"
  },
  {
    "id": "current",
    "title": "9. 원문의 국소 전하를 적분해 얻는 0.18 mA"
  },
  {
    "id": "source-limit",
    "title": "10. 원문이 경계 부근에서 근사를 경고하는 이유"
  },
  {
    "id": "limits",
    "title": "11. 실제 소자에서 다시 확인할 조건"
  },
  {
    "id": "handoff",
    "title": "12. 영역과 전류를 예측한 다음은 에너지"
  }
],
    component: () => import("@/pages/articles/devices/mosfet-regions-and-transfer"),
  },
  {
    slug: "switching-energy-and-leakage",
    title: "한 번 뒤집는 에너지와 멈춰 있어도 새는 전류",
    subcategory: "field-effect-devices",
    sections: [
  {
    "id": "overview",
    "title": "1. 뒤집는 비용과 가만히 두는 비용"
  },
  {
    "id": "outside",
    "title": "2. 전압계에는 보이지 않는 비용"
  },
  {
    "id": "case",
    "title": "3. 3.3 V 출력 하나, 초당 10만 번 왕복"
  },
  {
    "id": "picture",
    "title": "4. 위로 채우고 아래로 비운다"
  },
  {
    "id": "why",
    "title": "5. 저장한 에너지와 공급한 에너지는 왜 다를까"
  },
  {
    "id": "two-paths",
    "title": "6. 두 길에 이름 붙이기: CMOS 인버터"
  },
  {
    "id": "energy-ledger",
    "title": "7. 33 pC와 108.9 pJ는 어디로 갔나"
  },
  {
    "id": "source-integral",
    "title": "8. 원문의 충전·방전 식에 같은 숫자를 넣으면"
  },
  {
    "id": "activity",
    "title": "9. 주기당 비용을 초당 전력으로"
  },
  {
    "id": "limits",
    "title": "10. 전압을 낮추면 속도와 누설도 다시 본다"
  },
  {
    "id": "handoff",
    "title": "11. 같은 계산으로 다음 결과 예측하기"
  }
],
    component: () => import("@/pages/articles/devices/switching-energy-and-leakage"),
  },
];
