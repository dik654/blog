/** ai/harness-failure-ablation의 절 머리 흐름 그림. small-case 절은 기존 그림이 절 머리에 있다. 숫자는 글의 (가정) 값이다. */
import type { ShortDiagram, ShortExplainerSpec, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = [label: string, role: string, tone?: ShortTone];
/** 상자를 차례대로 잇는 흐름. 마지막 상자가 이번 장면의 주인공이다. */
function chain(boxes: Box[], zoom?: ShortDiagram["zoom"]): ShortDiagram {
  const nodes = boxes.map(([label, role, tone], i) => ({ id: `n${i}`, label, role, x: 44, y: R[i], w: 200, tone: tone ?? (i === boxes.length - 1 ? ("accent" as const) : ("base" as const)) }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "request" }], highlight: [last.to], zoom };
}

export const ABL_OVERVIEW: ShortExplainerSpec = {
  id: "abl-overview",
  tag: "문제",
  question: "검토자를 더 붙일까?",
  scenes: [
    {
      label: "실패",
      title: "문서를 못 찾아 틀린 답을 냈다",
      subtitle: "출발점",
      diagram: chain([["작업자", "문서 필요"], ["틀린 답", "못 찾음", "warn"]]),
      takeaway: "**틀린 답**의 원인은 따로 있다",
      narration: "작업자가 필요한 문서를 못 찾아 틀린 답을 냈다.",
      mentions: ["작업자", "틀린 답"],
    },
    {
      label: "원인",
      title: "위치가 틀리면 검토자로는 안 된다",
      subtitle: "원인이 남음",
      diagram: chain([["작업자", "문서 필요"], ["틀린 답", "못 찾음", "warn"], ["문서 위치", "잘못됨"]]),
      takeaway: "**문서 위치**가 그대로면 원인도 남는다",
      narration: "검토자를 더 붙여도 문서 위치가 잘못돼 있으면 원인은 남는다.",
      mentions: ["문서 위치"],
    },
    {
      label: "확인",
      title: "고친 뒤 결과가 달라지는지 본다",
      subtitle: "두 종류의 작업",
      diagram: chain([["작업자", "문서 필요"], ["틀린 답", "못 찾음", "warn"], ["문서 위치", "한 곳 고침"], ["결과 비교", "어려운·기존"]]),
      takeaway: "**결과 비교**로 확인한다",
      narration: "문서 찾기를 고친 뒤 어려웠던 작업과 잘되던 작업의 결과 비교를 한다.",
      mentions: ["결과 비교"],
    },
  ],
};

export const ABL_BLACKBOX: ShortExplainerSpec = {
  id: "abl-blackbox",
  tag: "전후 비교",
  question: "무엇을 고정하나?",
  scenes: [
    {
      label: "고정",
      title: "입력과 도구 결과를 보관한다",
      subtitle: "다시 재현",
      diagram: chain([["실패 실행", "한 건"], ["고정 입력", "기대 상태"]]),
      takeaway: "먼저 **고정 입력**을 만든다",
      narration: "실패 실행의 입력, 도구 결과, 기대 상태를 고정 입력으로 보관한다.",
      mentions: ["실패 실행", "고정 입력"],
    },
    {
      label: "변경",
      title: "의심하는 부품 하나만 바꾼다",
      subtitle: "같은 작업 재실행",
      diagram: chain([["실패 실행", "한 건"], ["고정 입력", "기대 상태"], ["변경 하나", "같은 작업"]]),
      takeaway: "**변경 하나**만 둔다",
      narration: "의심하는 부품 하나만 바꿔 같은 작업을 다시 실행하고 새 실패도 함께 적는다.",
      mentions: ["변경 하나"],
    },
    {
      label: "판정",
      title: "실행 전에 정한 조건을 적용한다",
      subtitle: "뒤에 바꾸지 않음",
      diagram: chain([["실패 실행", "한 건"], ["고정 입력", "기대 상태"], ["변경 하나", "같은 작업"], ["채택 조건", "미리 정함"]]),
      takeaway: "**채택 조건**은 미리 정한다",
      narration: "마지막에 개선, 회귀, 비용을 미리 정한 채택 조건에 견준다.",
      mentions: ["채택 조건"],
    },
  ],
};

