// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["3권 프로그램", "2부 실행 사례", "17장 자원 기록"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "use54",
  tag: "자원 사용",
  question: "메모리와 가스를 어떻게 셀까?",
  scenes: [
    {
      label: "자료",
      title: "작은 증거를 만들 때 큰 표가 필요할 수 있다",
      subtitle: "증거와 작업 공간을 나눈다",
      diagram: trace([["실행 내역", "작업 한 건"], ["실행 기록", "원래 표"], ["평가표", "범위를 확장"], ["작업 공간", "변환에 사용"], ["결과물", "증거 한 건"], ["전송량", "몇백 바이트"], ["질문", "표 크기는 얼마"]]),
      takeaway: "**전송량**만으로 작업 공간의 크기를 알 수 없다.",
      narration: "실행 내역에서 결과물과 작업 공간을 구분한다. 전송량은 증거 한 건의 크기다.",
      mentions: ["실행 내역", "작업 공간", "결과물", "증거 한 건"],
    },
    {
      label: "구분",
      title: "누구에게 어떤 자료가 필요할까?",
      subtitle: "같은 일을 두 쪽에서 본다",
      diagram: trace([["실행 내역", "주체 구분"], ["증명자", "표와 평가값"], ["입력 버퍼", "변환 전"], ["출력 버퍼", "변환 후"], ["증거 전달", "공개값 포함"], ["검증자", "규칙 적용"], ["비용", "사용한 가스"]]),
      takeaway: "**증명자**가 쓰는 공간과 **검증자**의 비용을 따로 잰다.",
      narration: "증명자는 입력 버퍼와 출력 버퍼를 쓴다. 검증자는 규칙에 따라 증거를 확인한다.",
      mentions: ["증명자", "입력 버퍼", "출력 버퍼", "검증자"],
    },
    {
      label: "원본",
      title: "값을 4바이트씩 저장하면 256MiB다",
      subtitle: "표 크기부터 계산한다",
      diagram: trace([["실행 내역", "크기 가정"], ["행 수", "1,048,576"], ["열 수", "64개"], ["값 하나", "4바이트"], ["원본", "256MiB"], ["8배 확장", "2GiB"], ["입출력 합계", "4GiB"], ["원본 포함", "4.25GiB"]]),
      takeaway: "입출력을 모두 보관하면 **원본 포함** 4.25GiB다.",
      narration: "행 수에 열 수와 값 하나의 크기를 곱해 원본 크기를 구한다.",
      mentions: ["행 수", "열 수", "값 하나", "원본"],
    },
    {
      label: "시점",
      title: "입력과 출력이 동시에 남는 순간을 찾는다",
      subtitle: "버퍼를 해제하면 줄어든다",
      diagram: trace([["실행 내역", "순서 확인"], ["시작", "원본 256MiB"], ["평가", "2GiB 추가"], ["변환", "출력 2GiB"], ["동시 보관", "4.25GiB"], ["입력 해제", "2GiB 감소"], ["남는 양", "2.25GiB"]]),
      takeaway: "**동시 보관**한 양을 다른 시점의 합과 견준다.",
      narration: "변환할 때는 원본에 두 버퍼를 더한다. 입력 해제 후 남는 양은 2.25GiB다.",
      mentions: ["변환", "입력 해제", "남는 양", "2.25GiB"],
    },
    {
      label: "선택",
      title: "계산을 덜 하려고 표를 미리 만들면 공간이 더 든다",
      subtitle: "같은 작업을 비교한다",
      diagram: trace([["실행 내역", "처리 방식"], ["미리 계산", "곱셈 감소"], ["표 저장", "공간 증가"], ["병렬 실행", "작업 중첩"], ["버퍼 중첩", "공간 추가"], ["다시 증명", "시간 추가"], ["비교", "시간과 공간"]]),
      takeaway: "**미리 계산**해 시간을 아껴도 표 저장에 공간이 든다.",
      narration: "병렬 실행과 버퍼 중첩을 함께 본다. 다시 증명하는 시간도 따로 잰다.",
      mentions: ["병렬 실행", "버퍼 중첩", "다시 증명"],
    },
    {
      label: "단위",
      title: "저장량과 전송 속도, 가스는 단위가 다르다",
      subtitle: "용량부터 맞춘다",
      diagram: trace([["실행 내역", "단위 점검"], ["HBM", "GPU 메모리"], ["용량", "바이트"], ["대역폭", "바이트 매초"], ["표시 단위", "GB 또는 GiB"], ["검증 연산", "이더리움"], ["가스", "규칙상 비용"]]),
      takeaway: "**용량**은 바이트로 재고 **대역폭**은 초당 바이트로 잰다.",
      narration: "HBM 용량과 대역폭을 구분한다. 가스는 이더리움의 검증 연산에 드는 비용이다.",
      mentions: ["HBM", "용량", "대역폭", "검증 연산"],
    },
    {
      label: "해제",
      title: "먼저 해제하면 가장 높은 막대가 달라진다",
      subtitle: "해시 자료를 더한다",
      diagram: trace([["실행 내역", "시점 비교"], ["변환 중", "4.25GiB"], ["해시 추가", "약 512MiB"], ["모두 유지", "약 4.75GiB"], ["먼저 해제", "2GiB 감소"], ["해시 단계", "약 2.75GiB"], ["최대 사용량", "4.25GiB"]]),
      takeaway: "2GiB를 **먼저 해제**해도 최대 사용량은 약 0.5GiB만 준다.",
      narration: "모두 유지하면 약 4.75GiB다. 먼저 해제하면 변환 중에 쓴 4.25GiB가 최대 사용량이다.",
      mentions: ["변환 중", "4.25GiB", "모두 유지", "약 4.75GiB"],
    },
    {
      label: "버킷",
      title: "창이 커지면 메모리를 많이 쓰는 단계도 바뀐다",
      subtitle: "ICICLE 2.8.0 가정",
      diagram: trace([["실행 내역", "두 설정"], ["16비트", "16묶음"], ["첫 최댓값", "416MiB"], ["18비트", "15묶음"], ["버킷", "360MiB"], ["새 최댓값", "456MiB"]]),
      takeaway: "**버킷**의 크기가 늘어 묶음이 적어도 메모리를 더 쓴다.",
      narration: "16비트에서는 첫 최댓값이 416MiB다. 18비트에서는 새 최댓값이 456MiB다.",
      mentions: ["16비트", "첫 최댓값", "416MiB", "18비트"],
    },
    {
      label: "연산",
      title: "공개 입력이 다섯 개 늘면 가스가 더 든다",
      subtitle: "페어링 네 쌍은 같다",
      diagram: trace([["실행 내역", "가스 비용"], ["페어링", "181,000"], ["입력당", "6,150"], ["3개 추가", "18,450"], ["첫 합계", "199,450"], ["8개일 때", "230,200"], ["차이", "30,750"]]),
      takeaway: "원시 연산의 **차이**는 30,750가스다. 전체 거래 비용은 따로 센다.",
      narration: "페어링 비용을 고정한 채 공개 입력을 늘리면 입력당 6,150가스가 더 든다.",
      mentions: ["페어링", "입력당", "6,150"],
    },
    {
      label: "기록",
      title: "같은 조건에서 네 가지 측정값을 남긴다",
      subtitle: "한 장치씩 확인한다",
      diagram: trace([["실행 내역", "조건 기록"], ["프로그램", "입력과 버전"], ["장치", "같은 하드웨어"], ["생성 시간", "걸린 초"], ["장치별 공간", "최대 바이트"], ["증거 크기", "보낸 바이트"], ["검증 가스", "규칙별 요율"], ["측정값", "각각 기록"]]),
      takeaway: "**측정값**을 견줄 때는 같은 프로그램과 장치를 쓴다.",
      narration: "생성 시간과 장치별 공간, 증거 크기와 검증 가스를 따로 남긴다.",
      mentions: ["장치", "생성 시간", "장치별 공간", "증거 크기"],
    },
  ],
};
