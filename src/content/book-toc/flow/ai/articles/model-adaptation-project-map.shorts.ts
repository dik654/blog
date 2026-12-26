// 장면 1 overview, 장면 2 shortfall, 장면 3 fork, 장면 4 materials, 장면 5 lap, 장면 6 time, 장면 7 map, 장면 8 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { bigScenes } from "./adapt-head-flow-bd14-15.ts";

/**
 * 글 머리 큰 그림: ai/model-adaptation-project-map(4권 4부 14장 첫 글). 장 그림의 "프로젝트 지도" 칸을 확대한다.
 * 주인공 "공개 모델"(속이 빈 분홍 원 점)은 4부 그림에서 이어받아 C0·R0에서 시작한다.
 * 숫자는 모두 글에 있는 설명용 가정이다(100문항, 54점, 46건, 20·17·9, 20일 중 15일).
 */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "프로젝트 지도"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-adapt-map",
  tag: "프로젝트 지도",
  question: "한 바퀴는 어떻게 돌까?",
  scenes: bigScenes(ZOOM, "그대로는 틀림", [
    {
      add: ["랭크 표", "3주 뒤 재시작"],
      label: "출발",
      title: "랭크부터 고른 프로젝트는 3주 뒤 다시 시작했다",
      subtitle: "평가셋도 자료 형식도 정하지 않았다",
      takeaway: "**랭크 표**보다 앞에서 정할 일이 있었다",
      narration: "공개 모델을 맞추겠다며 랭크 표부터 만든 가상 프로젝트는 셋째 주에 자료 형식이 어긋난 것을 알았다. 나아졌는지 말할 평가셋도 없었다.",
      mentions: ["공개 모델", "랭크 표"],
      notes: ["첫 주: 랭크와 학습률 비교", "셋째 주: 형식이 어긋남"],
    },
    {
      add: ["틀린 답", "46건"],
      label: "나누기",
      title: "100문항을 풀려 틀린 46건을 먼저 센다",
      subtitle: "프롬프트만 쓴 기준선은 54점(가정)",
      takeaway: "**틀린 답** 46건이 풀어야 할 문제의 전부다",
      narration: "공개 모델에 프롬프트만 주고 100문항을 풀게 해 54문항을 맞혔다고 가정한다. 남은 틀린 답 46건을 한 건씩 읽어 이유를 적는다.",
      mentions: ["공개 모델", "틀린 답"],
    },
    {
      add: ["수단", "검색·LoRA·학습"],
      set: { 2: ["틀린 답", "20·17·9"] },
      label: "갈림",
      title: "이유가 다르면 수단도 갈린다",
      subtitle: "지식 20, 형식 17, 능력 9건",
      takeaway: "수단은 사다리가 아니라 **이유별 갈림길**이다",
      narration: "지식이 모자란 20건은 검색, 형식이 틀린 17건은 예시와 LoRA, 능력이 모자란 9건은 라벨 붙은 글로 푼다. 수단마다 고치는 대상이 다르다.",
      mentions: ["수단", "LoRA"],
    },
    {
      add: ["자료 한 줄", "다섯 모양"],
      label: "자료",
      title: "수단이 정해지면 자료 한 줄의 모양이 정해진다",
      subtitle: "같은 조문에서도 다섯 모양이 나온다",
      takeaway: "**자료 한 줄**의 모양은 수단이 정한다",
      narration: "검색은 문서 조각, LoRA는 대화 한 건, 분류는 글과 라벨을 요구한다. 수단을 바꾸면 모아 둔 자료 한 줄을 그대로 쓰기 어렵다.",
      mentions: ["자료 한 줄"],
    },
    {
      add: ["열두 걸음", "파일 하나씩"],
      label: "걸음",
      title: "걸음마다 파일 하나가 남아 다음 입력이 된다",
      subtitle: "eval.jsonl에서 logs/까지",
      takeaway: "**열두 걸음**은 앞 파일이 뒤의 입력이다",
      narration: "평가셋이 없으면 기준선을 못 재고, 기준선이 없으면 수단을 못 정한다. 그래서 열두 걸음을 순서대로 밟으며 파일을 남긴다.",
      mentions: ["열두 걸음"],
    },
    {
      add: ["자료·평가", "20일 중 15일"],
      label: "시간",
      title: "20일 가운데 15일이 자료와 평가에 든다",
      subtitle: "학습 실행은 하루(가정)",
      takeaway: "달력을 잡아먹는 것은 **자료·평가**다",
      narration: "평가셋과 기준선 4일, 모으고 거르기 9일, 합격 판정 2일을 더하면 15일이다. 자료·평가가 전체의 75%를 차지한다고 가정한다.",
      mentions: ["자료·평가"],
    },
    {
      add: ["다음 글", "모델 고르기"],
      label: "지도",
      title: "한 바퀴의 세부는 뒤의 글이 나눠 받는다",
      subtitle: "모델을 고르고 자료 네 편으로 파일을 만든다",
      takeaway: "**다음 글**은 모델 고르기다",
      narration: "읽는 순서는 프로젝트가 가는 순서와 같다. 다음 글에서 기반 모델을 고르고, 자료를 만들어 학습한 뒤 합격을 판정해 내보낸다.",
      mentions: ["다음 글"],
    },
    {
      set: { 1: ["확인 범위", "실행은 못 함"] },
      label: "확인",
      title: "초록 두 편은 읽었고 절차는 실행하지 못했다",
      subtitle: "점수와 배분은 가정",
      takeaway: "**확인 범위** 밖의 수치는 가정이다",
      narration: "논문 두 편의 초록만 열어 읽었다. 확인 범위에 학습 실행은 없고, 점수 54·69·83과 작업일 배분은 가정이다.",
      mentions: ["확인 범위"],
    },
  ]),
};
