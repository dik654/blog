import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../../../../../content/book-toc/flow/isms-aml/record-path.ts";

const drawHanulReviewReasonsHandover = recordPath([
  ["경보", "바뀐 점", "관련 거래"],
  ["대조", "지급 자료", "확인한 범위"],
  ["시각", "전날 기록", "추가 자료"],
]);

export const HANDOVER: ShortExplainerSpec = {
  id: "hanul-review-reasons-handover", tag: "검토 인계", question: "다음 담당자가 무엇부터 확인할까?",
  scenes: [
    {
      label: "경보", title: "매입 대금을 받은 곳이 세 곳이다",
      subtitle: "지난달보다 두 곳이 늘었다",
      diagram: drawHanulReviewReasonsHandover(1, ["달라진 값", "지난달", "한 곳", "이번 달", "세 곳"]),
      takeaway: "**이번 달** 수취인이 늘었다는 경보가 들어왔다.",
      narration: "경보를 일으킨 규칙과 거래 번호를 적는다. 그래야 담당자가 그때의 기록을 다시 찾아볼 수 있다.",
      mentions: ["이번 달"],
    },
    {
      label: "대조", title: "세 거래처를 따로 조사한다",
      subtitle: "첫 두 곳의 금액은 맞는다",
      diagram: drawHanulReviewReasonsHandover(2, ["지급 대조", "첫 두 곳", "근거 확인", "셋째", "확인 필요"]),
      takeaway: "**셋째** 거래처의 지급 근거가 남았다.",
      narration: "한울무역의 거래 중 설명과 맞는 부분도 함께 남긴다. 모르는 점이 어디까지인지 알 수 있기 때문이다.",
      mentions: ["셋째"],
    },
    {
      label: "시각", title: "어제와 오늘 본 자료를 나눈다",
      subtitle: "둘을 구분해 새 사실을 덧붙인다",
      diagram: drawHanulReviewReasonsHandover(3, ["검토 시점", "어제", "두 장", "오늘", "한 장 추가"]),
      takeaway: "**오늘** 받은 한 장은 새 기록에 붙인다.",
      narration: "전날에 볼 수 있던 자료와 오늘 더해진 자료를 나눠 적는다. 추가로 확인한 사람이 자신의 판단 근거를 이어서 남긴다.",
      mentions: ["오늘"],
    },
  ],
};

const drawHanulReviewReasonsStatement = recordPath([
  ["사실", "송금 기록", "이름 대조"],
  ["설명", "고객 진술", "약정 확인"],
  ["추론", "추가 근거", "남은 의문"],
]);

export const STATEMENT: ShortExplainerSpec = {
  id: "hanul-review-reasons-statement", tag: "검토 문장", question: "확인한 사실과 추론을 한 문장씩 어떻게 쓸까?",
  scenes: [
    {
      label: "사실", title: "청구자와 수취인이 다르다",
      subtitle: "출처를 두 곳 모두 남긴다",
      diagram: drawHanulReviewReasonsStatement(1, ["자료의 이름", "송금 기록", "한강상사", "청구서", "솔빛상사"]),
      takeaway: "**송금 기록**에는 한강상사로 적혀 있다.",
      narration: "돈을 받은 곳과 청구한 곳의 이름을 원자료에서 읽는다. 확인한 날짜와 금액도 함께 기록한다.",
      mentions: ["송금 기록"],
    },
    {
      label: "설명", title: "고객은 대신 수령했다고 설명했다",
      subtitle: "설명과 별도로 볼 자료를 찾는다",
      diagram: drawHanulReviewReasonsStatement(2, ["대리 수령", "고객 진술", "있음", "약정 자료", "미확인"]),
      takeaway: "**고객 진술**을 들었다는 사실과 약정이 있었는지는 구분한다.",
      narration: "설명에 부합하는 자료가 있으면 함께 적는다. 자료를 보지 못한 경우에도 약정이 없다고 단정해서는 안 된다.",
      mentions: ["고객 진술"],
    },
    {
      label: "추론", title: "매입 대금인지 확인할 근거가 부족하다",
      subtitle: "왜 그렇게 보았는지 덧붙인다",
      diagram: drawHanulReviewReasonsStatement(3, ["판단의 근거", "확인한 것", "상호 차이", "남은 질문", "수령 권한"]),
      takeaway: "**수령 권한**이 확인되면 판단에 어떤 영향이 있는지 적는다.",
      narration: "고객 설명과 다른 가능성을 어느 정도 확인했는지를 남긴다. 새로운 근거에 따라 판단이 바뀌면 변경한 이유도 기록한다.",
      mentions: ["수령 권한"],
    },
  ],
};

