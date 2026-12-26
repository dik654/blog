import type { ShortDiagram, ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절(h2)의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문의 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]): ShortDiagram => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight });

export const SPEC_SMALL: ShortExplainerSpec = {
  id: "vsd-small",
  tag: "3절 작은 사례",
  question: "어디서 거부될까?",
  scenes: [
    {
      label: "두 분포",
      title: "큰 모델 70·30, 빠른 부품 40·60",
      subtitle: "가정한 두 토큰",
      diagram: D([N("p", "기준 p", "70·30", 0, 0, "base"), N("q", "초안 q", "40·60", 0, 1, "accent")], "q", "p", ["p", "q"]),
      takeaway: "**초안 q**는 A를 덜 낸다",
      narration: "기준 p는 A·B를 70%·30%로, 초안 q는 40%·60%로 낸다. 논문 실측값이 아닌 가정이다.",
      mentions: ["초안 q", "기준 p"],
    },
    {
      label: "남는 비중",
      title: "A 40%, B 30%가 먼저 남는다",
      subtitle: "30%가 빈다",
      diagram: D([N("p", "기준 p", "70·30", 0, 0, "base"), N("q", "초안 q", "40·60", 0, 1, "accent"), N("gap", "거부 30%", "A로 채움", 1, 1, "warn")], "p", "gap", ["gap"]),
      takeaway: "**거부 30%**는 A 몫이다",
      narration: "기준 p와 맞춰 받아들이면 A 40%·B 30%만 남고 거부 30%가 빈다. 이 빈칸을 A로 채운다.",
      mentions: ["거부 30%", "기준 p"],
    },
    {
      label: "결과",
      title: "A·B·B·A가 A·B·A가 된다",
      subtitle: "첫 거부에서 멈춤",
      diagram: D([N("p", "기준 p", "70·30", 0, 0, "base"), N("q", "초안 q", "40·60", 0, 1, "accent"), N("gap", "거부 30%", "A로 채움", 1, 1, "warn"), N("res", "결과", "A·B·A", 1, 2, "accent")], "gap", "res", ["res"]),
      takeaway: "**결과** 셋째가 A로 바뀐다",
      narration: "비교값 .6과 .4는 통과하고 .8은 거부된다. 결과는 A·B·A다.",
      mentions: ["결과"],
    },
  ],
};

export const SPEC_CAUSAL: ShortExplainerSpec = {
  id: "vsd-causal",
  tag: "4절 첫 거부",
  question: "뒤 후보를 살릴 수 있나?",
  scenes: [
    {
      label: "가정한 앞 글",
      title: "넷째는 A·B·B 뒤에 만들었다",
      subtitle: "조건이 다르다",
      diagram: D([N("four", "넷째 A", "A·B·B 뒤", 0, 0, "accent"), N("real", "실제 글", "A·B·A", 0, 1, "base")], "four", "real", ["four", "real"]),
      takeaway: "**넷째 A**의 앞 글은 A·B·B다",
      narration: "넷째 A는 앞에 A·B·B가 있다고 보고 만든 후보다.",
      mentions: ["넷째 A"],
    },
    {
      label: "멈춤",
      title: "첫 거부에서 끊고 하나만 넣는다",
      subtitle: "뒤는 버린다",
      diagram: D([N("four", "넷째 A", "A·B·B 뒤", 0, 0, "accent"), N("real", "실제 글", "A·B·A", 0, 1, "base"), N("fix", "교체 토큰", "하나만", 1, 1, "store")], "real", "fix", ["fix"]),
      takeaway: "**교체 토큰** 하나만 넣는다",
      narration: "실제 글은 A·B·A라 조건이 다르다. 첫 거부 자리에 교체 토큰 하나를 넣고 뒤를 버린다.",
      mentions: ["교체 토큰", "실제 글"],
    },
    {
      label: "보너스",
      title: "모두 통과하면 하나를 더 고른다",
      subtitle: "최대 K+1",
      diagram: D([N("four", "넷째 A", "A·B·B 뒤", 0, 0, "accent"), N("real", "실제 글", "A·B·A", 0, 1, "base"), N("fix", "교체 토큰", "하나만", 1, 1, "store"), N("bonus", "보너스", "최대 5개", 1, 2, "base")], "real", "bonus", ["bonus"]),
      takeaway: "**보너스**까지 최대 다섯이다",
      narration: "후보 네 개가 모두 통과하면 보너스를 더해 최대 다섯 토큰이 확정된다.",
      mentions: ["보너스"],
    },
  ],
};

