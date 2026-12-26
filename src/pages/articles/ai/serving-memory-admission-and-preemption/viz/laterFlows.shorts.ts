import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { N, sc } from "./flowKit.ts";

/** 11·15·16·17·19~23절 머리의 작은 흐름 그림. 숫자는 본문의 가정·원문 값이다. */

export const V0_ADMISSION_FLOW: ShortExplainerSpec = {
  id: "kva-v0-admit", tag: "v0.6.6 판정", question: "NEVER와 LATER의 차이?",
  scenes: [
    sc("전체", "전체 40칸 기준을 먼저 본다", "첫 검사",
      [N("a", "요청 9칸", "C", "accent"), N("b", "전체 40", "40−9 ≥ 3", "store"), N("c", "못 남김", "NEVER", "warn")], ["a>b", "b>c"], ["b"],
      "**전체 40**으로도 못 남기면 NEVER다",
      "요청 9칸을 전체 40에서 빼도 하한을 남기는지 먼저 보고, 못 남김이면 NEVER다. C는 40−9≥3이라 통과한다."),
    sc("지금", "지금 빈 칸에서 빼 본다", "둘째 검사",
      [N("a", "요청 9칸", "C", "accent"), N("b", "빈 14", "14−9 ≥ 3", "store"), N("c", "OK", "지금 받음", "accent")], ["a>b", "b>c"], ["c"],
      "**빈 14**에서는 5가 남아 OK다",
      "요청 9칸을 빈 14에서 빼면 5가 남으므로 OK다."),
    sc("대기", "빈 칸만 줄면 LATER", "기다림",
      [N("a", "요청 9칸", "C", "accent"), N("b", "빈 11", "11−9 = 2", "warn"), N("c", "LATER", "자리 나길 대기", "accent")], ["a>b", "b>c"], ["b", "c"],
      "**LATER**는 자리가 나면 받을 수 있다는 뜻이다",
      "같은 요청 9칸이라도 빈 11이면 2만 남아 LATER다. 전체로도 못 받는 요청을 계속 대기시키는 것과는 다르다."),
  ],
};

export const V1_PREEMPT_FLOW: ShortExplainerSpec = {
  id: "kva-v1-preempt", tag: "선점 코드", question: "멈출 때 무엇이 바뀔까?",
  scenes: [
    sc("해제", "block을 풀고 상태를 바꾼다", "_preempt_request",
      [N("a", "요청 C", "이력 161", "accent"), N("b", "block 해제", "10개", "store"), N("c", "PREEMPTED", "상태", "warn")], ["a>b", "b>c"], ["b", "c"],
      "**block 해제** 뒤 상태가 **PREEMPTED**가 된다",
      "동기식이고 추가 참조가 없는 요청 C라면 block 해제로 10개가 풀리고 상태는 PREEMPTED가 된다."),
    sc("되돌림", "계산 위치를 0으로 만들고 앞에 둔다", "다시 줄 서기",
      [N("a", "요청 C", "이력 161", "accent"), N("b", "block 해제", "10개", "store"), N("c", "PREEMPTED", "computed 0", "warn"), N("d", "waiting 앞", "다시 대기", "accent")], ["a>b", "b>c", "c>d"], ["d"],
      "토큰 이력은 남아 **waiting 앞**에서 161을 다시 처리할 수 있다",
      "PREEMPTED 요청 C는 num_computed_tokens가 0이 되어 waiting 앞으로 간다. 이력은 지우지 않는다."),
    sc("예외", "비동기 결과와 순서는 따로 다룬다", "범위",
      [N("a", "요청 C", "동기식", "accent"), N("b", "비동기 결과", "따로 추적", "warn"), N("c", "누구를 뺄지", "scheduler", "store")], ["a>b", "b>c"], ["b", "c"],
      "**누구를 뺄지**는 이 함수 밖 scheduler가 정한다",
      "비동기 결과가 아직 안 돌아왔으면 별도 분기가 추적하므로 요청 C의 즉시 반환 계산을 그대로 쓰지 않는다. 누구를 뺄지는 scheduler 몫이다."),
  ],
};

