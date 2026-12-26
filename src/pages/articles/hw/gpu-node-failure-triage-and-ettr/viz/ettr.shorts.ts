import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). 폭이 넓어 이름·역할 글이 15px·14px로 들어간다. */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/**
 * 본문 대응: ettr-and-history. 고장 한 번의 손실 L과 ETTR = MTTF ÷ (MTTF + L).
 * 주기 60분, 재시작 15분은 설명용 가정. 평균 고장 간격 7.9시간(관측)과 1.8시간(모형 외삽)은 Meta 분석의 보고값.
 */
export const ETTR_TIMELINE_SHORT: ShortExplainerSpec = {
  id: "gpu-ettr-timeline",
  tag: "ETTR · 계산",
  question: "고장은 ETTR을 얼마나 깎나?",
  scenes: [
    {
      label: "날린 계산",
      title: "고장은 주기 안 어디서든 올 수 있다",
      subtitle: "체크포인트 주기 60분(가정)",
      diagram: {
        nodes: [row("cp", "마지막 저장", "여기서 다시 시작", 0, "store"), row("fail", "고장 시각", "주기 안 아무 곳", 1, "warn"), row("lost", "날린 계산", "평균 30분 = 주기의 절반", 2, "accent")],
        edges: [{ from: "cp", to: "fail" }, { from: "fail", to: "lost" }],
        pulses: [{ from: "cp", to: "fail", kind: "payload" }],
        highlight: ["lost"],
      },
      takeaway: "평균 **30분**, 주기의 절반을 날린다",
      narration: "고장이 주기 안에서 고르게 온다면 마지막 저장 이후 평균 30분어치 계산이 날린 계산이 되어 사라진다. 주기 60분의 절반이다.",
      mentions: ["마지막 저장", "날린 계산"],
    },
    {
      label: "재시작",
      title: "다시 올리는 데 15분이 더 든다",
      subtitle: "노드 배정, 환경, 저장본 읽기",
      diagram: {
        nodes: [row("lost", "날린 계산", "30분", 0, "muted"), row("up", "재시작", "준비에 15분(가정)", 1, "warn"), row("run", "학습 재개", "그제야 진도가 나감", 2, "base")],
        edges: [{ from: "lost", to: "up" }, { from: "up", to: "run" }],
        highlight: ["up"],
      },
      takeaway: "재시작이 **15분**을 더한다",
      narration: "날린 계산에 이어 새 노드 배정과 환경 구성, 저장본 읽기를 합쳐 재시작에 15분이 걸린다고 가정한다. 이 시간에도 진도는 나가지 않는다.",
      mentions: ["재시작", "날린 계산"],
    },
    {
      label: "손실 L",
      title: "고장 한 번의 손실은 45분이다",
      subtitle: "L = 재시작 + 주기의 절반",
      diagram: {
        nodes: [row("lost", "날린 계산", "30분", 0, "base"), row("up", "재시작", "15분", 1, "base"), row("l", "손실 L", "30 + 15 = 45분", 2, "accent")],
        edges: [{ from: "lost", to: "up", dir: "none" }, { from: "up", to: "l" }],
        highlight: ["l"],
      },
      takeaway: "**손실 L**은 고장마다 45분씩 붙는다",
      narration: "날린 계산 30분에 재시작 15분을 더하면 고장 한 번의 손실 L은 45분, 곧 0.75시간이다.",
      mentions: ["손실 L", "날린 계산", "재시작"],
    },
    {
      label: "1,024장",
      title: "고장 간격이 7.9시간이면 ETTR은 약 0.91이다",
      subtitle: "7.9 ÷ (7.9 + 0.75)",
      diagram: {
        nodes: [row("m", "고장 간격", "7.9시간(1,024 GPU 관측)", 0, "base"), row("l", "손실 L", "0.75시간", 1, "base"), row("e", "ETTR", "7.9 ÷ 8.65 ≈ 0.91", 2, "accent")],
        edges: [{ from: "m", to: "l", dir: "none" }, { from: "l", to: "e" }],
        highlight: ["e"],
      },
      takeaway: "1,024 GPU의 **ETTR**은 약 0.91이다",
      narration: "1,024 GPU 작업의 관측 고장 간격 7.9시간에 손실 L 0.75시간을 넣으면 7.9를 8.65로 나눈 값, 곧 ETTR 약 0.91이 나온다.",
      mentions: ["고장 간격", "손실 L", "ETTR"],
    },
    {
      label: "16,384장",
      title: "16,384장의 외삽 간격이면 ETTR은 약 0.71이다",
      subtitle: "1.8 ÷ (1.8 + 0.75)",
      diagram: {
        nodes: [row("m", "고장 간격", "1.8시간(16,384 GPU 외삽)", 0, "warn"), row("l", "손실 L", "0.75시간 그대로", 1, "base"), row("e", "ETTR", "1.8 ÷ 2.55 ≈ 0.71", 2, "warn")],
        edges: [{ from: "m", to: "l", dir: "none" }, { from: "l", to: "e" }],
        highlight: ["m", "e"],
      },
      takeaway: "외삽값으로 센 **ETTR**은 약 0.71이다",
      narration: "16,384 GPU의 외삽 고장 간격 1.8시간에 같은 손실 L 0.75시간을 넣으면 ETTR이 약 0.71이 된다. 앞 장면의 7.9시간은 관측값이라 두 값의 차이가 모두 GPU 수 때문은 아니다.",
      mentions: ["고장 간격", "손실 L", "ETTR"],
    },
    {
      label: "줄이기",
      title: "손실을 10분으로 줄이면 0.92로 돌아온다",
      subtitle: "주기 10분, 재시작 5분(가정)",
      diagram: {
        nodes: [row("l", "손실 L", "재시작 5 + 날린 계산 5", 0, "accent"), row("m", "고장 간격", "1.8시간 그대로", 1, "base"), row("e", "ETTR", "1.8 ÷ 1.97 ≈ 0.92", 2, "accent")],
        edges: [{ from: "l", to: "m", dir: "none" }, { from: "m", to: "e" }],
        highlight: ["l", "e"],
      },
      takeaway: "**손실 L**을 줄이면 ETTR이 돌아온다",
      narration: "체크포인트 주기를 10분, 재시작 준비를 5분으로 줄이면 손실 L은 재시작 5분과 날린 계산 5분을 합친 10분이 되어, 같은 고장 간격에서도 ETTR이 약 0.92로 오른다.",
      mentions: ["손실 L", "고장 간격", "ETTR", "재시작"],
    },
    {
      label: "횟수",
      title: "문제 노드를 미리 빼면 고장이 덜 온다",
      subtitle: "며칠에서 몇 주의 이력을 본다",
      diagram: {
        nodes: [row("bad", "문제 노드 40대", "이력으로 찾아 뺀다", 0, "warn"), row("m", "고장 간격", "횟수가 줄면 늘어남", 1, "accent"), row("rate", "작업 실패율", "14% → 4% (저자 보고)", 2, "base")],
        edges: [{ from: "bad", to: "m" }],
        highlight: ["bad", "rate"],
      },
      takeaway: "**손실 L**과 달리 이쪽은 **고장 간격**을 늘린다",
      narration: "Meta는 두 클러스터에서 문제 노드 40대를 찾았고 512 GPU 이상의 작업 실패율이 14%에서 4%로 내려갔다고 보고한다. 손실 L을 줄이는 대신 고장 간격을 늘리는 길이다.",
      mentions: ["문제 노드 40대", "작업 실패율", "고장 간격"],
      // 손실 L은 이 장면이 대비해 말하는 앞 장면의 값이라 그림에 다시 그리지 않는다.
      textOnly: ["손실 L"],
    },
  ],
};
