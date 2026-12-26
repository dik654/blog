import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 그림: 각 절(h2)의 흐름을 본문보다 먼저 보인다. 숫자는 그 절 본문의 값이다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortTone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const MA_OVERVIEW: ShortExplainerSpec = {
  id: "ma-overview",
  tag: "1절 큰 문제",
  question: "천 명을 어떻게 서빙할까?",
  scenes: [
    {
      label: "통째",
      title: "모델을 고객마다 두면 16 TB다",
      subtitle: "BF16 16 GB × 천 벌",
      diagram: {
        nodes: [
          N("full", "고객 모델", "16 GB씩", 0, 0, "accent"),
          N("sum", "천 벌", "16 TB", 1, 1, "warn"),
        ],
        edges: [{ from: "full", to: "sum" }],
        pulses: [{ from: "full", to: "sum", kind: "payload" }],
        highlight: ["sum"],
      },
      takeaway: "**천 벌**은 저장조차 버겁다",
      narration: "고객마다 모델을 통째로 두면 16 GB가 천 벌이 되어 16 TB가 든다.",
      mentions: ["천 벌", "16 GB", "16 TB"],
    },
    {
      label: "공유",
      title: "base 한 벌에 작은 행렬만 얹는다",
      subtitle: "LoRA",
      diagram: {
        nodes: [
          N("full", "고객 모델", "작은 행렬 두 장", 0, 0, "accent"),
          N("sum", "천 벌", "필요 없음", 1, 1, "muted"),
          N("base", "base 한 벌", "GPU에 상주", 0, 1, "store"),
          N("adp", "adapter", "고객마다", 1, 0, "base"),
        ],
        edges: [{ from: "adp", to: "base" }],
        pulses: [{ from: "adp", to: "base", kind: "payload" }],
        highlight: ["base", "adp"],
      },
      takeaway: "**base 한 벌**을 함께 쓴다",
      narration: "LoRA로 바뀐 부분은 작은 행렬 두 장이라 base 한 벌을 GPU에 두고 adapter만 고객마다 얹는다.",
      mentions: ["base 한 벌", "adapter"],
    },
    {
      label: "새 일",
      title: "엔진은 세 가지 일을 새로 맡는다",
      subtitle: "kernel·메모리·적재",
      diagram: {
        nodes: [
          N("base", "base 한 벌", "GPU에 상주", 0, 1, "store"),
          N("adp", "adapter", "고객마다", 1, 0, "base"),
          N("ker", "곱 kernel", "섞어 곱하기", 0, 2, "accent"),
          N("mem", "메모리 관리", "들이고 내보냄", 1, 2, "accent"),
        ],
        edges: [{ from: "base", to: "ker" }],
        pulses: [{ from: "base", to: "ker", kind: "payload" }],
        highlight: ["ker", "mem"],
      },
      takeaway: "**곱 kernel**과 **메모리 관리**가 먼저다",
      narration: "요청마다 다른 adapter를 곱하는 곱 kernel과, KV와 자리를 나누는 메모리 관리가 필요하다.",
      mentions: ["곱 kernel", "메모리 관리"],
    },
    {
      label: "적재",
      title: "처음 보는 adapter는 요청이 올 때 읽는다",
      subtitle: "세 번째 일",
      diagram: {
        nodes: [
          N("base", "base 한 벌", "GPU에 상주", 0, 1, "store"),
          N("adp", "adapter", "고객마다", 1, 0, "base"),
          N("ker", "곱 kernel", "섞어 곱하기", 0, 2, "base"),
          N("mem", "메모리 관리", "들이고 내보냄", 1, 2, "base"),
          N("load", "적재 경로", "처음 보면 읽기", 0, 3, "accent"),
        ],
        edges: [{ from: "ker", to: "load" }],
        pulses: [{ from: "ker", to: "load", kind: "payload" }],
        highlight: ["load"],
      },
      takeaway: "**적재 경로**가 세 번째 일이다",
      narration: "처음 보는 adapter를 요청이 올 때 불러오는 적재 경로까지 갖춰야 한다.",
      mentions: ["적재 경로"],
    },
  ],
};

