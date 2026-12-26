// 장면 1 overview, 장면 2 labels, 장면 3 split, 장면 4 dedup, 장면 5 pii, 장면 6 distribution, 장면 7 funnel, 장면 8 data-card, 장면 9 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { bigScenes } from "./adapt-head-flow-bd14-15.ts";

/**
 * 글 머리 큰 그림: ai/training-data-quality-gates(4권 4부 15장 넷째 글). 장 그림의 "품질 거르기" 칸을 확대한다.
 * 숫자는 모두 글의 설명용 가정이다(94 → 71, 2,400 → 1,850 → 1,457).
 */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "품질 거르기"], origin: { x: 66, y: 173 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-data-quality",
  tag: "자료 품질",
  question: "94점이 왜 71점?",
  scenes: bigScenes(ZOOM, "자료가 필요", [
    {
      add: ["평가 94점", "운영 71점"],
      label: "착시",
      title: "평가 94점이 처음 보는 문서에서는 71점이었다",
      subtitle: "같은 문서가 양쪽에 갔다(가정)",
      takeaway: "**평가 94점**은 본 문서를 다시 읽은 점수",
      narration: "공개 모델을 맞추며 문답 2,400쌍을 쌍마다 무작위로 나눴다. 평가 94점이 나왔지만 문서별로 나눠 다시 재면 71점이다.",
      mentions: ["공개 모델", "평가 94점"],
      notes: ["안내문 120개, 문답 2,400쌍", "점검 다섯 가지가 필요"],
    },
    {
      add: ["카파 0.67", "라벨 점검"],
      label: "라벨",
      title: "두 사람이 따로 붙여 보고 우연 일치를 뺀다",
      subtitle: "단순 일치 85/100",
      takeaway: "일치율 0.85가 **카파 0.67**로 내려간다",
      narration: "합격이 많은 자료는 아무렇게나 붙여도 꽤 맞는다. 우연 일치 0.54를 빼면 카파 0.67이고 목표에 못 미치면 지침을 고친다.",
      mentions: ["카파 0.67"],
    },
    {
      add: ["문서 단위", "분할"],
      label: "분할",
      title: "쌍이 아니라 출처 단위로 나눈다",
      subtitle: "불리기는 나눈 뒤 학습 쪽에서만",
      takeaway: "**문서 단위** 분할이라야 누출이 없다",
      narration: "같은 문서의 쌍은 한쪽에만 가게 문서 단위로 나눈다. 상담 기록은 고객, 합성은 씨앗이 나누는 단위다.",
      mentions: ["문서 단위"],
    },
    {
      add: ["세 겹 중복", "글자·조각·뜻"],
      label: "중복",
      title: "같은 글을 해시, 자카드, 임베딩으로 찾는다",
      subtitle: "값싼 것부터 세 겹",
      takeaway: "**세 겹 중복** 검사는 학습 쪽에서 지운다",
      narration: "정확 중복은 해시로, 근접 중복은 조각 자카드로, 같은 뜻은 임베딩으로 찾는다. 세 겹 중복을 지울 때 평가셋은 건드리지 않는다.",
      mentions: ["세 겹 중복"],
    },
    {
      add: ["표지 치환", "잔존 검사"],
      label: "가림",
      title: "개인정보는 표지로 바꾸고 남은 것을 읽어 센다",
      subtitle: "500건에 0건이면 0.6% 아래",
      takeaway: "**표지 치환** 뒤에 사람이 잔존을 센다",
      narration: "번호는 정규식으로 표지 치환하지만 이름은 남는다. 표본 500건을 읽어 잔존율이 기준을 넘는 출처는 뺀다.",
      mentions: ["표지 치환"],
    },
    {
      add: ["분포 표", "운영과 비교"],
      label: "분포",
      title: "학습 파일과 운영 질문을 한 표에 나란히",
      subtitle: "길이 95% 720 대 990",
      takeaway: "**분포 표**의 큰 차이가 보강할 자리다",
      narration: "길이, 주제 비율, 근거 없는 질문, 답의 첫 낱말을 분포 표 한 장에 놓는다. 운영의 긴 입력은 학습에서 본 적이 없다.",
      mentions: ["분포 표"],
    },
    {
      set: { 1: ["2,400→1,457", "학습에 쓸 쌍"] },
      label: "차례",
      title: "다섯 점검을 순서대로 지나면 1,457쌍이 남는다",
      subtitle: "총 1,850, 문서 단위 80/10/10",
      takeaway: "**2,400→1,457** 은 점검을 거친 건수다",
      narration: "형식과 정확 중복부터 분포 표까지 지나면 1,850쌍이 되고 학습 쪽은 2,400→1,457로 줄어든다. 모두 가정 숫자다.",
      mentions: ["2,400→1,457"],
    },
    {
      set: { 2: ["판과 카드", "해시 기록"] },
      label: "판",
      title: "자료마다 판 번호와 설명 카드를 남긴다",
      subtitle: "알려진 쏠림 칸까지",
      takeaway: "**판과 카드**가 있어야 결과를 다시 만든다",
      narration: "자료를 고칠 때마다 판과 카드를 남긴다. 실행 기록에는 자료 판, 분할 해시, 템플릿 판을 함께 적는다.",
      mentions: ["판과 카드"],
    },
    {
      set: { 0: ["공개 모델", "확인 범위"] },
      label: "확인",
      title: "확인한 문서와 가정한 숫자를 가른다",
      subtitle: "법령 원문은 열지 못했다",
      takeaway: "**공개 모델** 자료의 숫자는 직접 재야 한다",
      narration: "도구 문서는 열어 봤고 94와 71, 분포 비율은 가정이다. 공개 모델 자료의 문턱값은 쌍을 읽어 정한다.",
      mentions: ["공개 모델"],
    },
  ]),
};
