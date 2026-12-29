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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells1 = [["실행 내역", "작업 한 건"], ["실행 기록", "원래 표"], ["평가표", "범위를 확장"], ["작업 공간", "변환에 사용"], ["결과물", "증거 한 건"], ["전송량", "몇백 바이트"], ["질문", "표 크기는 얼마"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "use54-s1",
  tag: "자료",
  question: "전송량만 보면 될까?",
  scenes: [
    {
      label: "작업 공간",
      title: "작업 공간 · 변환에 사용",
      subtitle: "증거와 작업 공간을 나눈다",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**작업 공간** · 변환에 사용",
      narration: "실행 기록을 넓힌 평가표를 만들면 변환에 쓸 작업 공간도 필요하다.",
      mentions: ["실행 기록", "평가표", "작업 공간"],
    },
    {
      label: "전송량",
      title: "전송량 · 몇백 바이트",
      subtitle: "증거와 작업 공간을 나눈다",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "**전송량** · 몇백 바이트",
      narration: "결과물 한 건을 몇백 바이트로 가정하면 전송량도 그만큼이다.",
      mentions: ["결과물", "전송량", "몇백 바이트"],
    },
    {
      label: "질문",
      title: "질문 · 표 크기는 얼마",
      subtitle: "증거와 작업 공간을 나눈다",
      diagram: trace(cells1),
      takeaway: "**질문** · 표 크기는 얼마",
      narration: "작업 공간의 크기는 아직 알 수 없다. 다음 질문은 표의 크기다.",
      mentions: ["작업 공간", "질문"],
    },
  ],
};

const cells2 = [["실행 내역", "주체 구분"], ["증명자", "표와 평가값"], ["입력 버퍼", "변환 전"], ["출력 버퍼", "변환 후"], ["증거 전달", "공개값 포함"], ["검증자", "규칙 적용"], ["비용", "사용한 가스"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "use54-s2",
  tag: "구분",
  question: "무엇을 각각 계산할까?",
  scenes: [
    {
      label: "출력 버퍼",
      title: "출력 버퍼 · 변환 후",
      subtitle: "같은 일을 두 쪽에서 본다",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**출력 버퍼** · 변환 후",
      narration: "증명자는 입력 버퍼와 출력 버퍼를 모두 보관할 수 있다.",
      mentions: ["증명자", "입력 버퍼", "출력 버퍼"],
    },
    {
      label: "검증자",
      title: "검증자 · 규칙 적용",
      subtitle: "같은 일을 두 쪽에서 본다",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**검증자** · 규칙 적용",
      narration: "증거 전달이 끝나면 검증자는 공개값과 증거를 규칙에 맞춰 본다.",
      mentions: ["증거 전달", "검증자"],
    },
    {
      label: "비용",
      title: "비용 · 사용한 가스",
      subtitle: "같은 일을 두 쪽에서 본다",
      diagram: trace(cells2),
      takeaway: "**비용** · 사용한 가스",
      narration: "검증자가 이더리움에서 쓴 비용은 가스로 잰다.",
      mentions: ["검증자", "비용"],
    },
  ],
};

const cells3 = [["실행 내역", "크기 가정"], ["행 수", "1,048,576"], ["열 수", "64개"], ["값 하나", "4바이트"], ["원본", "256MiB"], ["8배 확장", "2GiB"], ["입출력 합계", "4GiB"], ["원본 포함", "4.25GiB"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "use54-s3",
  tag: "원본",
  question: "원본은 얼마나 클까?",
  scenes: [
    {
      label: "값 하나",
      title: "값 하나 · 4바이트",
      subtitle: "표 크기부터 계산한다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**값 하나** · 4바이트",
      narration: "행 수와 열 수를 곱하면 값의 개수가 나온다. 값 하나는 4바이트다.",
      mentions: ["행 수", "열 수", "값 하나", "4바이트"],
    },
    {
      label: "8배 확장",
      title: "8배 확장 · 2GiB",
      subtitle: "표 크기부터 계산한다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**8배 확장** · 2GiB",
      narration: "원본 256MiB를 8배 확장하면 2GiB다.",
      mentions: ["원본", "256MiB", "8배 확장", "2GiB"],
    },
    {
      label: "원본 포함",
      title: "원본 포함 · 4.25GiB",
      subtitle: "표 크기부터 계산한다",
      diagram: trace(cells3),
      takeaway: "**원본 포함** · 4.25GiB",
      narration: "입출력 합계는 4GiB다. 원본 포함 4.25GiB가 된다.",
      mentions: ["원본", "입출력 합계", "4GiB", "원본 포함"],
    },
  ],
};

const cells4 = [["실행 내역", "순서 확인"], ["시작", "원본 256MiB"], ["평가", "2GiB 추가"], ["변환", "출력 2GiB"], ["동시 보관", "4.25GiB"], ["입력 해제", "2GiB 감소"], ["남는 양", "2.25GiB"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "use54-s4",
  tag: "시점",
  question: "가장 큰 순간은 언제일까?",
  scenes: [
    {
      label: "변환",
      title: "변환 · 출력 2GiB",
      subtitle: "버퍼를 해제하면 줄어든다",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**변환** · 출력 2GiB",
      narration: "시작할 때는 원본뿐이다. 변환 중에는 입력과 출력에 각각 2GiB를 쓴다.",
      mentions: ["시작", "변환"],
    },
    {
      label: "입력 해제",
      title: "입력 해제 · 2GiB 감소",
      subtitle: "버퍼를 해제하면 줄어든다",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**입력 해제** · 2GiB 감소",
      narration: "동시 보관한 양은 4.25GiB다. 입력 해제 후 2GiB가 줄어든다.",
      mentions: ["동시 보관", "4.25GiB", "입력 해제"],
    },
    {
      label: "남는 양",
      title: "남는 양 · 2.25GiB",
      subtitle: "버퍼를 해제하면 줄어든다",
      diagram: trace(cells4),
      takeaway: "**남는 양** · 2.25GiB",
      narration: "남는 양은 2.25GiB다. 앞선 변환 순간에 쓴 공간이 더 크다.",
      mentions: ["변환", "남는 양", "2.25GiB"],
    },
  ],
};

const cells5 = [["실행 내역", "처리 방식"], ["미리 계산", "곱셈 감소"], ["표 저장", "공간 증가"], ["병렬 실행", "작업 중첩"], ["버퍼 중첩", "공간 추가"], ["다시 증명", "시간 추가"], ["비교", "시간과 공간"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "use54-s5",
  tag: "선택",
  question: "시간과 공간은 어떻게 바뀔까?",
  scenes: [
    {
      label: "병렬 실행",
      title: "병렬 실행 · 작업 중첩",
      subtitle: "같은 작업을 비교한다",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**병렬 실행** · 작업 중첩",
      narration: "미리 계산하면 곱셈을 덜 하지만 표 저장에 공간이 든다. 병렬 실행도 살펴보자.",
      mentions: ["미리 계산", "표 저장", "병렬 실행"],
    },
    {
      label: "다시 증명",
      title: "다시 증명 · 시간 추가",
      subtitle: "같은 작업을 비교한다",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**다시 증명** · 시간 추가",
      narration: "버퍼 중첩으로 공간이 늘고 다시 증명하면 시간도 더 든다.",
      mentions: ["버퍼 중첩", "다시 증명"],
    },
    {
      label: "비교",
      title: "비교 · 시간과 공간",
      subtitle: "같은 작업을 비교한다",
      diagram: trace(cells5),
      takeaway: "**비교** · 시간과 공간",
      narration: "어떤 처리 방식이 적합한지 알려면 시간과 공간을 따로 비교해야 한다.",
      mentions: ["처리 방식", "비교", "시간과 공간"],
    },
  ],
};

const cells6 = [["실행 내역", "단위 점검"], ["HBM", "GPU 메모리"], ["용량", "바이트"], ["대역폭", "바이트 매초"], ["표시 단위", "GB 또는 GiB"], ["검증 연산", "이더리움"], ["가스", "규칙상 비용"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "use54-s6",
  tag: "단위",
  question: "무슨 단위로 잴까?",
  scenes: [
    {
      label: "대역폭",
      title: "대역폭 · 바이트 매초",
      subtitle: "용량부터 맞춘다",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**대역폭** · 바이트 매초",
      narration: "HBM 용량은 바이트다. 대역폭을 볼 때는 몇 초에 옮겼는지도 따진다.",
      mentions: ["HBM", "용량", "바이트", "대역폭"],
    },
    {
      label: "검증 연산",
      title: "검증 연산 · 이더리움",
      subtitle: "용량부터 맞춘다",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**검증 연산** · 이더리움",
      narration: "GB와 GiB는 표시 단위가 다르다. 검증 연산에는 이더리움의 요율을 쓴다.",
      mentions: ["표시 단위", "검증 연산", "이더리움"],
    },
    {
      label: "가스",
      title: "가스 · 규칙상 비용",
      subtitle: "용량부터 맞춘다",
      diagram: trace(cells6),
      takeaway: "**가스** · 규칙상 비용",
      narration: "가스는 실행 규칙으로 정한 비용이다. 대역폭과 직접 비교할 수 없다.",
      mentions: ["대역폭", "가스"],
    },
  ],
};

const cells10 = [["실행 내역", "조건 기록"], ["프로그램", "입력과 버전"], ["장치", "같은 하드웨어"], ["생성 시간", "걸린 초"], ["장치별 공간", "최대 바이트"], ["증거 크기", "보낸 바이트"], ["검증 가스", "규칙별 요율"], ["측정값", "각각 기록"]] as const;

export const SECTION_10: ShortExplainerSpec = {
  id: "use54-s10",
  tag: "기록",
  question: "어떤 측정값을 남길까?",
  scenes: [
    {
      label: "생성 시간",
      title: "생성 시간 · 걸린 초",
      subtitle: "한 장치씩 확인한다",
      diagram: trace(cells10.slice(0, 4)),
      takeaway: "**생성 시간** · 걸린 초",
      narration: "같은 프로그램과 장치를 쓰고 입력과 버전을 고정한다. 생성 시간을 잰다.",
      mentions: ["프로그램", "입력과 버전", "장치", "생성 시간"],
    },
    {
      label: "증거 크기",
      title: "증거 크기 · 보낸 바이트",
      subtitle: "한 장치씩 확인한다",
      diagram: trace(cells10.slice(0, 6)),
      takeaway: "**증거 크기** · 보낸 바이트",
      narration: "장치별 공간은 가장 많이 쓴 시점을 찾는다. 증거 크기는 보낸 바이트로 잰다.",
      mentions: ["장치", "장치별 공간", "증거 크기", "보낸 바이트"],
    },
    {
      label: "측정값",
      title: "측정값 · 각각 기록",
      subtitle: "한 장치씩 확인한다",
      diagram: trace(cells10),
      takeaway: "**측정값** · 각각 기록",
      narration: "검증 가스까지 네 가지 측정값을 같은 조건에서 따로 기록한다.",
      mentions: ["검증 가스", "측정값"],
    },
  ],
};
