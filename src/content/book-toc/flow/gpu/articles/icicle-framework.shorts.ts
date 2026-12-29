// 장면 1 overview, 장면 2 backend-dispatch, 장면 3 memory-stream, 장면 4 primitive-config, 장면 5 release-gate
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.slice(-1).map((edge) => ({ ...edge, kind: "request" as const })),
  };
}

const zoom = { path: ["3권 응용과 회로", "자료 전달", "호출 완료"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp38-main", tag: "호출 완료", question: "장치에 요청을 보낸 뒤 언제 결과를 읽을까?",
  scenes: [
    {
      label: "호출", title: "MSM은 다른 등록표를 쓴다", subtitle: "같은 장치라면 모두 실행될까?",
      diagram: { ...draw([["두 요청", "같은 CUDA"], ["NTT", "BN254"], ["MSM", "다른 연산"], ["지원 확인", "요청마다"]]), zoom },
      takeaway: "지원 확인은 요청마다 따로 한다",
      narration: "첫 요청은 BN254의 NTT다. 현재 장치에서 쓸 함수가 등록돼 있는지 확인한다. 둘째 요청이 MSM이면 다른 등록표를 써야 한다. 지원 확인도 다시 한다.",
      mentions: ["NTT", "BN254", "MSM", "지원 확인", "요청마다"],
    },
    {
      label: "등록표", title: "둘째 행은 비어 있다", subtitle: "빈칸을 만나면 어떻게 될까?",
      diagram: { ...draw([["두 요청", "서로 다른 행"], ["첫 행", "함수 있음"], ["둘째 행", "함수 없음"], ["미지원", "오류로 알림"]]), zoom },
      takeaway: "미지원 오류를 알린다",
      narration: "첫 행의 예는 BN254의 수론적 변환이다. CUDA 열에 실행할 함수가 있다. 둘째 행의 CUDA 칸이 비어 있으면 미지원 오류를 알린다. CPU로 바꾼다면 그 선택을 기록한다.",
      mentions: ["첫 행", "둘째 행", "미지원"],
    },
    {
      label: "완료", title: "출력 복사는 7ms에 시작한다", subtitle: "제출한 지 4ms라면?",
      diagram: { ...draw([["두 요청", "시각 0"], ["전송", "2ms"], ["출력 복사", "1ms"], ["8ms", "재사용 가능"]]), zoom },
      takeaway: "8ms에 완료를 확인한다",
      narration: "전송 2ms가 끝나고 계산 5ms가 이어진다. 4ms 시점은 아직 계산 중이다. 출력 복사에 1ms가 더 든다. 8ms에 완료를 확인한 뒤 버퍼를 다시 쓴다.",
      mentions: ["전송", "2ms", "출력 복사", "1ms", "8ms"],
    },
    {
      label: "설정", title: "두 번째는 역변환이다", subtitle: "입력 바이트가 같아도 달라질까?",
      diagram: { ...draw([["두 요청", "같은 입력"], ["정변환", "방향 기록"], ["역변환", "설정 변경"], ["다른 작업", "결과 대조"]]), zoom },
      takeaway: "다른 작업으로 구분한다",
      narration: "첫 번째 요청은 정변환이다. 입력의 요약값과 함께 방향과 순서, 데이터 위치를 남긴다. 방향이 달라졌으므로 다른 작업으로 구분한다. 기준값과 대조한 뒤 각 결과의 요약값을 남긴다.",
      mentions: ["정변환", "다른 작업"],
    },
    {
      label: "시간", title: "동기화와 검증은 추가 3ms다", subtitle: "1ms와 12ms를 비교해도 될까?",
      diagram: { ...draw([["두 요청", "기존 12ms"], ["커널 1ms", "계산만"], ["추가 3ms", "동기화와 검증"], ["전체 9ms", "약 1.33배"]]), zoom },
      takeaway: "전체 9ms와 12ms를 비교한다",
      narration: "새 구현의 커널 1ms는 계산 시간이다. 준비 2ms와 송수신 3ms가 더 든다. 동기화와 검증까지 넣으면 전체 9ms다. 기존 12ms와 비교하면 약 1.33배다.",
      mentions: ["기존 12ms", "커널 1ms", "동기화와 검증", "전체 9ms", "약 1.33배"],
    },
  ],
};