export const ABL_RECORD: ShortExplainerSpec = {
  id: "abl-record",
  tag: "비교 기록",
  question: "무엇을 남기나?",
  scenes: [
    {
      label: "조건",
      title: "같아야 하는 것을 적는다",
      subtitle: "입력·모델·환경",
      diagram: chain([["비교 기록", "한 작업"], ["같은 조건", "입력·모델"]]),
      takeaway: "**같은 조건**이 비교의 전제다",
      narration: "비교 기록에는 요청 입력, 모델 버전, 도구 응답, 실행 환경, 기대 결과를 담아 같은 조건을 만든다.",
      mentions: ["비교 기록", "같은 조건"],
    },
    {
      label: "변경",
      title: "바꾼 것은 안내 한 곳",
      subtitle: "함께 바꾸면 분리 불가",
      diagram: chain([["비교 기록", "한 작업"], ["같은 조건", "입력·모델"], ["안내 한 곳", "위치·버전"]]),
      takeaway: "바꾼 것은 **안내 한 곳**이다",
      narration: "문서 위치와 현재 버전을 알려 주는 안내 한 곳만 바꾼다.",
      mentions: ["안내 한 곳"],
    },
    {
      label: "결과",
      title: "전후를 쌍으로, 실패 위치까지",
      subtitle: "다음 수정의 근거",
      diagram: chain([["비교 기록", "한 작업"], ["같은 조건", "입력·모델"], ["안내 한 곳", "위치·버전"], ["전후 결과", "실패 위치"]]),
      takeaway: "**전후 결과**에 실패 위치를 붙인다",
      narration: "작업마다 전후 결과를 쌍으로 남기고, 못 찾았는지 못 읽었는지 틀렸는지 구분한다.",
      mentions: ["전후 결과"],
    },
  ],
};

export const ABL_CLASSIFY: ShortExplainerSpec = {
  id: "abl-classify",
  tag: "실패 위치",
  question: "같은 문구면 같나?",
  scenes: [
    {
      label: "흔적",
      title: "실행 흔적부터 본다",
      subtitle: "문구만으로 분류 안 함",
      diagram: chain([["실패 문구", "같아 보임"], ["실행 흔적", "먼저 확인"]]),
      takeaway: "**실행 흔적**으로 의심 지점을 정한다",
      narration: "실패 문구가 같아도 원인이 같다고 두지 않고 실행 흔적부터 본다.",
      mentions: ["실패 문구", "실행 흔적"],
    },
    {
      label: "위치",
      title: "어디서 막혔는지 가른다",
      subtitle: "자료·형식·권한·판정",
      diagram: chain([["실패 문구", "같아 보임"], ["실행 흔적", "먼저 확인"], ["실패 위치", "네 갈래"]]),
      takeaway: "**실패 위치**가 다르면 수정도 다르다",
      narration: "자료 위치, 도구 인자, 접근 권한, 완료 검사 가운데 어느 실패 위치인지 가른다.",
      mentions: ["실패 위치"],
    },
    {
      label: "수정",
      title: "위치에 맞는 수정을 고른다",
      subtitle: "권한은 문장으로 안 생김",
      diagram: chain([["실패 문구", "같아 보임"], ["실행 흔적", "먼저 확인"], ["실패 위치", "네 갈래"], ["맞는 수정", "한 곳"]]),
      takeaway: "**맞는 수정** 하나를 고른다",
      narration: "안내, 입력 형식, 승인 상태, 완료 검사 가운데 맞는 수정을 고른다.",
      mentions: ["맞는 수정"],
    },
  ],
};

export const ABL_TERMS: ShortExplainerSpec = {
  id: "abl-terms",
  tag: "ablation",
  question: "한 축만 바꿨나?",
  scenes: [
    {
      label: "재현",
      title: "실패 흔적을 fixture로 고정한다",
      subtitle: "replay",
      diagram: chain([["실패 흔적", "trace"], ["fixture", "재현 입력"]]),
      takeaway: "**fixture**로 다시 재현한다",
      narration: "실패 흔적을 fixture로 고정해 입력, 모델, 도구, 실행 환경, 기대 상태를 똑같이 재생한다.",
      mentions: ["실패 흔적", "fixture"],
    },
    {
      label: "분류",
      title: "책임 계층을 정하고 하나만 바꾼다",
      subtitle: "함께 바꾸면 귀속 불가",
      diagram: chain([["실패 흔적", "trace"], ["fixture", "재현 입력"], ["한 계층", "하나만 바꿈"]]),
      takeaway: "**한 계층**만 바꾼다",
      narration: "context를 놓친 것을 reviewer 문제로, 권한 거부를 prompt 문제로 잘못 분류하지 않고 한 계층만 바꾼다.",
      mentions: ["한 계층"],
    },
    {
      label: "비교",
      title: "실패와 기존 성공을 같이 본다",
      subtitle: "token·latency 포함",
      diagram: chain([["실패 흔적", "trace"], ["fixture", "재현 입력"], ["한 계층", "하나만 바꿈"], ["gate", "실패+성공"]]),
      takeaway: "**gate**는 회복과 회귀를 함께 본다",
      narration: "실패의 회복과 기존 성공의 회귀, token과 latency를 같은 표에 놓고 gate를 판정한다.",
      mentions: ["gate"],
    },
  ],
};

