import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절(h2)의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문의 가정 값과 저자 평가 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const D = (nodes: ShortNode[], from: string, to: string, highlight: string[]) => ({ nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" as const }], highlight });

export const SPEC_FIXED_K: ShortExplainerSpec = {
  id: "spec-fixed-k",
  tag: "2절 고정 K",
  question: "K를 늘리면 이득일까?",
  scenes: [
    {
      label: "확정 수",
      title: "후보를 늘리면 확정 토큰이 는다",
      subtitle: "수락 확률 α의 합",
      diagram: D([N("k", "후보 K개", "한 회차에 씀", 0, 0, "accent"), N("v", "확정 토큰", "1+α+…+α^K", 1, 1)], "k", "v", ["v"]),
      takeaway: "**확정 토큰**은 α가 작으면 금세 포화한다",
      narration: "후보 K개를 쓴 회차의 확정 토큰은 평균 1+α+…+α^K개다. α가 작으면 K를 늘려도 거의 늘지 않는다.",
      mentions: ["확정 토큰", "후보 K개"],
    },
    {
      label: "시간",
      title: "후보 하나마다 0.1씩 시간이 는다",
      subtitle: "검증은 1.2",
      diagram: D([N("k", "후보 K개", "한 회차에 씀", 0, 0, "accent"), N("v", "확정 토큰", "1+α+…+α^K", 1, 1), N("t", "회차 시간", "0.1×K+1.2", 0, 2, "store")], "k", "t", ["t"]),
      takeaway: "**회차 시간**은 K만큼 곧장 늘어난다",
      narration: "후보 쓰는 시간은 K×0.1, 검증은 1.2라서 회차 시간은 0.1×K+1.2다. 기준 모델 한 토큰 시간을 1로 둔 가정이다.",
      mentions: ["회차 시간"],
    },
    {
      label: "속도 비",
      title: "K=4는 2.559배와 1.211배다",
      subtitle: "코드와 잡담",
      diagram: D([N("k", "후보 K개", "한 회차에 씀", 0, 0, "accent"), N("v", "확정 토큰", "1+α+…+α^K", 1, 1), N("t", "회차 시간", "0.1×K+1.2", 0, 2, "store"), N("s", "속도 비", "확정÷시간", 1, 3, "accent")], "t", "s", ["s"]),
      takeaway: "고정 **속도 비**는 두 요청의 최적에 모두 못 미친다",
      narration: "속도 비는 확정 토큰을 회차 시간으로 나눈 값이다. K=4면 코드 2.559배, 잡담 1.211배이고 최고치는 각각 3.11배와 1.25배다.",
      mentions: ["속도 비", "확정 토큰", "회차 시간"],
    },
  ],
};

export const SPEC_SIGNAL: ShortExplainerSpec = {
  id: "spec-signal",
  tag: "3절 신호",
  question: "어떤 신호를 읽을까?",
  scenes: [
    {
      label: "검증 전",
      title: "초안의 확신은 수락과 약하게만 엮인다",
      subtitle: "온도 0에서 −0.339",
      diagram: D([N("ent", "엔트로피", "상관 −0.339", 0, 0, "muted"), N("p", "확률 분포", "검증 때 계산", 0, 2)], "ent", "p", ["ent"]),
      takeaway: "**엔트로피**는 수락을 잘 맞히지 못한다",
      narration: "초안 모델의 엔트로피와 수락의 상관계수는 온도 0에서 −0.339, 온도 1에서 −0.235였다(저자 평가). 검증 때 확률 분포는 어차피 계산한다.",
      mentions: ["엔트로피", "확률 분포"],
    },
    {
      label: "검증 뒤",
      title: "두 분포의 차이를 한 숫자로 줄인다",
      subtitle: "추가 계산이 거의 없다",
      diagram: D([N("ent", "엔트로피", "상관 −0.339", 0, 0, "muted"), N("p", "확률 분포", "검증 때 계산", 0, 2), N("kl", "KL 발산", "다를수록 큼", 1, 3, "accent")], "p", "kl", ["kl"]),
      takeaway: "**KL 발산**은 분포가 같으면 0이다",
      narration: "검증하며 얻은 확률 분포를 초안 분포와 비교한다. 대상 (0.9, 0.1)과 초안 (0.5, 0.5)의 KL 발산은 약 0.37이다. 가정한 분포다.",
      mentions: ["KL 발산", "확률 분포"],
    },
    {
      label: "분산",
      title: "크기보다 최근의 출렁임을 본다",
      subtitle: "평균 KL도 약한 예측",
      diagram: D([N("p", "확률 분포", "검증 때 계산", 0, 2), N("kl", "KL 발산", "다를수록 큼", 1, 3, "accent"), N("var", "최근 분산", "출렁임", 1, 2, "store")], "kl", "var", ["var"]),
      takeaway: "**최근 분산**이 어려운 구간을 알린다",
      narration: "평균 KL 발산도 토큰 하나의 수락을 잘 맞히지 못해(−0.164) 예측기로 쓰지 않는다. 값이 갑자기 출렁이는지를 최근 분산으로 본다.",
      mentions: ["KL 발산", "최근 분산"],
    },
  ],
};

export const SPEC_PER_REQUEST: ShortExplainerSpec = {
  id: "spec-per-req",
  tag: "4절 요청별",
  question: "출렁이면 K는 줄까?",
  scenes: [
    {
      label: "WVIR",
      title: "짧은 창의 분산을 긴 창으로 나눈다",
      subtitle: "1보다 크면 불안정",
      diagram: D([N("w", "WVIR", "분산 10회÷30회", 0, 0, "accent"), N("sf", "보정 SF", "e^(2μ)−1", 1, 1)], "w", "sf", ["w"]),
      takeaway: "**WVIR**이 크면 최근이 더 출렁인다",
      narration: "WVIR은 최근 10회 가중 분산을 30회 가중 분산으로 나눈 값이다. 직전 KL 발산 평균 μ로는 보정 SF를 만든다.",
      mentions: ["WVIR", "보정 SF"],
    },
    {
      label: "식",
      title: "둘을 곱해 K를 깎는다",
      subtitle: "K_min 2, K_max 8",
      diagram: D([N("w", "WVIR", "분산 10회÷30회", 0, 0, "accent"), N("sf", "보정 SF", "e^(2μ)−1", 1, 1), N("f", "길이 식", "(1−SF×WVIR)", 0, 2, "store")], "sf", "f", ["f"]),
      takeaway: "**길이 식**은 흔들릴수록 K를 선형으로 줄인다",
      narration: "길이 식은 (1−SF×WVIR)×(K_max−K_min)+K_min이다. 보정 SF와 WVIR의 곱이 1을 넘으면 K_min인 2로 떨어진다.",
      mentions: ["길이 식", "보정 SF", "WVIR"],
    },
    {
      label: "결과",
      title: "세 요청의 K가 6.7·4.5·2로 갈린다",
      subtitle: "설명용 가정값",
      diagram: D([N("w", "WVIR", "분산 10회÷30회", 0, 0, "accent"), N("sf", "보정 SF", "e^(2μ)−1", 1, 1), N("f", "길이 식", "(1−SF×WVIR)", 0, 2, "store"), N("o", "요청별 K", "6.7·4.5·2", 1, 3, "accent")], "f", "o", ["o"]),
      takeaway: "**요청별 K**는 약 6.7, 약 4.5, 2다",
      narration: "잔잔(WVIR 1.0, μ 0.1), 중간(1.2, 0.2), 급변(1.5, 0.3) 요청을 길이 식에 넣으면 요청별 K가 6.7, 4.5, 2가 된다.",
      mentions: ["요청별 K", "길이 식"],
    },
  ],
};

export const SPEC_BATCH_CAP: ShortExplainerSpec = {
  id: "spec-batch-cap",
  tag: "5절 배치",
  question: "긴 요청을 왜 자를까?",
  scenes: [
    {
      label: "지각생",
      title: "가장 긴 K에 모두가 맞춘다",
      subtitle: "K=7이면 0.7",
      diagram: D([N("long", "긴 요청", "K=7", 0, 0, "accent"), N("short", "짧은 요청", "K=2 대기", 1, 1, "warn")], "long", "short", ["short"]),
      takeaway: "**짧은 요청**이 **긴 요청**을 기다린다",
      narration: "초안 쓰기가 한 걸음씩 나란히 진행하면 긴 요청의 K=7에 맞춰 짧은 요청이 기다린다. 후보 시간만 0.7이다.",
      mentions: ["긴 요청", "짧은 요청"],
    },
    {
      label: "상한",
      title: "예측한 길이의 평균을 올림해 상한을 정한다",
      subtitle: "예측값 6.7·4.5·2·2 → 평균 3.8",
      diagram: D([N("long", "긴 요청", "K=7", 0, 0, "accent"), N("short", "짧은 요청", "K=2 대기", 1, 1, "warn"), N("cap", "평균 상한", "3.8→4", 0, 2, "store")], "long", "cap", ["cap"]),
      takeaway: "**평균 상한** 4로 회차가 1.9에서 1.6이 된다",
      narration: "예측값 6.7·4.5·2·2의 평균은 3.8이다. 이 예에서는 올림한 4를 평균 상한으로 쓴다. 긴 요청 두 건의 후보 수가 각각 7개와 5개에서 4개로 줄어든다.",
      mentions: ["평균 상한", "긴 요청"],
    },
    {
      label: "거래",
      title: "처리량은 거의 그대로다",
      subtitle: "확정 12.89 → 10.96",
      diagram: D([N("long", "긴 요청", "K=7", 0, 0, "accent"), N("short", "짧은 요청", "K=2 대기", 1, 1, "warn"), N("cap", "평균 상한", "3.8→4", 0, 2, "store"), N("tp", "시간당 확정", "6.78→6.85", 1, 3, "accent")], "cap", "tp", ["tp"]),
      takeaway: "**시간당 확정**은 6.78 대 6.85로 비슷하다",
      narration: "평균 상한은 회차를 16% 줄이는 대신 확정 토큰도 12.89에서 10.96으로 깎는다. 시간당 확정은 6.78 대 6.85다.",
      mentions: ["시간당 확정", "평균 상한"],
    },
  ],
};

export const SPEC_CONTROLS: ShortExplainerSpec = {
  id: "spec-controls",
  tag: "6절 갈래",
  question: "무엇을 보고 줄일까?",
  scenes: [
    {
      label: "배치",
      title: "배치 크기로 사용자 표를 조회한다",
      subtitle: "vLLM의 동적 깊이",
      diagram: D([N("bs", "배치 크기", "부하를 읽음", 0, 0), N("conf", "초안 확신", "검증 전 신호", 1, 1)], "bs", "conf", ["bs"]),
      takeaway: "**배치 크기** 표는 GPU가 찼을 때를 겨눈다",
      narration: "vLLM의 동적 깊이는 배치 크기, 곧 이번에 배정한 요청 수로 표를 조회한다. 수락률을 배워 K를 계산하지는 않는다.",
      mentions: ["배치 크기"],
    },
    {
      label: "확신",
      title: "후보를 쓰다 확신이 낮으면 멈춘다",
      subtitle: "검증 전의 신호",
      diagram: D([N("bs", "배치 크기", "부하를 읽음", 0, 0), N("conf", "초안 확신", "검증 전 신호", 1, 1), N("diff", "분포 차이", "검증 뒤 신호", 0, 2, "accent")], "bs", "conf", ["conf"]),
      takeaway: "**초안 확신**은 낭비를 곧바로 아낀다",
      narration: "초안 확신이 문턱 아래면 후보 쓰기를 멈춘다. 다만 수락과의 상관이 약하고 문턱을 따로 정해야 한다.",
      mentions: ["초안 확신"],
    },
    {
      label: "분포",
      title: "검증 뒤 분포 차이로 요청을 가른다",
      subtitle: "이 글의 방법",
      diagram: D([N("bs", "배치 크기", "부하를 읽음", 0, 0), N("conf", "초안 확신", "검증 전 신호", 1, 1), N("diff", "분포 차이", "검증 뒤 신호", 0, 2, "accent")], "conf", "diff", ["diff"]),
      takeaway: "**분포 차이**는 요청마다 맞는 정도를 겨눈다",
      narration: "분포 차이 방식은 요청마다 후보가 맞는 정도가 다른 문제를 푼다. 배치 크기 표와는 겨누는 문제가 달라 함께 쓸 수 있다.",
      mentions: ["분포 차이", "배치 크기"],
    },
  ],
};

export const SPEC_LIMITS: ShortExplainerSpec = {
  id: "spec-limits",
  tag: "7절 한계",
  question: "어디까지가 이득일까?",
  scenes: [
    {
      label: "기준",
      title: "데이터셋마다 찾은 고정값이 기준이다",
      subtitle: "탐색에 약 2.7시간",
      diagram: D([N("none", "추측 없음", "38.41초", 0, 0, "muted"), N("best", "최적 고정", "13.44초", 1, 1)], "none", "best", ["best"]),
      takeaway: "**최적 고정**은 사전 탐색이 필요하다",
      narration: "저자 평가에서 추측 없음은 38.41초, 최적 고정은 13.44초였다. 최적 고정값은 데이터셋당 약 2.7시간을 들여 찾았다.",
      mentions: ["추측 없음", "최적 고정"],
    },
    {
      label: "결과",
      title: "탐색 없이 13.97초에 닿는다",
      subtitle: "약 3.9% 느림",
      diagram: D([N("none", "추측 없음", "38.41초", 0, 0, "muted"), N("best", "최적 고정", "13.44초", 1, 1), N("me", "이 방법", "13.97초", 0, 2, "accent")], "best", "me", ["me"]),
      takeaway: "**이 방법**은 최적 고정값 근처에 닿는다",
      narration: "이 방법은 13.97초로 최적 고정보다 약 3.9% 느리다. 온도 1에서는 18.02초 대 19.19초로 6.5%까지 벌어졌다.",
      mentions: ["이 방법", "최적 고정"],
    },
    {
      label: "한계",
      title: "신호가 한 걸음 늦게 온다",
      subtitle: "꼬리 지연은 미확인",
      diagram: D([N("best", "최적 고정", "13.44초", 1, 1), N("me", "이 방법", "13.97초", 0, 2, "accent"), N("lag", "늦는 신호", "검증 뒤에 옴", 1, 3, "warn")], "lag", "me", ["lag"]),
      takeaway: "**늦는 신호**는 급변에 한 걸음 뒤진다",
      narration: "늦는 신호 탓에 급변은 한 걸음 늦게 반영된다. 이 방법의 저자들은 CUDA 그래프 없이 실험했고, 꼬리 지연은 이 글이 확인하지 못했다.",
      mentions: ["늦는 신호", "이 방법"],
    },
  ],
};

export const SPEC_SCOPE: ShortExplainerSpec = {
  id: "spec-scope",
  tag: "8절 확인 범위",
  question: "어디까지 확인했나?",
  scenes: [
    {
      label: "읽은 것",
      title: "식과 수치는 논문에서 직접 읽었다",
      subtitle: "2026-12-24 열람",
      diagram: D([N("pap", "논문 HTML", "식과 수치", 0, 0, "store"), N("asm", "손계산", "가정 값", 1, 1)], "pap", "asm", ["pap"]),
      takeaway: "**논문 HTML**의 수치는 저자 평가다",
      narration: "방법의 식과 수치는 논문 HTML 판에서 읽었다. 손계산의 수락 확률 0.9·0.5와 비용 0.1·1.2는 가정 값이다.",
      mentions: ["논문 HTML", "손계산"],
    },
    {
      label: "미확인",
      title: "정수화 규칙과 묶는 방식은 모른다",
      subtitle: "본문 표 수치 하나도 제외",
      diagram: D([N("pap", "논문 HTML", "식과 수치", 0, 0, "store"), N("asm", "손계산", "가정 값", 1, 1), N("unk", "확인 못함", "정수화·묶기", 0, 2, "warn")], "pap", "unk", ["unk"]),
      takeaway: "**확인 못함** 항목은 구현을 열어야 안다",
      narration: "KL 발산의 기준 분포, 길이를 정수로 바꾸는 규칙, 길이가 엇갈린 배치를 묶는 방식은 확인 못함이다.",
      mentions: ["확인 못함"],
    },
    {
      label: "재현",
      title: "코드를 돌리거나 서버에서 재지 않았다",
      subtitle: "손계산은 동작 확인용",
      diagram: D([N("pap", "논문 HTML", "식과 수치", 0, 0, "store"), N("asm", "손계산", "가정 값", 1, 1), N("unk", "확인 못함", "정수화·묶기", 0, 2, "warn"), N("run", "재현", "하지 않음", 1, 3, "muted")], "asm", "run", ["run"]),
      takeaway: "**손계산**은 실험 결과를 대신하지 못한다",
      narration: "논문 코드의 재현은 하지 않았다. 손계산은 식의 동작을 따라가는 용도다.",
      mentions: ["재현", "손계산"],
    },
  ],
};
