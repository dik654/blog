// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 streams, 장면 8 source-pipeline, 장면 9 host-memory, 장면 10 default-stream, 장면 11 events, 장면 12 event-time, 장면 13 block-sync, 장면 14 warp-sync, 장면 15 memory-fence, 장면 16 named-async-barrier, 장면 17 sync-overhead-divergence, 장면 18 multi-gpu, 장면 19 peer-copy, 장면 20 limits, 장면 21 evidence, 장면 22 review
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

const zoom = { path: ["2권 GPU 실행", "명령과 메모리", "작업 겹치기"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp17-main", tag: "작업 겹치기", question: "18 ms를 14 ms로 줄이려면?",
  scenes: [
    {
      label: "시작", title: "A 계산에 5 ms가 걸린다", subtitle: "A가 끝나기 전에 B를 보내도 될까?",
      diagram: { ...draw([["실행 중", "입력 A"], ["A 전송", "2 ms"], ["A 계산", "5 ms"], ["B 전송", "빈 통로"]]), zoom },
      takeaway: "독립적인 B 전송을 시작한다",
      narration: "A 전송이 2 ms 걸린다고 하자. 입력과 저장 공간이 따로 있다면 빈 통로로 B 전송을 시작할 수 있다.",
      mentions: ["A 전송", "2 ms", "B 전송", "빈 통로"],
    },
    {
      label: "입출력", title: "더하기의 결과가 8이다", subtitle: "7을 보내면 언제 8을 읽을까?",
      diagram: { ...draw([["실행 중", "숫자 7"], ["보내기", "장치로 이동"], ["더하기", "7 + 1 = 8"], ["가져오기", "도착 확인"]]), zoom },
      takeaway: "가져오기를 마친 뒤 8을 읽는다",
      narration: "보내기를 맡겨도 7은 아직 이동 중일 수 있다. 가져오기가 끝나고 8이 도착했는지 확인한다.",
      mentions: ["보내기", "가져오기"],
    },
    {
      label: "순차", title: "9 ms에 보내면 B 도착은 11 ms다", subtitle: "A가 돌아온 뒤 B를 보내면?",
      diagram: { ...draw([["실행 중", "두 묶음"], ["A 완료", "9 ms"], ["B 도착", "11 ms"], ["B 완료", "18 ms"]]), zoom },
      takeaway: "B 완료까지 18 ms가 걸린다",
      narration: "A 완료까지 보내고 계산하고 가져오는 세 단계를 거친다. 11 ms부터 5 ms 계산하고 2 ms 옮기면 B 완료 시각은 18 ms다.",
      mentions: ["A 완료", "11 ms", "B 완료", "18 ms"],
    },
    {
      label: "동시", title: "7 ms까지 자리 대기가 남는다", subtitle: "B가 일찍 와도 왜 기다릴까?",
      diagram: { ...draw([["실행 중", "A가 계산 중"], ["두 번째 입력", "4 ms"], ["자리 대기", "3 ms"], ["둘째 결과", "14 ms"]]), zoom },
      takeaway: "둘째 결과는 14 ms에 온다",
      narration: "두 번째 입력 B를 2 ms에 보내면 4 ms에 온다. 7 ms부터 B를 계산하고 결과를 옮기면 둘째 결과가 14 ms에 온다.",
      mentions: ["두 번째 입력", "4 ms", "둘째 결과", "14 ms"],
    },
    {
      label: "재사용", title: "마지막 읽기는 9 ms에 끝난다", subtitle: "A 자리에 C를 언제 넣어도 될까?",
      diagram: { ...draw([["실행 중", "A의 버퍼"], ["계산 끝", "7 ms"], ["마지막 읽기", "9 ms"], ["C의 차례", "9 ms 이후"]]), zoom },
      takeaway: "C의 차례까지 버퍼를 보존한다",
      narration: "계산 끝은 7 ms지만 아직 결과 8을 옮기고 있다. 8이 돌아와야 C의 차례가 되어 0번 자리를 다시 쓸 수 있다.",
      mentions: ["계산 끝", "7 ms", "C의 차례"],
    },
    {
      label: "순서", title: "결과 복사 뒤에 이벤트를 기록한다", subtitle: "다른 줄에서 작업을 기다리려면?",
      diagram: { ...draw([["실행 중", "작업 A"], ["스트림", "순서 유지"], ["이벤트", "완료 표식"], ["결과 확인", "호스트의 8"]]), zoom },
      takeaway: "결과 확인 뒤 버퍼를 읽는다",
      narration: "같은 스트림에 입력 복사, 계산, 출력 복사를 순서대로 넣는다. 호스트에서 완료 표식을 보고 결과 확인을 마치면 8을 읽을 수 있다.",
      mentions: ["스트림", "완료 표식", "결과 확인"],
    },
    {
      label: "간격", title: "둘째부터 5 ms마다 나온다", subtitle: "두 묶음과 네 묶음의 시간 차이는?",
      diagram: { ...draw([["실행 중", "결과 간격"], ["첫째", "9 ms"], ["둘째·셋째", "14·19 ms"], ["넷째", "24 ms"]]), zoom },
      takeaway: "넷째 결과는 24 ms에 온다",
      narration: "첫째 결과는 9 ms에 돌아온다. 이후 5 ms마다 한 묶음씩 끝나 둘째는 14 ms, 셋째는 19 ms, 넷째는 24 ms에 도착한다.",
      mentions: ["첫째", "9 ms", "넷째", "24 ms"],
    },
    {
      label: "슬롯", title: "1번의 이전 회차를 기다린다", subtitle: "반복문은 어느 쪽을 기다릴까?",
      diagram: { ...draw([["실행 중", "슬롯 0 사용"], ["다음 번호", "1번"], ["이전 회차", "1번 대기"], ["새 입력", "1번에 전송"]]), zoom },
      takeaway: "1번에 새 입력을 보낸다",
      narration: "두 자리라면 0번 다음 번호는 1번이다. 0번에서 계산하고 1번에는 새 입력을 보낸 뒤 0번의 결과를 가져온다.",
      mentions: ["다음 번호", "1번", "새 입력"],
    },
    {
      label: "소유", title: "입력 표식 완료 뒤 다시 쓴다", subtitle: "복사 호출이 돌아오면 곧바로 쓸까?",
      diagram: { ...draw([["실행 중", "입력 7"], ["호출 반환", "복사 진행 중"], ["입력 표식", "입력 재사용"], ["출력 표식", "출력 읽기"]]), zoom },
      takeaway: "출력 표식까지 끝나면 8을 읽는다",
      narration: "호출 반환 뒤에도 입력이 이동 중이면 7을 덮을 수 없다. 출력 표식은 결과 복사가 끝난 시점에 맞춘다.",
      mentions: ["호출 반환", "출력 표식"],
    },
    {
      label: "기본값", title: "기본 줄이 앞 작업을 기다린다", subtitle: "기본 줄이 A와 B를 잇기도 할까?",
      diagram: { ...draw([["실행 중", "기존 방식"], ["일반 A", "앞 작업"], ["기본 줄", "중간 작업"], ["일반 B", "뒤 작업"]]), zoom },
      takeaway: "일반 B가 앞선 일을 기다린다",
      narration: "같은 컨텍스트에서 일반 A에 일을 넣는다. 일반 B까지 이어진 암묵적 순서는 비차단 설정을 쓰면 달라진다.",
      mentions: ["일반 A", "일반 B"],
    },
    {
      label: "기록", title: "B의 대기는 1회차에 연결된다", subtitle: "다시 기록하면 대기도 바뀔까?",
      diagram: { ...draw([["실행 중", "같은 핸들"], ["기록 1", "첫 회차"], ["B의 대기", "1회차 참조"], ["기록 2", "다음 회차"]]), zoom },
      takeaway: "기록 2는 기존 대기를 바꾸지 않는다",
      narration: "A가 기록 1을 남긴 뒤 B가 대기를 제출한다. 이후 기록 2를 남겨도 B는 여전히 1회차를 기다린다.",
      mentions: ["기록 1", "기록 2"],
    },
    {
      label: "시간", title: "두 작업의 끝에서 합류한다", subtitle: "전체 종료를 어디에서 기록할까?",
      diagram: { ...draw([["실행 중", "시작 표식"], ["작업 둘", "각각 대기"], ["합류", "둘 다 완료"], ["종료 표식", "전체 시간"]]), zoom },
      takeaway: "합류 뒤에 종료 표식을 찍는다",
      narration: "작업 둘이 시작 표식 뒤에서 각각 진행한다. 종료 표식을 확인한 뒤 같은 장치에서 기록한 두 시각의 차이를 구한다.",
      mentions: ["시작 표식", "작업 둘", "합류", "종료 표식"],
    },
    {
      label: "블록", title: "배리어에서 도착을 기다린다", subtitle: "한 블록에서 7을 넘기려면?",
      diagram: { ...draw([["실행 중", "공유 칸"], ["스레드 0", "7 쓰기"], ["배리어", "같은 블록"], ["스레드 1", "7 읽기"]]), zoom },
      takeaway: "스레드 1이 7을 읽어 8을 만든다",
      narration: "스레드 0이 공유 칸에 7을 쓴다. 참여자가 모두 도착하면 스레드 1이 7을 읽고 1을 더한다.",
      mentions: ["공유 칸", "스레드 0", "스레드 1"],
    },
    {
      label: "워프", title: "두 레인의 마스크는 0x3이다", subtitle: "같은 워프에서 메모리로 넘기려면?",
      diagram: { ...draw([["실행 중", "레인 둘"], ["0번 레인", "공유 칸에 7"], ["마스크", "0x3"], ["1번 레인", "7 읽기"]]), zoom },
      takeaway: "동기화한 뒤 1번 레인이 읽는다",
      narration: "0번 레인이 공유 칸에 7을 쓴다. 둘 다 0x3으로 동기화하면 1번 레인이 그 7을 읽는다.",
      mentions: ["0번 레인", "공유 칸에 7", "0x3", "1번 레인"],
    },
    {
      label: "펜스", title: "7을 쓴 뒤 원자적 표식으로 알린다", subtitle: "펜스만으로 7을 건넬 수 있을까?",
      diagram: { ...draw([["실행 중", "데이터 7"], ["순서 지정", "펜스"], ["원자적 표식", "1 저장"], ["읽을 조건", "1 확인"]]), zoom },
      takeaway: "읽을 조건은 1을 확인하는 것이다",
      narration: "펜스로는 읽는 쪽의 도착을 알 수 없다. 한 번 전달할 때 release로 쓴 1을 acquire로 확인해야 7을 읽을 조건이 갖춰진다.",
      mentions: ["펜스", "읽을 조건"],
    },
    {
      label: "도착", title: "남은 수는 한 명이다", subtitle: "도착과 대기를 나누면?",
      diagram: { ...draw([["실행 중", "C++ 예제"], ["예상 수", "2명"], ["남은 수", "한 명"], ["회차 종료", "0명"]]), zoom },
      takeaway: "남은 수가 0이면 회차 종료다",
      narration: "예상 수가 2명이면 먼저 온 한쪽이 값을 쓰고 도착을 알린다. 두 번째도 도착해 회차 종료 시점이 되면 대기를 마친 뒤 상대의 값을 읽는다.",
      mentions: ["예상 수", "2명", "남은 수", "회차 종료"],
    },
    {
      label: "불균형", title: "늦은 도착은 8 μs다", subtitle: "3 μs와 8 μs에 도착하면?",
      diagram: { ...draw([["실행 중", "두 참여자"], ["이른 도착", "3 μs"], ["늦은 도착", "8 μs"], ["대기 시간", "최소 5 μs"]]), zoom },
      takeaway: "대기 시간은 적어도 5 μs다",
      narration: "이른 도착 쪽이 3 μs부터 기다린다. 대기 시간에는 두 작업량이 달라 생긴 차이가 들어 있다.",
      mentions: ["이른 도착", "3 μs", "대기 시간"],
    },
    {
      label: "장치", title: "GPU 1에서 이 기록을 기다린다", subtitle: "다른 GPU의 표식을 기다릴 수 있나?",
      diagram: { ...draw([["실행 중", "GPU 0"], ["값 생성", "결과 8"], ["GPU 1", "기록 대기"], ["복사 완료", "8 사용"]]), zoom },
      takeaway: "복사 완료 뒤 결과 8을 쓴다",
      narration: "GPU 0이 값 생성을 마치고 완료 표식을 남긴다. 원본을 유지하고 복사 완료를 확인한 뒤 8을 사용한다.",
      mentions: ["GPU 0", "값 생성", "결과 8", "복사 완료"],
    },
    {
      label: "방향", title: "허용 방향은 1에서 0이다", subtitle: "1이 0을 읽으면 데이터는 어디로 갈까?",
      diagram: { ...draw([["실행 중", "GPU 두 개"], ["지원 조회", "1에서 0"], ["허용 방향", "1 → 0"], ["값 이동", "0 → 1"]]), zoom },
      takeaway: "값 이동은 0에서 1로 향한다",
      narration: "1에서 0으로 직접 접근할 수 있는지 지원 조회를 한다. 직접 읽을 때 값 이동은 허용한 쪽과 반대 방향이다.",
      mentions: ["지원 조회", "1에서 0", "값 이동"],
    },
    {
      label: "진단", title: "제출 순서에 불필요한 대기가 있는지 본다", subtitle: "시간표가 겹치지 않을 때 어디를 볼까?",
      diagram: { ...draw([["실행 중", "겹침 없음"], ["정답 검산", "결과 8"], ["제출 순서", "추가 대기"], ["자원 확인", "복사 통로"]]), zoom },
      takeaway: "자원 확인에는 경합도 들어간다",
      narration: "정답 검산으로 8을 확인하고 다 읽은 뒤 버퍼를 다시 썼는지 살핀다. 자원 확인 단계에서 복사 통로와 계산이 같은 대역폭을 다투는지 살핀다.",
      mentions: ["정답 검산", "자원 확인", "복사 통로"],
    },
    {
      label: "근거", title: "설명 입력 7을 넣으면 8이다", subtitle: "문서에서 14 ms를 보장할까?",
      diagram: { ...draw([["실행 중", "공식 예제"], ["원문 입력", "기본값 0"], ["설명 입력", "가정한 7"], ["시간 모형", "가정 14 ms"]]), zoom },
      takeaway: "14 ms는 시간 모형에서 나온다",
      narration: "원문 입력 0을 넣은 자체 검사는 1을 기대한다. 시간 모형의 값이 실제 장치에서도 나오는지는 따로 측정해야 한다.",
      mentions: ["원문 입력", "시간 모형"],
    },
    {
      label: "복습", title: "순차 종료까지 18 ms가 걸린다", subtitle: "전체 대기를 어디에 두면 될까?",
      diagram: { ...draw([["실행 중", "두 묶음"], ["중간 대기", "A가 끝날 때"], ["순차 종료", "18 ms"], ["마지막 대기", "14 ms 가능"]]), zoom },
      takeaway: "마지막 대기만 두면 14 ms도 가능하다",
      narration: "중간 대기를 넣어 9 ms까지 B를 맡기지 못하면 어떻게 될까? 두 묶음이 독립이고 자원이 허용하면 마지막 대기만 두고 14 ms에 마칠 수 있다.",
      mentions: ["두 묶음", "중간 대기", "마지막 대기"],
    },
  ],
};