export const ABL_GATE: ShortExplainerSpec = {
  id: "abl-gate",
  tag: "채택 판정",
  question: "50%p면 충분할까?",
  scenes: [
    {
      label: "개선",
      title: "대상 12개의 성공이 늘었다",
      subtitle: "3/12 → 9/12",
      diagram: chain([["대상 12개", "3→9"], ["개선", "0.50"]]),
      takeaway: "**개선**은 50%p다",
      narration: "대상 12개의 성공률이 0.25에서 0.75로 올라 개선은 0.50이다(가정).",
      mentions: ["대상 12개", "개선"],
    },
    {
      label: "회귀",
      title: "기존 20개 중 1개가 깨졌다",
      subtitle: "1/20",
      diagram: chain([["대상 12개", "3→9"], ["개선", "0.50"], ["회귀", "0.05", "warn"]]),
      takeaway: "**회귀**는 5%다",
      narration: "기존 성공 20개 중 1개가 실패해 회귀는 0.05다(가정).",
      mentions: ["회귀"],
    },
    {
      label: "판정",
      title: "허용 0을 넘어 거절",
      subtitle: "두 조건 모두 필요",
      diagram: chain([["대상 12개", "3→9"], ["개선", "0.50"], ["회귀", "0.05", "warn"], ["판정 G", "0"]]),
      takeaway: "**판정 G**는 0이다",
      narration: "개선과 회귀 한도를 둘 다 만족해야 하는데 허용 0을 넘었으므로 판정 G는 0이다.",
      mentions: ["판정 G"],
    },
  ],
};

export const ABL_PAPER: ShortExplainerSpec = {
  id: "abl-paper",
  tag: "원문 적용",
  question: "원문이 증명했나?",
  scenes: [
    {
      label: "원문",
      title: "구성 요소를 하나씩 제거한다",
      subtitle: "2026-03-24",
      diagram: chain([["원문 글", "Anthropic"], ["하나씩", "제거 확인"]]),
      takeaway: "원문은 **하나씩** 제거해 확인했다",
      narration: "Anthropic의 원문 글은 여러 부분을 한꺼번에 줄이면 기여를 가르기 어려워 하나씩 제거해 확인했다고 설명한다.",
      mentions: ["원문 글", "하나씩"],
    },
    {
      label: "적용",
      title: "이 실험도 한 축만 바꾼다",
      subtitle: "안내 한 곳",
      diagram: chain([["원문 글", "Anthropic"], ["하나씩", "제거 확인"], ["이 실험", "안내 한 곳"]]),
      takeaway: "**이 실험**은 적용 사례다",
      narration: "이 실험은 다른 조건을 고정하고 안내 한 곳을 바꾸는 식으로 적용한 것이다.",
      mentions: ["이 실험"],
    },
    {
      label: "범위",
      title: "회귀율 식의 증명은 아니다",
      subtitle: "모델이 바뀌면 다시",
      diagram: chain([["원문 글", "Anthropic"], ["하나씩", "제거 확인"], ["이 실험", "안내 한 곳"], ["다른 모델", "다시 확인"]]),
      takeaway: "**다른 모델**의 근거는 아니다",
      narration: "원문은 회귀율 식을 통계로 증명한 논문이 아니고, 다른 모델에는 결과를 그대로 옮길 수 없다.",
      mentions: ["다른 모델"],
    },
  ],
};

export const ABL_LIMIT: ShortExplainerSpec = {
  id: "abl-limit",
  tag: "해석 범위",
  question: "한 번이면 될까?",
  scenes: [
    {
      label: "변동",
      title: "무작위성과 외부 변화가 있다",
      subtitle: "한 번의 차이",
      diagram: chain([["한 번 재생", "차이 하나"], ["변동", "모델·외부"]]),
      takeaway: "**변동**이 크면 확정하지 못한다",
      narration: "한 번 재생의 차이는 모델의 무작위성이나 외부 서비스의 변동일 수 있다.",
      mentions: ["한 번 재생", "변동"],
    },
    {
      label: "반복",
      title: "반복하고 분포를 본다",
      subtitle: "새 작업도 확인",
      diagram: chain([["한 번 재생", "차이 하나"], ["변동", "모델·외부"], ["반복·분포", "심각도·비용"]]),
      takeaway: "**반복·분포**를 함께 본다",
      narration: "같은 조건의 반복·분포를 보되 작업별 변화와 심각도, 비용도 함께 본다.",
      mentions: ["반복·분포"],
    },
    {
      label: "거부",
      title: "정상 방어는 정답으로 넣는다",
      subtitle: "우회하지 않음",
      diagram: chain([["한 번 재생", "차이 하나"], ["변동", "모델·외부"], ["반복·분포", "심각도·비용"], ["권한 거부", "정답 사례"]]),
      takeaway: "**권한 거부**가 정답인 작업도 있다",
      narration: "허용되지 않은 실행은 권한 거부가 정답인 사례로 넣는다. 우회하면 목표를 바꾼 것이다.",
      mentions: ["권한 거부"],
    },
  ],
};