export const V0_SWAP_FLOW: ShortExplainerSpec = {
  id: "kva-v0-swap", tag: "교환 실패", question: "CPU가 차면 어떻게 될까?",
  scenes: [
    sc("모드", "모드를 안 정하면 경로 수로 고른다", "v0.6.6",
      [N("a", "단일 생성", "RECOMPUTE", "accent"), N("b", "여러 경로", "SWAP", "store")], ["a>b"], ["a", "b"],
      "**단일 생성**은 RECOMPUTE, **여러 경로**는 SWAP",
      "단일 생성 경로는 RECOMPUTE를, 여러 경로인 그룹은 SWAP을 기본으로 고른다.", "사용자가 안 정했을 때"),
    sc("검사", "교환 전에 CPU 공간을 본다", "_swap_out",
      [N("a", "단일 생성", "RECOMPUTE"), N("b", "여러 경로", "SWAP", "store"), N("c", "CPU 공간", "GPU당 4GiB", "store"), N("d", "오류", "RuntimeError", "warn")], ["a>b", "b>c", "c>d"], ["c", "d"],
      "**CPU 공간**이 없으면 **오류**가 난다",
      "SWAP을 고른 여러 경로는 CPU 공간을 검사하고, 모자라면 오류를 낸다. 자동으로 재계산으로 바꾸지 않는다."),
    sc("복귀", "되가져올 때는 11칸이 필요하다", "복귀 조건",
      [N("a", "저장된 10칸", "되가져옴", "store"), N("b", "다음 1칸", "더 씀", "accent"), N("c", "빈 10칸", "재개 못 함", "warn")], ["a>b", "b>c"], ["c"],
      "10개만 세면 모자라 **빈 10칸**으로는 못 온다",
      "저장된 10칸에 다음 1칸이 더 필요하고 원문의 lookahead·복사 수요도 있어, 빈 10칸으로는 재개할 수 없다."),
  ],
};

export const RECOVERY_FLOW: ShortExplainerSpec = {
  id: "kva-cost", tag: "복구 비용", question: "둘 중 무엇이 더 걸릴까?",
  scenes: [
    sc("계산", "161토큰을 다시 계산한다", "GPU 쪽",
      [N("a", "161토큰", "8B 모델", "accent"), N("b", "6.44 ms", "2.576조 FLOP", "accent")], ["a>b"], ["b"],
      "**161토큰** 다시 계산은 근사 **6.44 ms**다",
      "161토큰을 2 FLOP/parameter/token으로 근사하고 유효 속도 400조 FLOP/s로 나누면 6.44 ms다.", "GPU가 다시 읽는 일"),
    sc("전송", "20MiB를 나갔다 들어온다", "연결 쪽",
      [N("a", "161토큰", "8B 모델"), N("b", "6.44 ms", "재계산"), N("c", "40MiB 왕복", "25GB/s", "store"), N("d", "1.678 ms", "교환", "store")], ["a>b", "b>c", "c>d!"], ["c", "d"],
      "**40MiB 왕복**은 이상적으로 **1.678 ms**다",
      "편도 20MiB라 40MiB 왕복이고 25GB/s면 1.678 ms다. 161토큰의 6.44 ms와 비교한 값이며 둘 다 실측이 아니다."),
    sc("길어지면", "1500토큰은 60ms와 15.77ms", "더 긴 요청",
      [N("a", "1500토큰", "24TFLOP", "accent"), N("b", "60 ms", "재계산", "accent"), N("c", "188MiB", "편도", "store"), N("d", "15.77 ms", "왕복", "store")], ["a>b", "b>c", "c>d!"], ["a", "d"],
      "길이가 늘면 두 값이 함께 커진다: **60 ms** 대 15.77 ms",
      "1500토큰은 재계산 24TFLOP, 약 60 ms이고 188MiB 왕복은 약 15.77 ms다. attention 길이 제곱 항, 준비 비용, 경합은 뺐다."),
  ],
};

