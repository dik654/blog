import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawHanulAlertReviewNoon = recordPath([
  ["발생", "오전 거래", "송금 기록"],
  ["도착", "원래 기록", "도착 시각"],
  ["재현", "정오 기준", "다섯 건"],
]);

export const AT_NOON: ShortExplainerSpec = {
  id: "hanul-alert-review-noon", tag: "기준 시각", question: "정오가 지나 받은 자료를 정오의 계산에 넣을까?",
  scenes: [
    {
      label: "발생", title: "열한 시에 대금을 보냈다",
      subtitle: "돈을 보낸 시각을 기록한다",
      diagram: drawHanulAlertReviewNoon(1, ["송금 한 건", "보낸 시각", "오전 열한 시", "판단 시각", "정오"]),
      takeaway: "**오전 열한 시**에 발생한 일이다.",
      narration: "정오에 앞선 하루 동안 일어난 송금이다. 이제 정오에 이 거래를 볼 수 있었는지 확인한다.",
      mentions: ["오전 열한 시"],
    },
    {
      label: "도착", title: "기록은 낮 한 시에 도착했다",
      subtitle: "정오의 검토보다 한 시간 늦었다",
      diagram: drawHanulAlertReviewNoon(2, ["검토 순서", "정오", "아직 없음", "낮 한 시", "도착"]),
      takeaway: "**정오** 당시에는 볼 수 없었다.",
      narration: "송금이 일어난 날과 기록을 받아 본 날이 같아도 시각은 다를 수 있다. 정오까지 들어온 정보만 센다.",
      mentions: ["정오"],
    },
    {
      label: "재현", title: "같은 기록으로 정오의 결과를 재현한다",
      subtitle: "늦게 도착한 기록은 다음 판단에 쓴다",
      diagram: drawHanulAlertReviewNoon(3, ["정오 기준", "당시 계산", "다섯 건", "다시 계산", "다섯 건"]),
      takeaway: "**다시 계산**해도 정오에는 다섯 건이어야 한다.",
      narration: "뒤늦게 들어온 기록은 따로 표시한다. 그 기록까지 포함한 새로운 판단은 다음 시각의 결과로 남긴다.",
      mentions: ["다시 계산"],
    },
  ],
};

const drawHanulAlertReviewCase = recordPath([
  ["알림", "지난달", "경보 발생"],
  ["대조", "청구서", "남은 한 곳"],
  ["인계", "확인 기록", "질문 한 개"],
]);

export const ONE_CASE: ShortExplainerSpec = {
  id: "hanul-alert-review-case", tag: "한 건의 근거", question: "세 거래처 중 한 곳만 더 확인하는 까닭은 무엇일까?",
  scenes: [
    {
      label: "알림", title: "대금을 받은 곳이 늘었다",
      subtitle: "무엇이 달라졌는지 기록한다",
      diagram: drawHanulAlertReviewCase(1, ["달라진 항목", "지난달", "한 곳", "이번 달", "세 곳"]),
      takeaway: "**이번 달**의 거래처가 늘어 경보가 울렸다.",
      narration: "경보는 담당자가 우선 볼 부분을 알려 준다. 실제로 매입처를 늘린 것인지 확인하려면 거래 자료가 필요하다.",
      mentions: ["이번 달"],
    },
    {
      label: "대조", title: "청구서 두 장과 기록을 대조한다",
      subtitle: "대금이 맞는 곳부터 구분한다",
      diagram: drawHanulAlertReviewCase(2, ["확인 기록", "첫째와 둘째", "일치", "셋째", "자료 부족"]),
      takeaway: "**셋째** 거래처의 서류를 더 확인한다.",
      narration: "담당자가 지급액과 날짜를 확인했다. 두 곳은 설명과 맞는다. 한 곳에 대해서는 확인할 자료가 아직 없다.",
      mentions: ["셋째"],
    },
    {
      label: "인계", title: "세 번째 대금의 근거를 묻는다",
      subtitle: "경보와 담당자의 의견을 구분한다",
      diagram: drawHanulAlertReviewCase(3, ["검토 기록", "경보", "수취인 증가", "확인할 점", "매입 근거"]),
      takeaway: "**매입 근거**를 더 확인해야 할 이유를 남긴다.",
      narration: "기록을 넘겨받는 사람이 같은 질문을 검토할 수 있어야 한다. 당시에 확인한 사실과 아직 모르는 점을 나눈다.",
      mentions: ["매입 근거"],
    },
  ],
};