const drawHanulReviewReasonsSend = recordPath([
  ["시도", "승인된 문서", "제출 기록"],
  ["무응답", "전송 시도", "확인 대기"],
  ["대조", "접수 기록", "처리 완료"],
]);

export const SENDING: ShortExplainerSpec = {
  id: "hanul-review-reasons-send", tag: "제출 결과", question: "전송 뒤 응답이 없으면 같은 보고를 한 번 더 보낼까?",
  scenes: [
    {
      label: "시도", title: "보낼 자료를 한 판으로 정한다",
      subtitle: "문서와 전송에 각각 번호를 붙인다",
      diagram: drawHanulReviewReasonsSend(1, ["보낸 내용", "문서 번호", "세 번째 판", "전송 시도", "첫 번째"]),
      takeaway: "**문서 번호**와 전송 기록을 연결한다.",
      narration: "같은 문서인지 확인할 값과 시도 번호를 보관한다. 이 그림은 기관 내부에서 전송 상태를 구별하는 예다.",
      mentions: ["문서 번호"],
    },
    {
      label: "무응답", title: "응답이 오지 않았다",
      subtitle: "상대방의 접수 여부를 모른다",
      diagram: drawHanulReviewReasonsSend(2, ["확인 범위", "전송 시도", "확인", "접수 결과", "미확인"]),
      takeaway: "지금 아는 것은 **전송 시도**까지다.",
      narration: "응답이 없어도 접수됐을 수 있다. 담당자에게 즉시 알리고 정해진 절차로 기존 시도의 처리 결과를 확인한다.",
      mentions: ["전송 시도"],
    },
    {
      label: "대조", title: "기존 시도에 맞는 접수 기록을 찾았다",
      subtitle: "같은 보고를 다시 보내지 않는다",
      diagram: drawHanulReviewReasonsSend(3, ["조회 결과", "접수 기록", "일치", "추가 전송", "없음"]),
      takeaway: "**접수 기록**을 해당 건에 연결한다.",
      narration: "이전 시도가 접수된 것을 확인했다. 어떤 자료를 근거로 상태를 고쳤는지 남긴다. 반려된 경우에는 사유에 따라 따로 처리한다.",
      mentions: ["접수 기록"],
    },
  ],
};

const drawHanulReviewReasonsAccess = recordPath([
  ["분리", "상담 업무", "권한 확인"],
  ["시험", "보이는 화면", "응답 자료"],
  ["보존", "기록 확인", "복구 시험"],
]);

export const ACCESS: ShortExplainerSpec = {
  id: "hanul-review-reasons-access", tag: "열람 권한", question: "고객을 응대하는 화면에서 무엇을 볼 수 있을까?",
  scenes: [
    {
      label: "분리", title: "상담에는 거래 내역만 필요하다",
      subtitle: "역할에 맞는 정보만 제공한다",
      diagram: drawHanulReviewReasonsAccess(1, ["담당 업무", "허용 항목", "거래 내역", "제한 항목", "보고 사실"]),
      takeaway: "상담 업무에 필요하지 않은 **보고 사실**을 표시하지 않는다.",
      narration: "보고를 준비하거나 진행한 사실이 알려지지 않도록 접근을 제한한다. 고객에게 전달할 수 있는 내용도 미리 정한다.",
      mentions: ["보고 사실"],
    },
    {
      label: "시험", title: "화면 밑으로 온 자료도 확인한다",
      subtitle: "표시를 지워도 응답에 남을 수 있다",
      diagram: drawHanulReviewReasonsAccess(2, ["상담 계정", "화면 표시", "없음", "서버 응답", "없음"]),
      takeaway: "**서버 응답**에도 제한 정보가 없어야 한다.",
      narration: "상담 업무용 계정으로 조회하는 시험을 한다. 화면과 내려받는 파일, 일반 기록에 제한된 정보가 섞이지 않는지 확인한다.",
      mentions: ["서버 응답"],
    },
    {
      label: "보존", title: "권한이 있는 담당자가 자료를 대조한다",
      subtitle: "원본과 수정한 기록을 연결한다",
      diagram: drawHanulReviewReasonsAccess(3, ["보존 기록", "근거 자료", "복구 확인", "열람 내역", "접근 기록"]),
      takeaway: "**근거 자료**를 복구해 당시 판단을 다시 확인한다.",
      narration: "보관해야 하는 자료를 필요한 기간 동안 보호한다. 누가 열람했는지 남기고, 허가받은 사람이 원래의 자료를 복구할 수 있는지도 확인한다.",
      mentions: ["근거 자료"],
    },
  ],
};