export const MA_BLACKBOX: ShortExplainerSpec = {
  id: "ma-blackbox",
  tag: "2절 바깥 약속",
  question: "엔진은 무엇을 약속할까?",
  scenes: [
    {
      label: "입력",
      title: "요청은 입력과 이름을 가져온다",
      subtitle: "base는 한 벌",
      diagram: {
        nodes: [
          N("req", "요청", "입력+이름", 0, 0, "accent"),
          N("eng", "엔진", "base 한 벌", 1, 1, "store"),
        ],
        edges: [{ from: "req", to: "eng" }],
        pulses: [{ from: "req", to: "eng", kind: "request" }],
        highlight: ["req"],
      },
      takeaway: "**요청**마다 다른 부분만 덧붙인다",
      narration: "요청은 입력 문장과 adapter 이름을 가져오고, 엔진은 base 한 벌에 다른 부분만 덧붙인다.",
      mentions: ["요청", "엔진"],
    },
    {
      label: "약속",
      title: "A의 출력은 A만 띄운 것과 같아야 한다",
      subtitle: "섞이면 안 된다",
      diagram: {
        nodes: [
          N("req", "요청", "adapter A", 0, 0, "accent"),
          N("eng", "엔진", "base 한 벌", 1, 1, "store"),
          N("out", "출력 token", "A만 반영", 1, 0, "base"),
        ],
        edges: [{ from: "eng", to: "out" }],
        pulses: [{ from: "eng", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "**출력 token**에는 B가 섞이지 않는다",
      narration: "옆 자리에 B 요청이 함께 돌아도 A 요청의 출력 token은 그대로여야 하고, A의 cache도 B에 빌려주면 안 된다.",
      mentions: ["출력 token"],
    },
    {
      label: "한계",
      title: "품질과 rank는 고객이 정한 값이다",
      subtitle: "엔진이 보장 안 함",
      diagram: {
        nodes: [
          N("req", "요청", "adapter A", 0, 0, "accent"),
          N("eng", "엔진", "한도 안인지 확인", 1, 1, "store"),
          N("out", "출력 token", "A만 반영", 1, 0, "base"),
          N("q", "품질·rank", "고객의 값", 0, 1, "muted"),
        ],
        edges: [{ from: "q", to: "eng" }],
        pulses: [{ from: "q", to: "eng", kind: "payload" }],
        highlight: ["q"],
      },
      takeaway: "**품질·rank**는 엔진이 보증하지 않는다",
      narration: "엔진은 adapter 모양이 자기 한도 안인지 확인할 뿐, 품질·rank는 보증하지 않고 받은 대로 계산한다.",
      mentions: ["품질·rank", "엔진"],
    },
  ],
};

export const MA_WHYTHREE: ShortExplainerSpec = {
  id: "ma-why-three",
  tag: "5절 세 문제",
  question: "왜 셋이 함께 걸릴까?",
  scenes: [
    {
      label: "합치기",
      title: "하나뿐이면 W에 더하면 끝이다",
      subtitle: "속도 그대로",
      diagram: {
        nodes: [
          N("w", "base W", "행렬", 0, 0, "store"),
          N("a", "adapter A", "미리 더함", 1, 1, "accent"),
        ],
        edges: [{ from: "a", to: "w" }],
        pulses: [{ from: "a", to: "w", kind: "payload" }],
        highlight: ["a"],
      },
      takeaway: "**adapter A** 하나면 문제가 없다",
      narration: "adapter A 하나뿐이면 base W에 미리 더해 원래 모델과 같은 속도로 돈다.",
      mentions: ["adapter A", "base W"],
    },
    {
      label: "둘",
      title: "둘이면 합칠 수 없어 구간 표가 든다",
      subtitle: "step마다 다시",
      diagram: {
        nodes: [
          N("w", "base W", "그대로 둠", 0, 0, "store"),
          N("a", "adapter A", "따로 둠", 1, 1, "base"),
          N("b", "adapter B", "따로 둠", 1, 0, "accent"),
          N("tab", "구간 표", "step마다", 0, 1, "accent"),
        ],
        edges: [{ from: "b", to: "tab" }],
        pulses: [{ from: "b", to: "tab", kind: "payload" }],
        highlight: ["b", "tab"],
      },
      takeaway: "**구간 표**를 step마다 다시 만든다",
      narration: "B가 들어오면 base W를 A용으로 바꿀 수 없어 따로 두고, 어느 token이 누구 것인지 구간 표를 step마다 만든다.",
      mentions: ["구간 표", "base W"],
    },
    {
      label: "자리",
      title: "천 개는 25.4 GiB라 다 못 올린다",
      subtitle: "80 GB GPU",
      diagram: {
        nodes: [
          N("w", "base W", "GPU 상주", 0, 0, "store"),
          N("tab", "구간 표", "step마다", 0, 1, "base"),
          N("gpu", "GPU 슬롯", "필요한 것만", 0, 2, "accent"),
          N("cpu", "CPU·디스크", "나머지", 1, 2, "base"),
        ],
        edges: [{ from: "cpu", to: "gpu" }],
        pulses: [{ from: "cpu", to: "gpu", kind: "payload" }],
        highlight: ["gpu", "cpu"],
      },
      takeaway: "**GPU 슬롯**에는 지금 쓸 것만 둔다",
      narration: "천 개를 모두 올리면 KV cache 자리가 크게 줄어, GPU 슬롯에는 필요한 것만 두고 나머지는 CPU·디스크에 둔다.",
      mentions: ["GPU 슬롯", "CPU·디스크"],
    },
    {
      label: "새 것",
      title: "처음 보는 adapter는 읽어 와야 한다",
      subtitle: "종류 수를 제한",
      diagram: {
        nodes: [
          N("w", "base W", "GPU 상주", 0, 0, "store"),
          N("gpu", "GPU 슬롯", "필요한 것만", 0, 2, "base"),
          N("cpu", "CPU·디스크", "나머지", 1, 2, "base"),
          N("new", "새 adapter", "파일 읽기", 0, 3, "warn"),
        ],
        edges: [{ from: "new", to: "gpu" }],
        pulses: [{ from: "new", to: "gpu", kind: "payload" }],
        highlight: ["new"],
      },
      takeaway: "**새 adapter**의 적재가 지연을 가른다",
      narration: "새 adapter를 GPU 슬롯에 읽어 올리는 동안 그 요청만 기다릴지 batch가 멈출지가 지연을 가르고, 한 step의 종류 수도 제한해야 한다.",
      mentions: ["새 adapter", "GPU 슬롯"],
    },
  ],
};

export const MA_NAMES: ShortExplainerSpec = {
  id: "ma-names",
  tag: "6절 이름",
  question: "이 글의 네 이름은?",
  scenes: [
    {
      label: "SGMV",
      title: "구간마다 곱하는 것이 SGMV다",
      subtitle: "Punica 논문",
      diagram: {
        nodes: [
          N("seg", "구간", "adapter별", 0, 0, "base"),
          N("sg", "SGMV", "구간 곱", 1, 1, "accent"),
        ],
        edges: [{ from: "seg", to: "sg" }],
        pulses: [{ from: "seg", to: "sg", kind: "payload" }],
        highlight: ["sg"],
      },
      takeaway: "**SGMV**는 구간마다 그 행렬을 곱한다",
      narration: "adapter별 연속 구간마다 행렬을 곱하는 연산을 SGMV라 부른다.",
      mentions: ["SGMV", "구간"],
    },
    {
      label: "두 곱",
      title: "줄였다가 다시 펼친다",
      subtitle: "4,096→16→4,096",
      diagram: {
        nodes: [
          N("seg", "구간", "adapter별", 0, 0, "base"),
          N("sg", "SGMV", "구간 곱", 1, 1, "base"),
          N("sh", "shrink", "16칸으로", 0, 1, "accent"),
          N("ex", "expand", "4,096칸으로", 1, 0, "accent"),
        ],
        edges: [{ from: "sh", to: "ex" }],
        pulses: [{ from: "sh", to: "ex", kind: "payload" }],
        highlight: ["sh", "ex"],
      },
      takeaway: "**shrink** 뒤에 **expand**가 온다",
      narration: "덧셈 항 x·A·B는 4,096칸을 16칸으로 줄이는 shrink와 다시 펼치는 expand로 나뉜다.",
      mentions: ["shrink", "expand"],
    },
    {
      label: "page",
      title: "adapter와 KV를 같은 칸으로 나눈다",
      subtitle: "S-LoRA",
      diagram: {
        nodes: [
          N("sg", "SGMV", "구간 곱", 1, 1, "base"),
          N("sh", "shrink", "16칸으로", 0, 1, "base"),
          N("ex", "expand", "4,096칸으로", 1, 0, "base"),
          N("pg", "Unified Paging", "KV와 한 pool", 0, 2, "accent"),
        ],
        edges: [{ from: "sh", to: "pg" }],
        pulses: [{ from: "sh", to: "pg", kind: "payload" }],
        highlight: ["pg"],
      },
      takeaway: "**Unified Paging**은 한 pool을 함께 쓴다",
      narration: "adapter 가중치와 KV cache를 같은 크기 page로 나눠 한 pool에서 빌려 쓰는 것이 Unified Paging이다.",
      mentions: ["Unified Paging"],
    },
    {
      label: "두 층",
      title: "GPU 슬롯과 CPU 보관을 따로 센다",
      subtitle: "LRU 순서",
      diagram: {
        nodes: [
          N("sg", "SGMV", "구간 곱", 1, 1, "base"),
          N("pg", "Unified Paging", "KV와 한 pool", 0, 2, "base"),
          N("two", "두 층 cache", "GPU·CPU 한도", 1, 2, "accent"),
        ],
        edges: [{ from: "two", to: "sg" }],
        pulses: [{ from: "two", to: "sg", kind: "payload" }],
        highlight: ["two"],
      },
      takeaway: "**두 층 cache**는 각각 오래된 것부터 내린다",
      narration: "GPU에 올린 adapter와 CPU에만 둔 adapter를 각각 개수 한도와 LRU로 관리하는 구조가 두 층 cache다.",
      mentions: ["두 층 cache"],
    },
  ],
};

export const MA_TRACE: ShortExplainerSpec = {
  id: "ma-trace",
  tag: "7절 C 요청",
  question: "C는 어떻게 올라갈까?",
  scenes: [
    {
      label: "대기",
      title: "종류 한도가 차 있으면 기다린다",
      subtitle: "한도 2, A·B",
      diagram: {
        nodes: [
          N("c", "C 요청", "대기열", 0, 0, "accent"),
          N("sch", "scheduler", "종류를 셈", 1, 1, "base"),
        ],
        edges: [{ from: "c", to: "sch" }],
        pulses: [{ from: "c", to: "sch", kind: "request" }],
        highlight: ["sch"],
      },
      takeaway: "**scheduler**가 먼저 종류 수를 본다",
      narration: "한 step의 종류 한도가 2이고 A·B가 들어갔다면 scheduler는 C 요청을 다음 step으로 넘긴다.",
      mentions: ["scheduler", "C 요청"],
    },
    {
      label: "읽기",
      title: "성공한 뒤에야 CPU에서 지운다",
      subtitle: "파일→CPU",
      diagram: {
        nodes: [
          N("c", "C 요청", "한도 여유", 0, 0, "accent"),
          N("sch", "scheduler", "입장", 1, 1, "base"),
          N("file", "C 파일", "읽고 검증", 0, 1, "base"),
          N("cpu", "CPU 등록", "A·B·C", 1, 0, "accent"),
        ],
        edges: [{ from: "file", to: "cpu" }],
        pulses: [{ from: "file", to: "cpu", kind: "payload" }],
        highlight: ["file", "cpu"],
      },
      takeaway: "**CPU 등록**은 읽기가 성공한 뒤다",
      narration: "worker가 C 파일을 읽어 CPU 등록을 하고, 그 뒤에 한도를 넘으면 가장 오래 안 쓴 것을 지운다.",
      mentions: ["CPU 등록", "C 파일"],
    },
    {
      label: "슬롯",
      title: "오래된 슬롯을 비우고 C를 복사한다",
      subtitle: "GPU 슬롯 둘",
      diagram: {
        nodes: [
          N("c", "C 요청", "입장", 0, 0, "accent"),
          N("file", "C 파일", "읽고 검증", 0, 1, "base"),
          N("cpu", "CPU 등록", "C 포함", 1, 0, "base"),
          N("gpu", "GPU 슬롯", "하나 내림", 0, 2, "accent"),
        ],
        edges: [{ from: "file", to: "gpu" }],
        pulses: [{ from: "file", to: "gpu", kind: "payload" }],
        highlight: ["gpu"],
      },
      takeaway: "**GPU 슬롯**에 C가 복사된다",
      narration: "GPU 슬롯이 모두 차 있으므로 마지막 사용이 더 오래된 A나 B를 내리고 그 자리에 C를 복사한다.",
      mentions: ["GPU 슬롯"],
    },
    {
      label: "계산",
      title: "구간 표를 만들고 결과에 더한다",
      subtitle: "forward 직전",
      diagram: {
        nodes: [
          N("c", "C 요청", "계산", 0, 0, "accent"),
          N("gpu", "GPU 슬롯", "C 상주", 0, 2, "base"),
          N("tab", "구간 표", "token별 번호", 1, 2, "base"),
          N("out", "출력 y", "x·A·B 더함", 0, 3, "store"),
        ],
        edges: [{ from: "tab", to: "out" }],
        pulses: [{ from: "tab", to: "out", kind: "payload" }],
        highlight: ["tab", "out"],
      },
      takeaway: "**구간 표**로 A·B를 골라 **출력 y**에 더한다",
      narration: "forward 직전에 구간 표를 만들고, base 곱 뒤에 shrink와 expand가 A·B를 곱해 출력 y에 더한다.",
      mentions: ["구간 표", "출력 y"],
    },
  ],
};

export const MA_KERNEL: ShortExplainerSpec = {
  id: "ma-kernel",
  tag: "8절 실제 kernel",
  question: "왜 읽기에 묶일까?",
  scenes: [
    {
      label: "표",
      title: "안정 정렬과 누적합으로 시작 위치를 만든다",
      subtitle: "[0,1,0,2]",
      diagram: {
        nodes: [
          N("ids", "번호", "[0,1,0,2]", 0, 0, "accent"),
          N("off", "시작 위치", "[0,2,3,4]", 1, 1, "store"),
        ],
        edges: [{ from: "ids", to: "off" }],
        pulses: [{ from: "ids", to: "off", kind: "payload" }],
        highlight: ["off"],
      },
      takeaway: "**시작 위치**가 구간을 정한다",
      narration: "번호를 안정 정렬하고 개수를 누적하면 시작 위치 [0,2,3,4]가 나온다.",
      mentions: ["시작 위치", "번호"],
    },
    {
      label: "격자",
      title: "격자 한 축이 adapter 하나를 맡는다",
      subtitle: "-1은 바로 끝",
      diagram: {
        nodes: [
          N("ids", "번호", "[0,1,0,2]", 0, 0, "base"),
          N("off", "시작 위치", "[0,2,3,4]", 1, 1, "store"),
          N("grid", "격자 한 축", "adapter 하나", 1, 0, "accent"),
        ],
        edges: [{ from: "off", to: "grid" }],
        pulses: [{ from: "off", to: "grid", kind: "payload" }],
        highlight: ["grid"],
      },
      takeaway: "**격자 한 축**이 자기 구간만 처리한다",
      narration: "kernel 격자의 세 번째 축이 adapter 하나에 대응하고, 번호가 -1인 base 전용 구간은 바로 끝난다.",
      mentions: ["격자 한 축"],
    },
    {
      label: "두 번",
      title: "shrink와 expand를 따로 부른다",
      subtitle: "중간 buffer",
      diagram: {
        nodes: [
          N("off", "시작 위치", "[0,2,3,4]", 1, 1, "store"),
          N("grid", "격자 한 축", "adapter 하나", 1, 0, "base"),
          N("sh", "shrink", "16칸 buffer", 0, 1, "accent"),
          N("ex", "expand", "결과에 더함", 0, 2, "accent"),
        ],
        edges: [{ from: "sh", to: "ex" }],
        pulses: [{ from: "sh", to: "ex", kind: "payload" }],
        highlight: ["sh", "ex"],
      },
      takeaway: "**shrink**와 **expand**가 두 번의 실행이다",
      narration: "덧셈 항은 shrink와 expand 두 번으로 부르고 사이에 token 수×rank의 float32 buffer를 둔다.",
      mentions: ["shrink", "expand"],
    },
    {
      label: "읽기",
      title: "계산보다 옮기는 byte가 많다",
      subtitle: "1.23 FLOP/byte",
      diagram: {
        nodes: [
          N("grid", "격자 한 축", "adapter 하나", 1, 0, "base"),
          N("ex", "expand", "524,288 FLOP", 0, 2, "base"),
          N("io", "옮긴 byte", "426,112", 1, 2, "warn"),
        ],
        edges: [{ from: "ex", to: "io" }],
        pulses: [{ from: "ex", to: "io", kind: "payload" }],
        highlight: ["io"],
      },
      takeaway: "**옮긴 byte** 때문에 메모리에 묶인다",
      narration: "expand 하나는 524,288 FLOP에 옮긴 byte가 426,112로 1.23 FLOP/byte이며, A100 경계 161보다 훨씬 낮다.",
      mentions: ["옮긴 byte", "expand"],
    },
  ],
};

export const MA_BOUNDARY: ShortExplainerSpec = {
  id: "ma-boundary",
  tag: "14절 경계",
  question: "무엇을 따로 확인할까?",
  scenes: [
    {
      label: "지연",
      title: "장부는 잰 지연이 아니다",
      subtitle: "tile·cache 영향",
      diagram: {
        nodes: [
          N("led", "byte 장부", "계산값", 0, 0, "store"),
          N("t", "실제 지연", "안 잼", 1, 1, "warn"),
        ],
        edges: [{ from: "led", to: "t" }],
        pulses: [{ from: "led", to: "t", kind: "payload" }],
        highlight: ["t"],
      },
      takeaway: "**실제 지연**은 재야 안다",
      narration: "byte 장부는 계산값이며 실제 지연은 tile 크기와 L2 cache 재사용에 따라 달라진다.",
      mentions: ["실제 지연", "byte 장부"],
    },
    {
      label: "적재",
      title: "읽기 시간은 batch와 별개다",
      subtitle: "26 MiB 파일",
      diagram: {
        nodes: [
          N("led", "byte 장부", "계산값", 0, 0, "store"),
          N("t", "실제 지연", "안 잼", 1, 1, "warn"),
          N("ld", "적재 시간", "저장소·PCIe", 0, 1, "accent"),
        ],
        edges: [{ from: "ld", to: "t" }],
        pulses: [{ from: "ld", to: "t", kind: "payload" }],
        highlight: ["ld"],
      },
      takeaway: "**적재 시간**은 미리 가져오기로 줄인다",
      narration: "26 MiB를 읽고 옮기는 적재 시간은 저장소와 PCIe 속도에 달려 있어 S-LoRA와 LoRAX는 미리 가져온다.",
      mentions: ["적재 시간"],
    },
    {
      label: "품질",
      title: "품질과 논문 배수는 따로 본다",
      subtitle: "4배·12배는 자기보고",
      diagram: {
        nodes: [
          N("t", "실제 지연", "안 잼", 1, 1, "warn"),
          N("ld", "적재 시간", "저장소·PCIe", 0, 1, "base"),
          N("qa", "품질", "보증 안 함", 1, 0, "muted"),
          N("x", "4배·12배", "저자 측정", 0, 2, "muted"),
        ],
        edges: [{ from: "t", to: "qa" }],
        pulses: [{ from: "t", to: "qa", kind: "payload" }],
        highlight: ["qa", "x"],
      },
      takeaway: "**품질**과 **4배·12배**는 일반화하지 않는다",
      narration: "A의 출력이 A 모델과 같다는 약속은 품질 보증이 아니며, 4배·12배는 각 논문 시험대의 자기보고다.",
      mentions: ["품질", "4배·12배"],
    },
  ],
};