export const SPEC_WHY: ShortExplainerSpec = {
  id: "vsd-why",
  tag: "5절 필요한 일",
  question: "무엇을 함께 맞출까?",
  scenes: [
    {
      label: "출력",
      title: "분포를 지키고 첫 거부에서 자른다",
      subtitle: "앞의 두 일",
      diagram: D([N("dist", "분포 보존", "부족분 보충", 0, 0, "accent"), N("cut", "첫 거부", "뒤를 자름", 0, 1, "base")], "dist", "cut", ["dist", "cut"]),
      takeaway: "**분포 보존**이 첫 번째 일이다",
      narration: "공통 확률은 받아들이고 부족분을 채워 분포 보존을 지킨 뒤, 첫 거부 뒤를 자른다.",
      mentions: ["분포 보존", "첫 거부"],
    },
    {
      label: "기록",
      title: "글 길이와 기록 길이는 다르다",
      subtitle: "교체 토큰",
      diagram: D([N("dist", "분포 보존", "부족분 보충", 0, 0, "accent"), N("cut", "첫 거부", "뒤를 자름", 0, 1, "base"), N("kv", "기록 길이", "글보다 짧음", 1, 1, "store")], "cut", "kv", ["kv"]),
      takeaway: "**기록 길이**가 한 자리 짧을 수 있다",
      narration: "교체 토큰은 글에 붙지만 다음 계산은 다음 회차라, 첫 거부 뒤 기록 길이가 글보다 짧을 수 있다.",
      mentions: ["기록 길이", "첫 거부"],
    },
    {
      label: "시간",
      title: "네 조건이 맞아야 빠르다",
      subtitle: "시간 장부",
      diagram: D([N("dist", "분포 보존", "부족분 보충", 0, 0, "accent"), N("cut", "첫 거부", "뒤를 자름", 0, 1, "base"), N("kv", "기록 길이", "글보다 짧음", 1, 1, "store"), N("time", "시간 장부", "준비+검증", 1, 2, "base")], "kv", "time", ["time"]),
      takeaway: "**시간 장부**가 마지막 판정이다",
      narration: "후보 준비와 검증이 길면 순차 생성보다 느리므로 시간 장부에 모두 넣는다.",
      mentions: ["시간 장부"],
    },
  ],
};

export const SPEC_NAMES: ShortExplainerSpec = {
  id: "vsd-names",
  tag: "6절 이름",
  question: "누가 무엇을 맡나?",
  scenes: [
    {
      label: "내는 쪽",
      title: "싸게 후보를 만든다",
      subtitle: "draft·proposer",
      diagram: D([N("draft", "초안 모델", "후보 4개", 0, 0, "accent"), N("target", "기준 모델", "검사", 0, 1, "base")], "draft", "target", ["draft", "target"]),
      takeaway: "**초안 모델**이 A·B·B·A를 낸다",
      narration: "큰 모델보다 싸게 후보를 만드는 초안 모델이 A·B·B·A를 낸다.",
      mentions: ["초안 모델"],
    },
    {
      label: "가르는 일",
      title: "수락하거나 부족분으로 바꾼다",
      subtitle: "acceptance",
      diagram: D([N("draft", "초안 모델", "후보 4개", 0, 0, "accent"), N("target", "기준 모델", "검사", 0, 1, "base"), N("acc", "수락", "A·B 유지", 1, 1, "base"), N("res", "부족분", "B를 A로", 1, 0, "store")], "target", "acc", ["acc", "res"]),
      takeaway: "**수락**과 교체가 둘로 나뉜다",
      narration: "기준 모델 비중과 견줘 수락(acceptance)하고, 거부된 비중은 부족분 표집으로 채운다.",
      mentions: ["수락", "기준 모델", "부족분"],
    },
    {
      label: "정리",
      title: "다른 앞 문장의 기록을 뺀다",
      subtitle: "rollback",
      diagram: D([N("draft", "초안 모델", "후보 4개", 0, 0, "accent"), N("target", "기준 모델", "검사", 0, 1, "base"), N("acc", "수락", "A·B 유지", 1, 1, "base"), N("res", "부족분", "B를 A로", 1, 0, "store"), N("back", "되돌리기", "8에서 6", 1, 2, "base")], "acc", "back", ["back"]),
      takeaway: "**되돌리기**로 8자리가 6자리다",
      narration: "잠정 8자리 기록에서 두 자리를 빼는 일이 되돌리기(rollback)다.",
      mentions: ["되돌리기"],
    },
  ],
};

