import type { CodeRef } from "@/components/code/types";
import peScala from "./codebase/gemmini/PE.scala?raw";

export const codeRefs: Record<string, CodeRef> = {
  "mac-unit": {
    path: "gemmini/PE.scala",
    code: peScala,
    lang: "scala",
    highlight: [22, 31],
    desc: "출력 고정과 가중치 고정의 계산을 각각 적으면 합성 도구가 같은 곱셈 누산 회로를 두 벌 만들 수 있다.\n\n그래서 in_c + in_a×in_b를 계산하는 MacUnit 하나를 만들어 두 방식에서 함께 쓴다. 이 줄은 조합 논리를 나타낸다. 한 사이클 안에 끝나는지는 구성에 따라 다르다.",
    annotations: [
      { lines: [24, 28], color: "sky", note: "in_a와 in_b는 곱할 두 수다. in_c는 중간 합이고 out_d는 결과다." },
      { lines: [31, 31], color: "emerald", note: "mac() 한 줄로 in_c + in_a×in_b를 계산한다." },
    ],
  },
  "output-stationary": {
    path: "gemmini/PE.scala",
    code: peScala,
    lang: "scala",
    highlight: [105, 123],
    desc: "출력 고정 방식에서는 A와 B를 계속 들여오면서 한 출력의 중간 합을 남겨 둔다.\n\nprop이 c1과 c2 중 하나를 out_c에 연결한다. 나머지 하나는 mac_unit.io.in_c로 보내 다음 곱을 더한다. prop이 바뀌는 경계에서 두 레지스터가 역할을 바꾼다.",
    annotations: [
      { lines: [110, 111], color: "sky", note: "prop이 1이면 c1의 값을 shift_offset만큼 오른쪽으로 옮겨 out_c로 보낸다." },
      { lines: [113, 115], color: "emerald", note: "c2에 둔 중간 합은 mac_unit.io.in_c로 보내고 결과를 다시 c2에 쓴다." },
      { lines: [116, 116], color: "amber", note: "값을 내보낸 c1에 다음 행렬곱의 초기값 d를 미리 넣는다." },
    ],
  },
  "weight-stationary": {
    path: "gemmini/PE.scala",
    code: peScala,
    lang: "scala",
    highlight: [125, 140],
    desc: "가중치 고정 방식에서는 가중치를 처리 요소에 남기고 위에서 중간 합을 받는다.\n\nc1과 c2 중 선택한 가중치를 mac_unit.io.in_b에 연결한다. 입력 a는 in_a에, 중간 합 b는 in_c에 연결한다. 결과를 out_b로 다음 칸에 보낸다.",
    annotations: [
      { lines: [130, 131], color: "sky", note: "c2의 가중치를 in_b에, 위에서 받은 중간 합 b를 in_c에 연결한다. 공통 배선에서 a는 in_a에 연결했다." },
      { lines: [132, 132], color: "emerald", note: "갱신한 중간 합을 out_b로 보낸다. 다음 칸에서 다른 가중치와 곱한 값을 더한다." },
      { lines: [133, 133], color: "amber", note: "새 가중치 d를 c1에 미리 넣는다." },
    ],
  },
  "double-buffer": {
    path: "gemmini/PE.scala",
    code: peScala,
    lang: "scala",
    highlight: [70, 97],
    desc: "한 레지스터의 값을 out_c로 보낼 때 다른 레지스터에서는 계산을 이어 간다. 값을 보낸 자리에는 다음 계산에 쓸 값을 미리 담는다.\n\nprop으로 두 자리를 고른다. 출력 고정 방식에서 직전 유효 prop과 달라진 첫 유효 사이클에만 shift만큼 오른쪽으로 이동한다.",
    annotations: [
      { lines: [74, 75], color: "sky", note: "두 값을 따로 저장하려고 c1과 c2를 선언한다." },
      { lines: [95, 95], color: "emerald", note: "last_s에는 직전 유효 사이클의 propagate 값을 저장한다." },
      { lines: [96, 97], color: "amber", note: "flip이 참이면 shift_offset을 shift로 정한다. 반올림 여부는 자료형별 연산 정의에서 확인한다." },
    ],
  },
};
