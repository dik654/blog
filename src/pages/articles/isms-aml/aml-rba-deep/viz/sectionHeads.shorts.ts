import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawHanulPriorityFactors = recordPath([
  ["고객", "법인 이름", "소유 관계"],
  ["상품", "이용 기록", "지역 대조"],
  ["경로", "접수 수단", "확인 자료"],
]);

export const FIRST_LOOK: ShortExplainerSpec = {
  id: "hanul-priority-factors", tag: "위험 요인", question: "같은 거래를 어떤 자료로 확인할까?",
  scenes: [
    {
      label: "고객", title: "한울무역을 실제로 지배하는 사람을 찾는다",
      subtitle: "회사 이름만으로 확인하기 어려운 정보를 고른다",
      diagram: drawHanulPriorityFactors(1, ["고객 확인", "법인 정보", "한울무역", "소유 관계", "확인 필요"]),
      takeaway: "**소유 관계**를 파악할 수 있는 자료를 요청한다.",
      narration: "명의와 실제 지배 관계를 구분한다. 자료가 빠진 곳은 추가로 확인해야 한다고 적는다.",
      mentions: ["소유 관계"],
    },
    {
      label: "상품", title: "어디로 대금을 보냈을까?",
      subtitle: "이용한 상품과 관련 지역을 살핀다",
      diagram: drawHanulPriorityFactors(2, ["거래 정보", "상품", "해외 송금", "관련 지역", "기록 대조"]),
      takeaway: "**해외 송금**의 당사자가 어느 지역과 연결되는지 확인한다.",
      narration: "고객이 이용한 상품과 거래 기록을 대조한다. 지역 이름만 보고 위험을 단정하지 않고 이번 거래에서 확인한 자료를 살핀다.",
      mentions: ["해외 송금"],
    },
    {
      label: "경로", title: "새 접수 경로에는 어떤 기록이 남았을까?",
      subtitle: "확인하는 방법과 자료의 출처를 적는다",
      diagram: drawHanulPriorityFactors(3, ["접수 경로", "기존 창구", "서류 대조", "새 경로", "기록 확인"]),
      takeaway: "**새 경로**에서 누락되는 자료가 있는지 살핀다.",
      narration: "거래를 접수하는 방식이 바뀌면 담당자가 확인할 수 있는 정보도 달라질 수 있다. 그 차이를 적고 추가로 확인할 항목을 정한다.",
      mentions: ["새 경로"],
    },
  ],
};

const drawHanulPriorityControl = recordPath([
  ["첫째", "처음 10", "남은 4"],
  ["둘째", "처음 10", "남은 7.5"],
  ["합계", "두 상황", "11.5"],
]);

export const EFFECT: ShortExplainerSpec = {
  id: "hanul-priority-control", tag: "남은 위험", question: "처음 값이 10으로 같았는데 무엇이 달라졌을까?",
  scenes: [
    {
      label: "첫째", title: "첫째 상황은 60퍼센트를 줄였다",
      subtitle: "처음 정한 값에서 줄어든 만큼 뺀다",
      diagram: drawHanulPriorityControl(1, ["첫째의 변화", "줄어든 값", "6", "남은 값", "4"]),
      takeaway: "**줄어든 값**이 여섯이면 넷이 남는다.",
      narration: "처음 값 십에서 육십 퍼센트인 육을 뺀다. 사십 퍼센트가 남아 첫째의 지표는 사가 된다.",
      mentions: ["줄어든 값"],
    },
    {
      label: "둘째", title: "둘째 상황은 25퍼센트를 줄였다",
      subtitle: "처음 값의 사분의 일만 줄었다",
      diagram: drawHanulPriorityControl(2, ["둘째의 변화", "줄어든 값", "2.5", "남은 값", "7.5"]),
      takeaway: "**둘째**에서는 칠 점 오가 남았다.",
      narration: "십의 사분의 일은 이 점 오다. 십에서 이 점 오를 빼면 남는 값은 칠 점 오다.",
      mentions: ["둘째"],
    },
    {
      label: "합계", title: "단위가 같고 겹치지 않는다고 가정한다",
      subtitle: "남은 두 값을 더해 내부 지표를 만든다",
      diagram: drawHanulPriorityControl(3, ["남은 값의 합계", "첫째", "4", "둘째", "7.5"]),
      takeaway: "**합계** 십일 점 오는 두 상황에서 남은 값을 더한 결과다.",
      narration: "사와 칠 점 오를 더한다. 어떤 거래 한 건이 잘못됐을 확률은 이 계산으로 알 수 없다.",
      mentions: ["합계"],
    },
  ],
};

