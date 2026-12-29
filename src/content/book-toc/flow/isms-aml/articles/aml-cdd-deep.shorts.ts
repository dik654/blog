// 장면 1 overview, 장면 2 identity-beneficial-owner, 장면 3 risk-refresh-edd, 장면 4 cdd-release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { recordPath } from "../record-path.ts";

const drawHanulCustomerCheck = recordPath([
  ["신원 확인", "고객의 설명", "법인 확인"],
  ["소유 확인", "주주 자료", "간접 지분"],
  ["목적 확인", "사업 내용", "거래 목적"],
  ["자료 갱신", "새 거래처", "확인 내역"],
], {
  path: ["2권 거래 검토", "7장 경보", "고객 확인"], origin: { x: 222, y: 25 },
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "hanul-customer-check", tag: "고객 확인", question: "거래처가 늘었다는 한울무역의 설명을 어떻게 확인할까?",
  scenes: [
    {
      label: "신원 확인", title: "한울무역이 새 거래처를 알렸다",
      subtitle: "법인 명의와 신청한 사람의 권한을 확인한다",
      diagram: drawHanulCustomerCheck(1, ["서로 다른 자료", "신청서", "한울무역", "법인 등기", "이름 일치"]),
      takeaway: "**법인 등기**와 이름이 같아도 신청한 사람의 권한을 확인해야 한다.",
      narration: "한울무역이 매입처를 늘렸다고 설명했다. 먼저 누가 회사를 대신해 신청했는지 보고, 신청서에 적힌 법인 정보를 독립적인 자료와 대조한다.",
      mentions: ["법인 등기"],
    },
    {
      label: "소유 확인", title: "법인 주주의 주주까지 따라간다",
      subtitle: "같은 날의 지분 두 개를 곱한다",
      diagram: drawHanulCustomerCheck(2, ["한 경로의 두 지분", "법인 A", "60퍼센트", "김민지", "50퍼센트"]),
      takeaway: "**김민지**가 이 경로로 가진 한울무역의 간접 지분은 삼십 퍼센트다.",
      narration: "한울무역의 지분 육십 퍼센트를 법인 A가 보유한다. 그 법인의 절반을 가진 김민지의 간접 지분을 계산하면 삼십 퍼센트다. 모두 예시 값이다.",
      mentions: ["김민지"],
    },
    {
      label: "목적 확인", title: "무엇을 사려고 대금을 보냈을까?",
      subtitle: "받는 곳과 청구서를 비교한다",
      diagram: drawHanulCustomerCheck(3, ["매입 대금", "받는 곳", "세 곳", "청구서 확인", "두 곳"]),
      takeaway: "확인한 두 곳은 **매입 대금**이라는 설명과 맞는다.",
      narration: "새로 등장한 세 곳 가운데 두 곳은 청구서의 상호가 일치한다. 나머지 한 곳은 지급 이유를 더 확인해야 한다.",
      mentions: ["매입 대금"],
    },
    {
      label: "자료 갱신", title: "추가 자료가 들어온 시각을 남긴다",
      subtitle: "거래할 때의 정보와 나중의 설명을 나눈다",
      diagram: drawHanulCustomerCheck(4, ["자료 도착 순서", "거래 당시", "두 장", "추가 접수", "한 장"]),
      takeaway: "**추가 접수** 이전에 검토한 자료와 이후 자료를 구분한다.",
      narration: "세 번째 청구서를 나중에 받았다. 거래 당시부터 갖고 있던 문서처럼 넣지 않고 언제 확인했는지를 남긴다. 경보를 검토할 사람이 두 시점의 차이를 볼 수 있어야 한다.",
      mentions: ["추가 접수"],
    },
  ],
};
