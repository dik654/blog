// 장면 1 overview, 장면 2 asset-risk, 장면 3 protection-measures, 장면 4 audit-remediation
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawIrScope = recordPath([
  ["심사 범위", "퇴사 한 건", "자료실까지"],
  ["위험 평가", "남은 권한", "3 × 4 = 12"],
  ["권한 회수", "처리 요청", "접속 거절"],
  ["재검사", "표본 3명", "전체 6명"],
], {
  path: ["1권 운영 기록", "1장 심사", "심사 범위"], origin: { x: 222, y: 25 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ir-scope", tag: "심사 범위", question: "퇴사한 뒤에도 접속할 수 있을까?",
  scenes: [
    {
      label: "심사 범위", title: "퇴사 소식은 어디까지 가야 할까?",
      subtitle: "자료실에 접속하던 직원이 어제 퇴사했다",
      diagram: drawIrScope(1, ["어제 오후 6시의 기록", "인사팀", "퇴사 처리", "자료실", "계정은 켜짐"]),
      takeaway: "**인사팀**이 퇴사를 처리해도 자료실에 권한이 남을 수 있다.",
      narration: "한 직원이 어제 퇴사했다. 인사팀이 명단에서 이름을 뺐을 때 자료실의 계정도 함께 꺼졌을까? 두 기록을 대조하려면 그 사이에서 권한을 바꾸는 시스템도 조사해야 한다.",
      mentions: ["인사팀"],
    },
    {
      label: "위험 평가", title: "어떤 정보가 누구에게 보일까?",
      subtitle: "발생 가능성과 업무 영향을 각각 평가한 예",
      diagram: drawIrScope(2, ["등급을 곱한 점수", "발생 가능성", "3등급", "업무 영향", "4등급"]),
      takeaway: "**위험 평가**에서 12점이 나왔다. 이제 그 점수를 매긴 이유를 살핀다.",
      narration: "퇴사 뒤에도 접속할 수 있고 고객 정보까지 볼 수 있다고 가정한다. 여기서 12는 점검 순서를 정하는 데 쓰는 점수다. 실제로 일어날 확률과 피해 금액은 따로 확인한다.",
      mentions: ["위험 평가"],
    },
    {
      label: "권한 회수", title: "회수 요청서에 완료라고 적혀 있다",
      subtitle: "자료실에서도 같은 결과가 나와야 한다",
      diagram: drawIrScope(3, ["한 계정으로 확인한 두 기록", "작업 이력", "권한 삭제", "시험 결과", "접속 거절"]),
      takeaway: "**권한 회수** 시각과 접속을 거절한 기록을 맞춰 본다.",
      narration: "계정 관리자가 권한을 지운 시각을 찾았다. 같은 조건을 갖춘 시험 계정으로 자료실이 접속을 거절하는지 확인하고 기록을 남긴다.",
      mentions: ["권한 회수"],
    },
    {
      label: "재검사", title: "한 명의 기록이 빠졌다면",
      subtitle: "퇴사자 여섯 명 중 세 명을 먼저 확인한 예",
      diagram: drawIrScope(4, ["퇴사자 여섯 명을 다시 확인", "첫 표본", "3명 중 1명 누락", "추가 확인", "나머지 3명"]),
      takeaway: "**재검사**에서는 누락을 고친 뒤 나머지 세 명까지 대조한다.",
      narration: "퇴사 알림이 한 번 빠진 이유를 찾아 고친다. 같은 경로를 이용한 사람의 권한도 남았을 수 있으니 첫 표본 세 명과 나머지 세 명 모두를 다시 확인한다.",
      mentions: ["재검사"],
    },
  ],
};