const drawHanulPriorityLater = recordPath([
  ["기준 선택", "지난달 기록", "기준 고정"],
  ["독립 확인", "새 기록", "결과 비교"],
  ["구분", "전체 결과", "유형별 결과"],
]);

export const INDEPENDENT: ShortExplainerSpec = {
  id: "hanul-priority-later", tag: "검증 자료", question: "왜 다음 달 자료를 따로 남겨 둘까?",
  scenes: [
    {
      label: "기준 선택", title: "지난달 자료로 기준을 고른다",
      subtitle: "기준을 조정하는 데 쓴 자료를 표시한다",
      diagram: drawHanulPriorityLater(1, ["자료의 역할", "지난달", "기준 조정", "이번 달", "평가 대기"]),
      takeaway: "**기준 조정**에 쓴 자료는 이미 답을 본 문제와 같다.",
      narration: "지난달의 검토 결과를 보고 여러 기준 중 하나를 선택했다. 같은 자료에서 나온 가장 좋은 결과를 그대로 믿기 어렵다.",
      mentions: ["기준 조정"],
    },
    {
      label: "독립 확인", title: "이번 달 자료에서 같은 기준을 시험한다",
      subtitle: "미리 고른 기준을 그대로 적용한다",
      diagram: drawHanulPriorityLater(2, ["평가 시점", "기준", "고정", "자료", "이번 달"]),
      takeaway: "**고정**해 둔 기준을 처음 보는 자료에서 평가한다.",
      narration: "새 기록을 본 뒤 기준을 다시 바꾸면 그 기록도 기준을 고르는 데 쓴 셈이다. 그때는 다음 확인에 쓸 자료를 따로 마련한다.",
      mentions: ["고정"],
    },
    {
      label: "구분", title: "전체 결과가 좋아져도 한 곳은 나빠질 수 있다",
      subtitle: "상품과 지역에 따라 다시 나눠 본다",
      diagram: drawHanulPriorityLater(3, ["놓친 건수의 변화", "전체", "감소", "일부 상품", "증가"]),
      takeaway: "**일부 상품**에서 놓친 검토가 늘어난 이유를 찾는다.",
      narration: "상품과 지역에 따라 기록이 얼마나 쌓였는지도 본다. 표본이 너무 적어 차이를 판단하기 어렵다면 그 범위는 판단을 보류한다.",
      mentions: ["일부 상품"],
    },
  ],
};

const drawHanulPriorityCapacity = recordPath([
  ["접수", "하루 경보", "120건"],
  ["처리", "하루 한도", "100건"],
  ["결정", "남은 경보", "확대 보류"],
]);

export const RECONCILE: ShortExplainerSpec = {
  id: "hanul-priority-capacity", tag: "검토 여력", question: "담당자가 볼 수 있는 건수를 넘으면 어떻게 될까?",
  scenes: [
    {
      label: "접수", title: "경보가 하루 120건 들어왔다",
      subtitle: "검토할 자료가 모두 같은 크기라고 가정한다",
      diagram: drawHanulPriorityCapacity(1, ["하루 접수", "기존 규칙", "90건", "새 규칙", "120건"]),
      takeaway: "**새 규칙**에서는 매일 서른 건이 더 들어온다.",
      narration: "같은 거래 기록에 두 규칙을 적용했다. 기존에는 구십 건, 새 규칙에서는 백이십 건의 경보가 생겼다.",
      mentions: ["새 규칙"],
    },
    {
      label: "처리", title: "하루에 끝낼 수 있는 건은 100건이다",
      subtitle: "처리하지 못한 건수를 계산한다",
      diagram: drawHanulPriorityCapacity(2, ["하루 처리", "새 경보", "120건", "검토 완료", "100건"]),
      takeaway: "**검토 완료** 건수를 빼면 스무 건이 남는다.",
      narration: "기존 대기 건이 없고 오늘 백 건을 마쳤다면 스무 건을 내일로 넘겨야 한다. 매일 같은 상태라면 대기 건수는 계속 늘어난다.",
      mentions: ["검토 완료"],
    },
    {
      label: "결정", title: "먼저 오래 기다린 건을 확인한다",
      subtitle: "중요한 건을 놓치거나 늦게 볼 가능성을 확인한다",
      diagram: drawHanulPriorityCapacity(3, ["확대 전 점검", "우선순위", "위험과 기한", "인력", "추가 검토"]),
      takeaway: "**인력**과 우선순위를 검토한 뒤 적용 범위를 다시 정한다.",
      narration: "중요한 경보를 제때 확인하기 어려워지면 적용 범위를 바로 넓히지 않는다. 필요한 인력을 정하고 오래 기다리는 건이 얼마나 줄어드는지 다시 살핀다.",
      mentions: ["인력"],
    },
  ],
};