const drawHanulAlertReviewLoad = recordPath([
  ["수요", "경보 수", "필요한 시간"],
  ["여력", "담당자", "쓸 수 있는 시간"],
  ["대기", "처리한 건", "남은 건"],
]);

export const LOAD: ShortExplainerSpec = {
  id: "hanul-alert-review-load", tag: "검토 시간", question: "경보가 하루 600건이면 여섯 명이 다 볼 수 있을까?",
  scenes: [
    {
      label: "수요", title: "한 건에 12분이 걸린다",
      subtitle: "하루에 필요한 검토 시간을 더한다",
      diagram: drawHanulAlertReviewLoad(1, ["필요한 시간", "경보", "600건", "합계", "7200분"]),
      takeaway: "**합계**는 칠천이백 분이다.",
      narration: "한 건을 검토하는 데 평균 십이 분이 든다고 하자. 육백 건에 필요한 시간을 모두 더하면 칠천이백 분이다.",
      mentions: ["합계"],
    },
    {
      label: "여력", title: "여섯 명이 각자 360분을 쓴다",
      subtitle: "다른 업무에 쓰는 시간은 제외한다",
      diagram: drawHanulAlertReviewLoad(2, ["전체 여력", "사람 수", "여섯 명", "합계", "2160분"]),
      takeaway: "**여섯 명**이 쓸 수 있는 시간은 이천백육십 분이다.",
      narration: "한 사람이 검토에 여섯 시간을 쓴다면 여섯 명을 합해 이천백육십 분이다. 한 건에 십이 분을 쓰면 하루에 백팔십 건을 볼 수 있다.",
      mentions: ["여섯 명"],
    },
    {
      label: "대기", title: "오늘 끝내지 못한 건이 쌓인다",
      subtitle: "600건에서 180건을 뺀다",
      diagram: drawHanulAlertReviewLoad(3, ["하루 뒤", "검토 완료", "180건", "아직 대기", "420건"]),
      takeaway: "하루에 **420건**이 더 쌓인다.",
      narration: "처음에 기다리던 건이 없어도 하루가 지나면 사백이십 건이 남는다. 검토 기한과 담당 인원을 점검해야 한다.",
      mentions: ["420건"],
    },
  ],
};

const drawHanulAlertReviewTrial = recordPath([
  ["자료", "기준 조정", "평가 준비"],
  ["사각지대", "평가 대상", "놓친 건"],
  ["운영", "시험 결과", "적용 판단"],
]);

export const TRIAL: ShortExplainerSpec = {
  id: "hanul-alert-review-trial", tag: "새 기준 시험", question: "새 방식이 중요한 거래를 더 잘 찾는지 어떻게 확인할까?",
  scenes: [
    {
      label: "자료", title: "기준을 정한 자료를 빼 둔다",
      subtitle: "이후 기간의 거래를 따로 준비한다",
      diagram: drawHanulAlertReviewTrial(1, ["기간 구분", "지난달", "기준 조정", "이번 달", "성능 평가"]),
      takeaway: "**이번 달**의 결과를 보기 전에 기준을 정한다.",
      narration: "정답을 보며 기준을 고친 자료는 평가에서 뺀다. 이전 방식과 새 방식에 같은 거래를 준다.",
      mentions: ["이번 달"],
    },
    {
      label: "사각지대", title: "경보가 없었던 거래도 확인한다",
      subtitle: "검토할 거래 열 건 중 일곱 건을 찾았다",
      diagram: drawHanulAlertReviewTrial(2, ["열 건의 결과", "경보 있음", "일곱 건", "경보 없음", "세 건"]),
      takeaway: "경보가 없었던 **세 건**도 평가에 포함한다.",
      narration: "이미 보고한 거래만 보면 처음부터 찾지 못했던 거래가 평가에서 빠질 수 있다. 별도로 확인한 대상 전체를 기준으로 센다.",
      mentions: ["세 건"],
    },
    {
      label: "운영", title: "결과만 기록하며 나란히 돌린다",
      subtitle: "경보 수와 실제 검토 시간을 비교한다",
      diagram: drawHanulAlertReviewTrial(3, ["시험 중", "결과 비교", "허용", "외부 제출", "금지"]),
      takeaway: "시험 중에는 **외부 제출**이 없어야 한다.",
      narration: "새 방식은 결과만 남기게 하고 담당자가 놓친 거래와 대기 시간을 확인한다. 잘못된 동작이 생기면 기존 규칙과 자료로 돌아간다.",
      mentions: ["외부 제출"],
    },
  ],
};