export const SPEC_TRACE: ShortExplainerSpec = {
  id: "vsd-trace",
  tag: "7절 한 요청",
  question: "점수 주소는 어떻게 맞출까?",
  scenes: [
    {
      label: "입력",
      title: "확정 1개와 후보 4개를 넣는다",
      subtitle: "KV는 앞 3자리",
      diagram: D([N("in", "입력 다섯", "확정1+후보4", 0, 0, "accent"), N("sc", "점수 다섯", "index 0..4", 0, 1, "base")], "in", "sc", ["in", "sc"]),
      takeaway: "**입력 다섯**을 한 번에 넣는다",
      narration: "확정 글 네 자리 가운데 KV는 앞 세 자리만 있다. 마지막 확정 토큰과 후보 넷, 입력 다섯을 넣는다.",
      mentions: ["입력 다섯"],
    },
    {
      label: "한 칸 밀림",
      title: "점수 뒤의 입력이 검사 대상이다",
      subtitle: "index + 1",
      diagram: D([N("in", "입력 다섯", "확정1+후보4", 0, 0, "accent"), N("sc", "점수 다섯", "index 0..4", 0, 1, "base"), N("id", "후보 ID", "한 칸 뒤", 1, 1, "store")], "sc", "id", ["id"]),
      takeaway: "**후보 ID**는 오른쪽 한 칸에서 읽는다",
      narration: "점수 다섯 가운데 앞 넷은 한 칸 뒤의 후보 ID를, 마지막은 보너스를 판단한다.",
      mentions: ["후보 ID", "점수 다섯"],
    },
    {
      label: "판정",
      title: "수락 2, 확정 출력 3",
      subtitle: "셋째에서 거부",
      diagram: D([N("in", "입력 다섯", "확정1+후보4", 0, 0, "accent"), N("sc", "점수 다섯", "index 0..4", 0, 1, "base"), N("id", "후보 ID", "한 칸 뒤", 1, 1, "store"), N("next", "다음 회차", "A·B·A 뒤", 1, 2, "base")], "id", "next", ["next"]),
      takeaway: "**다음 회차**는 A·B·A에서 시작한다",
      narration: "A·B를 남기고 셋째를 A로 바꾼 뒤 다음 회차는 확정 글을 조건으로 다시 시작한다.",
      mentions: ["다음 회차"],
    },
  ],
};

export const SPEC_BOUNDARY: ShortExplainerSpec = {
  id: "vsd-bound",
  tag: "12절 경계",
  question: "켜기 전에 무엇을 볼까?",
  scenes: [
    {
      label: "분포",
      title: "greedy 제안은 원핫으로 다룬다",
      subtitle: "실제 뽑는 분포",
      diagram: D([N("q", "제안 분포", "원핫이면 q=1", 0, 0, "accent"), N("p", "기준 분포", "제약 적용 뒤", 0, 1, "base")], "q", "p", ["q", "p"]),
      takeaway: "**제안 분포**를 실제대로 둔다",
      narration: "greedy 제안은 확신도가 아니라 한 토큰만 1인 제안 분포로 취급한다.",
      mentions: ["제안 분포"],
    },
    {
      label: "상태",
      title: "분포 보존은 같은 문자열을 뜻하지 않는다",
      subtitle: "정밀도·시드",
      diagram: D([N("q", "제안 분포", "원핫이면 q=1", 0, 0, "accent"), N("p", "기준 분포", "제약 적용 뒤", 0, 1, "base"), N("st", "상태 정리", "q=0·패딩", 1, 1, "store")], "p", "st", ["st"]),
      takeaway: "**상태 정리**도 확인한다",
      narration: "q=0 방어, 패딩, 정밀도, 되돌리기 같은 상태 정리를 확인한 뒤 단독 실행과 비교한다.",
      mentions: ["상태 정리"],
    },
    {
      label: "전체 시간",
      title: "같은 부하에서 끄고 켠 것을 비교한다",
      subtitle: "TTFT·ITL",
      diagram: D([N("q", "제안 분포", "원핫이면 q=1", 0, 0, "accent"), N("p", "기준 분포", "제약 적용 뒤", 0, 1, "base"), N("st", "상태 정리", "q=0·패딩", 1, 1, "store"), N("t", "전체 시간", "부하 고정", 1, 2, "base")], "st", "t", ["t"]),
      takeaway: "**전체 시간**으로 방식을 고른다",
      narration: "후보 방식은 이름이 아니라 같은 부하의 후보 비용, 수락 길이, 검증 시간, KV로 전체 시간을 비교해 고른다.",
      mentions: ["전체 시간"],
    },
  ],
};
