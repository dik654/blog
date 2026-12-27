// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 names, 장면 7 trace, 장면 8 pipeline, 장면 9 ptx-and-sass, 장면 10 sass-trace, 장면 11 ptxas-optimizations, 장면 12 fatbin-and-jit, 장면 13 capabilities, 장면 14 unrolling, 장면 15 classic-optimizations, 장면 16 floating-options, 장면 17 isa-analysis, 장면 18 evidence, 장면 19 limits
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

const zoom = { path: ["2권 GPU 실행", "대기 원인", "실행 명령"], origin: { x: 66, y: 173 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "gp21-main", tag: "실행 명령", question: "7과 5를 더하는 식은 어떤 명령이 될까?",
  scenes: [
    {
      label: "덧셈", title: "더한 값은 12다", subtitle: "7과 5를 어디에서 읽을까?",
      diagram: { ...draw([["보관할 값", "3번 자리"], ["두 입력", "7과 5"], ["더한 값", "12"], ["결과 배열", "3번에 12"]]), zoom },
      takeaway: "결과 배열의 3번에 12를 쓴다",
      narration: "두 입력의 3번 자리에서 각각 7과 5를 읽는다. 결과 배열도 같은 3번 자리를 찾아 12를 기록한다.",
      mentions: ["3번 자리", "두 입력", "7과 5", "12", "결과 배열", "3번에 12"],
    },
    {
      label: "배포", title: "변환 도구가 명령을 만든다", subtitle: "같은 식을 어느 장치에 보낼까?",
      diagram: { ...draw([["보관할 값", "덧셈 식"], ["실행 대상", "GPU 선택"], ["변환 도구", "장치별 명령"], ["배포 파일", "프로그램과 명령"]]), zoom },
      takeaway: "배포 파일에 두 부분이 들어간다",
      narration: "계산식과 함께 실행 대상을 지정한다. 주 프로그램과 장치에서 쓸 명령을 배포 파일에 담는다.",
      mentions: ["실행 대상", "배포 파일"],
    },
    {
      label: "위치", title: "한 칸을 네 바이트로 둔다", subtitle: "3번은 시작 주소에서 얼마나 멀까?",
      diagram: { ...draw([["보관할 값", "배열 8칸"], ["번호 3", "앞에 세 칸"], ["한 칸", "4바이트"], ["주소 차이", "12바이트"]]), zoom },
      takeaway: "주소 차이는 12바이트다",
      narration: "0번부터 세면 번호 3 앞에 세 칸이 있다. 앞의 세 칸에 4바이트씩 곱하면 주소 차이는 12바이트다.",
      mentions: ["번호 3", "앞에 세 칸", "4바이트", "주소 차이", "12바이트"],
    },
    {
      label: "이동", title: "같은 거리만큼 건너뛴다", subtitle: "세 배열의 시작점은 같을까?",
      diagram: { ...draw([["보관할 값", "배열 3개"], ["시작 주소", "각각 다름"], ["같은 거리", "각각 12바이트"], ["C의 3번", "합 12"]]), zoom },
      takeaway: "C의 3번에 합을 쓴다",
      narration: "세 배열의 시작 주소는 서로 다르다. A와 B에서 값을 읽고 더해 C의 3번에 12를 쓴다.",
      mentions: ["시작 주소", "C의 3번"],
    },
    {
      label: "번역", title: "중간 표현도 담아 둘 수 있다", subtitle: "실행할 장치가 바뀌면 어떻게 할까?",
      diagram: { ...draw([["보관할 값", "계산식"], ["미리 번역", "맞는 장치"], ["중간 표현", "다시 번역"], ["변환 시간", "첫 실행 비용"]]), zoom },
      takeaway: "변환 시간이 더 들 수 있다",
      narration: "미리 번역한 명령이 새 장치에 맞는지 본다. 새 장치에서 쓸 명령을 만들면 변환 시간이 더 든다.",
      mentions: ["미리 번역", "변환 시간"],
    },
    {
      label: "용어", title: "PTX는 계산을 가상 명령으로 적는다", subtitle: "PTX와 cubin은 무엇을 담을까?",
      diagram: { ...draw([["보관할 값", "소스 코드"], ["nvcc", "컴파일 지휘"], ["PTX", "가상 명령"], ["cubin", "장치 코드"]]), zoom },
      takeaway: "cubin에 장치 코드를 담는다",
      narration: "nvcc에 소스와 실행할 장치를 지정한다. 기계 명령과 부가 정보를 cubin에 담는다.",
      mentions: ["nvcc", "cubin", "장치 코드"],
    },
    {
      label: "번호", title: "스레드 번호 3을 더한다", subtitle: "0번 블록의 3번은 어디로 갈까?",
      diagram: { ...draw([["보관할 값", "블록 크기 4"], ["앞선 블록", "0개"], ["스레드 번호", "3"], ["C[3]", "12"]]), zoom },
      takeaway: "C[3]에 합을 쓴다",
      narration: "앞선 블록 수 0에 블록 크기 4를 곱하면 건너뛸 원소는 없다. A와 B에서 7과 5를 읽어 C[3]에 12를 쓴다.",
      mentions: ["블록 크기 4", "앞선 블록", "3", "C[3]", "12"],
    },
    {
      label: "함수", title: "원본 계산에는 0도 더한다", subtitle: "원본 함수가 3번에 쓸 수 있을까?",
      diagram: { ...draw([["보관할 값", "원소 8개"], ["위치 검사", "3 < 8"], ["원본 계산", "7 + 5 + 0"], ["저장 결과", "12"]]), zoom },
      takeaway: "저장 결과는 12다",
      narration: "원소가 8개라 3번은 위치 검사를 통과한다. 원본 식 끝의 0을 더해도 이 사례의 저장 결과는 12다.",
      mentions: ["위치 검사", "저장 결과", "12"],
    },
    {
      label: "가상 명령", title: "%rd7에 주소의 차이를 둔다", subtitle: "문서의 add에서 12는 어디에 있을까?",
      diagram: { ...draw([["보관할 값", "별도 함수"], ["%r4", "위치 3"], ["%rd7", "12바이트"], ["%f3", "합 12"]]), zoom },
      takeaway: "%f3에는 합이 남는다",
      narration: "문서의 별도 함수에 같은 숫자를 넣으면 %r4에 위치 3이 생긴다. %rd7의 12는 주소를 옮길 바이트 수다. %f3의 12는 덧셈 결과다.",
      mentions: ["별도 함수", "%r4", "위치 3", "%rd7", "%f3"],
    },
    {
      label: "기계 명령", title: "FADD가 두 수를 더한다", subtitle: "FADD가 읽고 쓰는 자리는 어디일까?",
      diagram: { ...draw([["보관할 값", "위치 3"], ["R2와 R5", "7과 5"], ["FADD", "덧셈"], ["R9", "합 12"]]), zoom },
      takeaway: "R9에 12가 남는다",
      narration: "R2와 R5에 각각 7과 5를 읽어 둔다. FADD가 두 수를 더하면 위치 3이 있던 R9에 합 12가 놓인다.",
      mentions: ["위치 3", "R2와 R5", "7과 5", "FADD", "R9", "합 12"],
    },
    {
      label: "재사용", title: "LDG.E가 그 주소의 값을 읽는다", subtitle: "주소를 담았던 자리를 다시 쓸까?",
      diagram: { ...draw([["보관할 값", "A의 주소"], ["레지스터 쌍", "R2와 R3"], ["LDG.E", "값 읽기"], ["낮은 자리", "R2에 7"]]), zoom },
      takeaway: "낮은 자리에 값 7이 들어간다",
      narration: "레지스터 쌍에 담은 주소를 마지막으로 읽는다. 주소를 다 썼으므로 낮은 자리인 R2에 읽은 값 7을 담는다.",
      mentions: ["레지스터 쌍", "낮은 자리"],
    },
    {
      label: "호환", title: "가상 대상에 맞는 표현을 찾는다", subtitle: "H100은 두 이미지 중 무엇을 쓸까?",
      diagram: { ...draw([["보관할 값", "H100"], ["sm_80", "대상 불일치"], ["가상 대상", "compute_90"], ["JIT", "H100 명령"]]), zoom },
      takeaway: "JIT로 실행할 명령을 만든다",
      narration: "H100은 등급 앞자리가 달라 sm_80 코드를 바로 쓸 수 없다. 지원하는 드라이버가 함께 든 compute_90 표현을 JIT로 바꾼다.",
      mentions: ["H100", "sm_80", "compute_90", "JIT"],
    },
    {
      label: "상한", title: "등급 8.0의 한도를 넘는다", subtitle: "한 블록이 196KB를 쓸 수 있을까?",
      diagram: { ...draw([["보관할 값", "공유 메모리"], ["사용 설정", "48KB 초과"], ["등급 8.0", "최대 163KB"], ["등급 9.0", "최대 227KB"]]), zoom },
      takeaway: "등급 9.0의 용량 안에 든다",
      narration: "48KB를 넘으므로 동적 할당과 사용 설정을 먼저 확인한다. 등급 9.0에서 196KB는 한도 안에 든다. 다른 실행 조건은 따로 본다.",
      mentions: ["사용 설정", "등급 9.0"],
    },
    {
      label: "반복", title: "제어 명령은 3개만 더한다", subtitle: "네 번을 묶으면 명령이 몇 개일까?",
      diagram: { ...draw([["보관할 값", "원소 4개"], ["본문 명령", "4 × 4개"], ["제어 명령", "한 번에 3개"], ["원소당", "4.75개"]]), zoom },
      takeaway: "원소당 4.75개로 줄어든다",
      narration: "본문 명령은 각 원소에 4개씩 모두 16개다. 19개를 넷으로 나누면 원소당 4.75개다. 더 보관할 값도 센다.",
      mentions: ["보관할 값", "본문 명령", "원소당", "4.75개"],
    },
    {
      label: "최적화", title: "네 개의 크기는 바뀌지 않는다", subtitle: "미리 계산해도 되는 값은 무엇일까?",
      diagram: { ...draw([["보관할 값", "자료형 고정"], ["값의 크기", "4바이트"], ["네 개", "4 × 4"], ["상수 접기", "16바이트"]]), zoom },
      takeaway: "상수 접기로 16바이트를 얻는다",
      narration: "이 예에서 실수 값의 크기는 4바이트로 정해져 있다. 상수 접기로 크기를 미리 구할 수 있지만 실행할 때 정할 블록 크기는 남겨 둔다.",
      mentions: ["값의 크기", "4바이트", "상수 접기", "16바이트"],
    },
    {
      label: "반올림", title: "두 번 반올림하면 0이 된다", subtitle: "작은 값이 언제 사라질까?",
      diagram: { ...draw([["보관할 값", "별도 곱셈"], ["곱의 끝", "2⁻⁴⁶"], ["두 번", "최종값 0"], ["한 번", "최종값 2⁻⁴⁶"]]), zoom },
      takeaway: "한 번 반올림하면 끝 항이 남는다",
      narration: "문서에서 A를 제곱하면 곱의 끝에 2⁻⁴⁶이 붙는다. 정확한 곱에 B를 더한 뒤 한 번만 반올림하면 2⁻⁴⁶이 남는다.",
      mentions: ["곱의 끝", "2⁻⁴⁶", "한 번"],
    },
    {
      label: "측정", title: "최종 명령과 자원을 비교한다", subtitle: "시간이 2% 줄었다면 왜 그럴까?",
      diagram: { ...draw([["보관할 값", "두 빌드"], ["실행 이미지", "장치 일치"], ["최종 명령", "자원 비교"], ["반복 측정", "같은 입력"]]), zoom },
      takeaway: "반복 측정으로 차이를 확인한다",
      narration: "실행 이미지와 실제 GPU가 맞는지 확인한다. 같은 입력과 측정 범위로 반복 측정해 2%가 변동 범위를 벗어나는지 본다.",
      mentions: ["실행 이미지", "반복 측정", "같은 입력"],
    },
    {
      label: "근거", title: "함수 이름을 찾는다", subtitle: "보고서의 24는 어느 함수 값일까?",
      diagram: { ...draw([["보관할 값", "자원 보고"], ["파일 확인", "test.cubin"], ["함수 이름", "calculate"], ["보고값", "REG:24"]]), zoom },
      takeaway: "보고값 24의 범위를 한정한다",
      narration: "파일 확인 결과 이 자원 보고는 별도 test.cubin에서 나왔다. 보고값 24는 이 함수의 레지스터 수다. add의 배정량은 따로 확인한다.",
      mentions: ["자원 보고", "파일 확인", "test.cubin", "보고값"],
    },
    {
      label: "정리", title: "계산 결과를 대조한다", subtitle: "덧셈 결과로 속도도 알 수 있을까?",
      diagram: { ...draw([["보관할 값", "7 더하기 5"], ["입력 범위", "3번 유효"], ["계산 결과", "12"], ["성능 확인", "시간 필요"]]), zoom },
      takeaway: "성능 확인에는 측정이 필요하다",
      narration: "소스에서 원소 8개 중 3번은 입력 범위 안에 있다. 성능 확인에는 같은 결과 외에 자원 사용량과 실행 시간도 필요하다.",
      mentions: ["입력 범위", "성능 확인"],
    },
  ],
};