export const PAPER_FLOW: ShortExplainerSpec = {
  id: "kva-paper", tag: "논문 4.5", question: "논문은 무엇을 정했나?",
  scenes: [
    sc("대상", "가장 늦게 온 요청을 먼저 멈춘다", "§4.5",
      [N("a", "늦게 온 요청", "먼저 중단", "accent"), N("b", "block 전부", "함께 내보냄", "store")], ["a>b"], ["a", "b"],
      "**늦게 온 요청**의 block은 함께 나간다",
      "늦게 온 요청을 먼저 멈추고 그 요청의 block 전부를 함께 내보낸다. 다음 토큰에는 이전 위치를 모두 읽어야 하기 때문이다.", "요청 단위로 내보낸다"),
    sc("상한", "CPU block 수의 상한은 정책에 딸린다", "조건",
      [N("a", "늦게 온 요청", "교환됨", "accent"), N("b", "block 전부", "CPU로", "store"), N("c", "새 요청 금지", "끝날 때까지", "warn")], ["a>b", "b>c"], ["c"],
      "**새 요청 금지**라는 정책 아래의 상한이다",
      "교환한 요청이 끝날 때까지 새 요청 금지라는 정책에서만 CPU로 나간 block 전부가 GPU 전체를 넘지 않는다."),
    sc("실험", "OPT-13B·ShareGPT의 관찰", "§7.3",
      [N("a", "작은 block", "전송 불리", "warn"), N("b", "block16–64", "비슷", "store"), N("c", "본문의 ms", "논문 실측 아님", "muted")], ["a>b", "b>c"], ["a", "b"],
      "**block16–64**에서는 두 방식 성능이 비슷했다",
      "작은 block은 잘게 나뉜 전송이 불리했고 block16–64에서는 비슷했다. 본문의 ms 값 6.44와 60은 논문 실측이 아니다."),
  ],
};

export const SGLANG_FLOW: ShortExplainerSpec = {
  id: "kva-sglang", tag: "SGLang 설정", question: "자주 빠지면 무엇을 바꿀까?",
  scenes: [
    sc("비율", "정적 할당 비율이 있다", "첫 인자",
      [N("a", "mem-fraction", "가중치+KV pool", "store"), N("b", "KV pool", "정적 몫")], ["a>b"], ["a"],
      "**mem-fraction**은 가중치와 **KV pool**의 정적 비율",
      "mem-fraction-static, 줄여 mem-fraction은 가중치와 KV pool에 쓰는 정적 할당 비율이다.", "정적으로 잡는 몫"),
    sc("보수성", "수용의 보수성을 따로 조절한다", "둘째 인자",
      [N("a", "mem-fraction", "정적 비율"), N("b", "KV pool", "정적 몫", "store"), N("c", "보수성", "수용 조절", "accent")], ["a>b", "b>c"], ["c"],
      "**보수성**은 schedule-conservativeness로 정한다",
      "mem-fraction이 KV pool 크기를 정하면 수용의 보수성은 별개의 인자다."),
    sc("조정", "retract가 잦으면 키운다", "2026-10-04 문서",
      [N("a", "retract 반복", "자주 빠짐", "warn"), N("b", "보수성", "키운다", "accent"), N("c", "보장 아님", "지연 개선", "muted")], ["a>b", "b>c"], ["b", "c"],
      "값을 키워도 지연 개선은 **보장 아님**",
      "retract 반복이 보이면 보수성을 키우라고 안내하지만, C의 하한을 정확히 3으로 만든다거나 지연을 줄인다는 보장 아님을 기억한다."),
  ],
};

export const SIZING_FLOW: ShortExplainerSpec = {
  id: "kva-sizing", tag: "비율의 분모", question: "90%는 무엇의 90%일까?",
  scenes: [
    sc("분모", "남은 GPU 메모리의 90%", "TensorRT-LLM",
      [N("a", "남은 100MiB", "분모", "store"), N("b", "90% 몫", "90MiB", "accent")], ["a>b"], ["b"],
      "**남은 100MiB**의 90%는 90MiB다",
      "free_gpu_memory_fraction의 분모는 남은 100MiB 같은 빈 메모리이고 90% 몫은 90MiB다.", "기본값은 0.9"),
    sc("작은 쪽", "max_tokens가 더 작으면 그 값", "둘 중 최솟값",
      [N("a", "남은 100MiB", "분모", "store"), N("b", "90% 몫", "90MiB"), N("c", "토큰 상한", "80MiB", "warn"), N("d", "KV 80MiB", "2MiB 40개", "accent")], ["a>b", "b>c", "c>d"], ["c", "d"],
      "작은 쪽을 골라 **KV 80MiB**를 쓴다",
      "90% 몫과 max_tokens의 토큰 상한을 byte로 바꿔 작은 쪽을 쓴다. 80MiB면 KV 80MiB, 곧 2MiB 40개다. 설명용 대응이다."),
    sc("host", "CPU 보관 용량은 따로 정한다", "host_cache_size",
      [N("a", "KV 80MiB", "GPU", "store"), N("b", "host 용량", "기본 0", "warn"), N("c", "C의 20MiB", "그만큼 필요", "accent")], ["a>b", "b>c"], ["b", "c"],
      "**host 용량**의 기본값은 0이다",
      "KV 80MiB와 별개로 재사용 block을 CPU에 두려면 host 용량을 byte로 잡아야 한다. C의 20MiB를 두려면 그만큼 필요하며, 요청 전체의 선점 정책과 같다고 보지는 않는다."),
  ],
};

