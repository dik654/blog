// 장면 1 overview, 장면 2 shapes, 장면 3 funnel, 장면 4 origins, 장면 5 seed, 장면 6 ledger, 장면 7 counts, 장면 8 curve, 장면 9 sources-check
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { bigScenes } from "./adapt-head-flow-bd14-15.ts";

/**
 * 글 머리 큰 그림: ai/finetuning-data-sourcing(4권 4부 15장 첫 글). 장 그림의 "자료 모으기" 칸을 확대한다.
 * 구체물은 가상 도서관 안내 기록 12만 건(설명용 가정)이 2,200건의 출처 적은 자료가 되는 과정이다.
 */
const ZOOM = { path: ["4권 만들기", "도메인 맞춤", "자료 모으기"], origin: { x: 222, y: 25 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-data-source",
  tag: "자료 모으기",
  question: "쓸 수 있는 건 몇 건?",
  scenes: bigScenes(ZOOM, "자료가 필요", [
    {
      add: ["기록 12만", "그대로는 곤란"],
      label: "기록",
      title: "기록 12만 건을 그대로 학습하면 곤란하다",
      subtitle: "틀린 답, 전화번호, 중복 질문(가정)",
      takeaway: "알아야 할 숫자는 걸러 내고 **남는 건수**다",
      narration: "공개 모델을 도서관 안내에 맞추려는데 기록 12만 건에 틀린 답과 개인정보와 중복이 섞여 있다. 그대로는 못 쓴다.",
      mentions: ["공개 모델", "기록 12만"],
      notes: ["이용자 질문과 상담 답", "해결 안 된 답도 섞여 있음"],
    },
    {
      add: ["한 줄 모양", "대화 한 건"],
      label: "모양",
      title: "모으기 전에 파일 한 줄의 모양을 정한다",
      subtitle: "말투를 가르치면 대화 한 건이 한 줄",
      takeaway: "**한 줄 모양**이 출처와 빈칸을 정한다",
      narration: "이 사례는 질문과 답의 말투를 가르치므로 대화 한 건이 한 줄이다. 한 줄 모양을 정해야 어디서 무엇을 뽑을지도 정해진다.",
      mentions: ["한 줄 모양"],
    },
    {
      add: ["2,200건", "검수 합격"],
      label: "깔때기",
      title: "12만 건이 걸러져 2,200건이 된다",
      subtitle: "해결 표시, 개인정보, 중복, 평가셋, 검수",
      takeaway: "학습 자료의 크기는 **2,200건**이다",
      narration: "해결 표시가 있는 것만 남기고 개인정보 채널과 중복을 빼고 평가셋 200건을 뗀 뒤 검수하면 2,200건이다.",
      mentions: ["2,200건"],
    },
    {
      add: ["출처 다섯", "갈래마다 확인"],
      label: "출처",
      title: "자료는 다섯 갈래에서 오고 볼 것이 다르다",
      subtitle: "기록, 공개, 웹, 직접 쓰기, 합성",
      takeaway: "**출처 다섯**마다 권리와 함정이 다르다",
      narration: "내 기록, 공개 데이터셋, 웹, 직접 쓰기, 큰 모델 합성이 있다. 출처 다섯 각각에 먼저 확인할 것이 따로 있다.",
      mentions: ["출처 다섯"],
    },
    {
      add: ["시드 60건", "유형 12×5"],
      label: "시드",
      title: "직접 쓸 때는 유형 목록부터 만든다",
      subtitle: "12유형 × 5건, 한 건 4분(가정)",
      takeaway: "**시드 60건**은 합성의 씨앗이자 평가 기준",
      narration: "유형 12가지에 5건씩 쓰면 시드 60건이고 240분이다. 규칙에 없는 질문 유형을 일부러 넣는다.",
      mentions: ["시드 60건"],
    },
    {
      add: ["출처 장부", "같은 id"],
      label: "장부",
      title: "어느 줄이 어디서 왔는지 장부에 남긴다",
      subtitle: "학습 파일과 같은 id의 별도 파일",
      takeaway: "**출처 장부**가 있어야 그 줄만 지운다",
      narration: "삭제 요청이 오면 그 줄만 골라 지워야 한다. 출처, 조건, 가져온 날, 처리 방법을 출처 장부에 같은 id로 적는다.",
      mentions: ["출처 장부"],
    },
    {
      add: ["필요 건수", "조건부 보고값"],
      label: "건수",
      title: "몇 건이면 되는가는 조건에 달려 있다",
      subtitle: "지시 튜닝 1,000건 안팎이라는 보고",
      takeaway: "보고된 **필요 건수**는 그 실험 조건 안의 값",
      narration: "말투 고치기는 수백에서 천 건 안팎, 새 분류는 범주마다 수십에서 수백 건으로 보고된다. 필요 건수는 조건이 다르면 달라진다.",
      mentions: ["필요 건수"],
    },
    {
      set: { 7: ["학습 곡선", "52·61·64점"] },
      label: "곡선",
      title: "내 곡선은 4분의 1, 2분의 1, 전체로 그린다",
      subtitle: "550, 1,100, 2,200건(가정)",
      takeaway: "**학습 곡선**의 끝 3점은 흔들림 안이다",
      narration: "건당 이득이 0.0164에서 0.0027점으로 줄었다. 학습 곡선이 휘었지만 마지막 3점은 평가셋 200건의 흔들림 안에 있다.",
      mentions: ["학습 곡선"],
    },
    {
      set: { 0: ["공개 모델", "가정 표시"] },
      label: "확인",
      title: "확인한 것과 못 한 것을 나눠 남긴다",
      subtitle: "법령 원문은 열지 못했다",
      takeaway: "**공개 모델**의 자료 기준은 확인한 만큼만",
      narration: "건수와 점수는 가정이고 논문은 요약 도구로 읽었다. 공개 모델에 쓸 자료의 법적 기준은 원문을 못 열어 적지 않았다.",
      mentions: ["공개 모델"],
    },
  ]),
};
