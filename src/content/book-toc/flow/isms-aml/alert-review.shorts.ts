import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const ALERT_CHAPTER = {
  id: "review-alert-review", tag: "7장 경보", question: "경보는 무엇을 알려 줄까?",
  scenes: trace("출금 세 건", "수취인 세 명", {
    title: "이번 달에는 수취인이 세 명이다", subtitle: "거래처가 늘었다는 고객의 설명을 들었다",
    compare: ["지난달과 비교", "지난달", "한 곳", "이번 달", "세 곳"],
    takeaway: "**출금 세 건**이 한꺼번에 검토 대상이 됐다.",
    narration: "평소와 달라진 점은 수취인의 수다. 새 거래처가 생겼다는 설명은 세 사람이 누구인지 확인할 출발점이 된다.",
    mentions: ["출금 세 건"],
  }, [
    {
      target: "isms-aml/aml-cdd-deep", node: ["고객 확인", "고객의 설명", "거래 목적"],
      title: "누구와 왜 거래했을까?", subtitle: "기존 고객 정보와 새 자료를 대조한다",
      compare: ["자료를 맞춰 본다", "고객 정보", "사업 내용", "거래 자료", "대금 지급"],
      takeaway: "**거래 목적**과 고객의 실제 사업을 함께 살핀다.",
      narration: "고객이 어떤 사업을 하는지, 누구를 위해 거래하는지 확인한다. 이전에 파악한 정보로 이번 거래를 설명할 수 없다면 더 알아볼 점을 기록한다.",
      mentions: ["거래 목적"],
    },
    {
      target: "isms-aml/aml-fds-deep", node: ["경보 확인", "거래 목적", "검토할 건"],
      title: "어떤 변화로 경보가 울렸을까?", subtitle: "경보의 근거가 된 기록으로 돌아간다",
      compare: ["경보의 근거", "관찰한 값", "수취인 세 명", "이전 기록", "수취인 한 명"],
      takeaway: "경보가 가리킨 거래들을 **검토할 건**으로 묶는다.",
      narration: "수취인 수를 센 기간이 같은지, 세 거래가 같은 고객의 것인지부터 확인한다. 이후 담당자가 실제 입출금 내역과 고객의 설명을 함께 읽을 수 있게 연결한다.",
      mentions: ["검토할 건"],
    },
    {
      target: "isms-aml/aml-str-reporting", node: ["보고 검토", "검토할 건", "판단 근거"],
      title: "어떤 근거로 보고 여부를 정했을까?", subtitle: "설명과 맞지 않는 부분을 기록한다",
      compare: ["사실과 판단", "확인한 사실", "거래 기록", "남은 의문", "설명과 차이"],
      takeaway: "경보를 검토한 뒤 보고 여부와 **판단 근거**를 남긴다.",
      narration: "확인한 사실 중 무엇이 의심을 뒷받침하는지, 고객의 설명과 어떤 부분이 맞는지 구분한다. 보고 관련 기록은 권한이 있는 담당자만 볼 수 있게 관리한다.",
      mentions: ["판단 근거"],
    },
  ], { path: ["2권 거래 검토", "1부 고객", "7장 경보"], origin: { x: 222, y: 99 } }),
} satisfies ShortExplainerSpec;