export const LONGCONTEXT_FLOW: ShortExplainerSpec = {
  id: "kva-long", tag: "긴 문맥", question: "긴 요청이 자리를 먹으면?",
  scenes: [
    sc("잠식", "128K 셋이 24,576칸을 묶는다", "12절의 pool",
      [N("a", "긴 요청 3", "8,192칸씩", "warn"), N("b", "남은 3,072", "27,648 중", "store"), N("c", "짧은 32개", "원래 294", "accent")], ["a>b", "b>c"], ["a", "c"],
      "짧은 대화 자리가 294에서 **32개**로 준다",
      "긴 요청 3개가 8,192칸씩 묶으면 남은 3,072에 짧은 32개만 들어간다."),
    sc("상한", "긴 요청을 한 개로 묶는다", "첫 대책",
      [N("a", "긴 요청 1", "8,192칸", "accent"), N("b", "남은 19,456", "짧은 쪽", "store"), N("c", "짧은 206개", "자리 회복", "accent")], ["a>b", "b>c"], ["c"],
      "**긴 요청 1**개면 짧은 대화는 206개가 된다",
      "긴 요청 1개로 제한하면 남은 19,456에 짧은 206개가 들어간다. 이 상한은 엔진 앞의 gateway가 지켜야 한다(가정)."),
    sc("분리", "다른 묶음으로 보내거나 우선순위를 준다", "둘째·셋째 대책",
      [N("a", "긴 묶음", "긴 요청", "accent"), N("b", "짧은 묶음", "최대 2,048칸", "store"), N("c", "priority", "일괄 먼저 뺌", "warn")], ["a>b", "b>c"], ["a", "c"],
      "**짧은 묶음**은 max_model_len 32,768로 막는다",
      "짧은 묶음은 요청 하나가 최대 2,048칸이고 긴 요청은 긴 묶음이 받는다. 그 안에서 priority로 일괄 작업을 먼저 빼면 된다."),
    sc("밖으로", "GPU 밖에 남겨 두는 길도 있다", "계층형 보관",
      [N("a", "끝난 턴 KV", "앞부분", "store"), N("b", "host DRAM", "보관", "store"), N("c", "다음 턴", "PCIe로 복사", "accent")], ["a>b!", "b>c!"], ["b", "c"],
      "**host DRAM**에 두면 다음 턴에 다시 올린다",
      "끝난 턴 KV를 host DRAM에 두었다가 같은 세션의 다음 턴에 올린다. 다시 계산하는 대신 복사 시간을 쓴다."),
  ],
};

export const BOUNDARY_FLOW: ShortExplainerSpec = {
  id: "kva-boundary", tag: "적용 범위", question: "9·10·11은 왜 다를까?",
  scenes: [
    sc("수용", "9칸을 받아 성공한다", "처음",
      [N("a", "요청 C", "9칸", "accent"), N("b", "신규 수용", "성공", "store")], ["a>b"], ["b"],
      "**신규 수용**의 값은 9칸이다",
      "요청 C는 처음 9칸으로 신규 수용에 성공했다.", "첫 장면은 통과"),
    sc("성장", "성장 뒤 10칸에서 멈춘다", "실행 중",
      [N("a", "요청 C", "10칸", "accent"), N("b", "신규 수용", "성공했음", "store"), N("c", "실행 중 성장", "중단", "warn")], ["a>b", "b>c"], ["c"],
      "**실행 중 성장**에서 10칸을 갖고 멈춘다",
      "요청 C가 자라 10칸이 된 뒤 실행 중 성장에서 막혀 중단됐다."),
    sc("복원", "재개에는 11칸이 필요하다", "중단 뒤",
      [N("a", "요청 C", "11칸", "accent"), N("b", "신규 수용", "9칸"), N("c", "실행 중 성장", "10칸"), N("d", "복원", "11칸 필요", "accent")], ["a>b", "b>c", "c>d"], ["d"],
      "**복원**에는 11칸이 필요하다",
      "요청 C의 복원은 11칸이다. 신규 수용, 실행 중 성장, 복원을 같은 공간 장부에서 구분해 본다."),
  ],
};
