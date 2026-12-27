import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 부 층(1권 6부 필요할 때 읽는 주제) 흐름. 권 층 6부 칸(C1·R3)의 확대다: zoom.origin이 그 상자 가운데(222, 247)다.
 * 순서가 없는 부라 장을 계열 여섯 칸으로 묶고 화살표를 긋지 않는다. 칸 자리는 장 흐름 spec의 zoom.origin과 맞춘다.
 * 장면은 도입 1 + 장 12이고, 같은 계열의 장은 같은 칸을 켠다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제"], origin: { x: 222, y: 247 } } as const;

const SLOTS = [
  { id: "req", label: "궁금한 것", role: "골라 읽기", x: C[0], y: R[0] },
  { id: "seq", label: "순차·표현", role: "20·21장", x: C[1], y: R[0] },
  { id: "sig", label: "신호 수학", role: "22장", x: C[1], y: R[1] },
  { id: "gen", label: "생성", role: "23~26장", x: C[0], y: R[1] },
  { id: "see", label: "시각·공간", role: "27·28장", x: C[0], y: R[2] },
  { id: "act", label: "월드·행동", role: "29·30장", x: C[1], y: R[2] },
  { id: "ts", label: "시계열", role: "31장", x: C[1], y: R[3] },
] as const;

function diagram(active: number) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({ ...slot, tone: i === active ? "accent" : "muted" }));
  return { nodes, zoom: ZOOM, highlight: [SLOTS[active].id] };
}

const scene = (index: number, subtitle: string, title: string, takeaway: string, narration: string): ShortScene => ({
  label: index === 0 ? "고르기" : subtitle.split(" ")[0],
  title,
  subtitle,
  diagram: diagram(index),
  takeaway,
  narration,
  mentions: [SLOTS[index].label],
});

export const THEORY_BRANCHES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-th-branches",
  tag: "6부 골라 읽기",
  question: "무엇이 더 궁금할까?",
  scenes: [
    scene(0, "순서 없는 열두 장", "앞 다섯 부를 읽은 뒤 필요한 주제를 골라 간다", "**궁금한 것**에서 출발해 한 계열을 고른다", "6부에는 읽는 순서가 없다. 궁금한 것이 생기면 여섯 계열 가운데 하나를 골라 열두 장 중 필요한 곳으로 간다."),
    scene(1, "20장 순환 신경망", "앞 상태를 다음 시점으로 넘기는 구조", "**순차·표현**은 순환망에서 출발한다", "20장은 앞 상태를 다음 시점으로 넘기는 구조와 번역기, 어텐션이 나온 배경을 다룬다."),
    scene(1, "21장 오토인코더", "줄였다가 복원하며 표현을 배운다", "**순차·표현**의 둘째 장은 표현을 읽는다", "21장은 입력을 줄였다가 복원하며 표현을 배우고, 모델 내부를 특징 사전으로 읽는다."),
    scene(2, "22장 신호와 연속 시간", "회전하는 수와 변화율을 계산한다", "**신호 수학**은 뒤 주제의 계산 도구다", "22장은 복소수 회전, 푸리에 변환, 미분방정식 수치 풀이를 다룬다."),
    scene(3, "23장 생성의 출발점", "분포를 배운다는 말부터 잡는다", "**생성** 계열은 세 가지 길에서 시작한다", "23장은 데이터 분포를 배운다는 말의 뜻과 대표적인 세 가지 길을 다룬다."),
    scene(3, "24장 GAN", "만드는 쪽과 가려내는 쪽이 겨룬다", "**생성** 계열의 GAN은 겨루며 배운다", "24장은 두 쪽이 겨루며 배우는 구조와 학습이 흔들리는 이유를 다룬다."),
    scene(3, "25장 디퓨전", "잡음을 조금씩 걷어 낸다", "**생성** 계열의 디퓨전은 잡음을 걷어 낸다", "25장은 잡음을 조금씩 걷어 내는 생성과 오늘날 이미지 모델의 부품 구성을 다룬다."),
    scene(3, "26장 고쳐 쓰기", "작은 덧붙임 가중치로 맞춘다", "**생성** 계열의 끝은 모델 고쳐 쓰기다", "26장은 작은 덧붙임 가중치로 이미지·영상 모델을 맞추는 법과 편집 실험의 기록을 다룬다."),
    scene(4, "27장 비전", "합성곱에서 시각 언어 모델까지", "**시각·공간**은 이미지 격자를 읽는다", "27장은 이미지 격자를 읽는 합성곱, 잔차 연결, 이미지를 토큰으로 바꾸는 길을 다룬다."),
    scene(4, "28장 3D 장면", "사진 여러 장에서 장면을 되찾는다", "**시각·공간**은 사진에서 장면으로 간다", "28장은 사진 여러 장에서 카메라 자리와 깊이를 되찾고 돌아다닐 수 있는 장면으로 저장한다."),
    scene(5, "29장 월드 모델", "다음에 일어날 일을 내다본다", "**월드·행동**은 결과를 미리 굴려 본다", "29장은 행동의 결과를 미리 굴려 보는 모델의 갈래와 각자의 쓰임·한계를 다룬다."),
    scene(5, "30장 로봇과 행동", "이해한 것을 몸의 움직임으로", "**월드·행동**은 물리 행동으로 잇는다", "30장은 보고 이해한 것을 물리 행동으로 옮길 때 생기는 간극을 다룬다."),
    scene(6, "31장 시계열", "같은 검증 틀에서 예측을 견준다", "**시계열**은 해석 가능한 기준선부터 본다", "31장은 해석 가능한 기준선과 순환 신경망 예측을 같은 검증 틀에서 본다."),
  ],
};
