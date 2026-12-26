import type { ShortExplainerSpec, ShortNode, ShortTone } from "@/components/viz/short-explainer-types";
import { SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const WIDE = 284;
/** 가로로 넓은 상자 한 줄(i는 0~3번째 줄). */
const row = (id: string, label: string, role: string, i: number, tone?: ShortTone): ShortNode => ({ id, label, role, x: 2, y: R[i], w: WIDE, tone });

/** 본문 대응: format(읽는 방식). 6 GB/s는 설명용 가정, 배율은 ServerlessLLM 저자들이 NVMe RAID0(12 GB/s) 조건에서 보고한 값이다. */
export const MODEL_READ_FORMAT_SHORT: ShortExplainerSpec = {
  id: "model-read-format",
  tag: "읽는 방식",
  question: "선로 속도, 왜 못 낼까?",
  scenes: [
    {
      label: "흩어 읽기",
      title: "대역폭이 커도 읽는 방식이 나쁘면 느리다",
      subtitle: "작은 조각, 한 번 더 복사",
      diagram: {
        nodes: [row("disk", "디스크", "대역폭 6 GB/s", 0), row("loader", "로더", "작은 조각을 흩어 읽고 또 복사", 1, "warn")],
        edges: [{ from: "disk", to: "loader" }],
        pulses: [{ from: "disk", to: "loader", kind: "payload" }],
        highlight: ["loader"],
      },
      takeaway: "**로더**가 흩어 읽으면 6 GB/s가 나오지 않는다",
      narration: "디스크 대역폭이 6 GB/s여도 로더가 작은 조각을 흩어 읽거나 한 번 더 복사하면 그 속도는 나오지 않는다.",
      mentions: ["디스크", "로더", "6 GB/s"],
    },
    {
      label: "형식",
      title: "GPU마다 큰 덩어리로 모아 두고 색인을 단다",
      subtitle: "이진 데이터와 색인을 나눔",
      diagram: {
        nodes: [row("disk", "디스크", "대역폭 6 GB/s", 0), row("loader", "로더", "큰 덩어리를 순차로 읽음", 1, "accent"), row("file", "파일", "GPU별 텐서를 모은 이진 덩어리", 2, "store"), row("index", "색인", "이름 → GPU · 시작 위치 · 크기", 3, "store")],
        edges: [{ from: "disk", to: "loader" }],
        pulses: [{ from: "disk", to: "loader", kind: "payload" }],
        highlight: ["file", "index"],
      },
      takeaway: "**색인**으로 주소를 계산해 역직렬화를 없앤다",
      narration: "파일에는 GPU마다 쓸 텐서를 모은 이진 데이터만 두고, 색인이 텐서 이름을 위치와 크기에 잇는다. 로더는 큰 덩어리를 순차로 읽는다.",
      mentions: ["색인", "파일", "로더"],
    },
    {
      label: "로더 기법",
      title: "복사와 대기를 줄이는 기법 넷을 함께 쓴다",
      subtitle: "직접 입출력, 고정 메모리, 스레드, 파이프라인",
      diagram: {
        nodes: [row("disk", "디스크", "대역폭 6 GB/s", 0), row("loader", "로더", "직접 입출력 · 고정 메모리", 1, "accent"), row("file", "파일", "여러 스레드로 조각 읽기", 2), row("index", "색인", "읽기와 복사를 이어 붙임", 3)],
        edges: [{ from: "disk", to: "loader" }],
        pulses: [{ from: "disk", to: "loader", kind: "payload" }],
        highlight: ["loader"],
      },
      takeaway: "**로더**는 기법 넷으로 선로 속도에 다가간다",
      narration: "파일 캐시를 거치지 않는 직접 입출력, GPU로 곧바로 복사하는 고정 메모리, 계층마다 여러 스레드, 읽기와 복사를 잇는 파이프라인을 로더가 함께 쓴다.",
      mentions: ["로더", "직접 입출력", "고정 메모리"],
    },
    {
      label: "저자 보고",
      title: "저자 장비에서 잰 로딩 배율",
      subtitle: "NVMe RAID0 12 GB/s, FP16",
      diagram: {
        nodes: [row("disk", "디스크", "대역폭 6 GB/s", 0), row("loader", "로더", "직접 입출력 · 고정 메모리", 1), row("pt", "PyTorch 대비", "6~8.2배 빠름 (저자 보고)", 2, "accent"), row("st", "Safetensors 대비", "3.6~4.7배 빠름 (저자 보고)", 3, "accent")],
        edges: [{ from: "disk", to: "loader" }],
        highlight: ["pt", "st"],
      },
      takeaway: "배율은 **저자 보고**라 내 장비에서는 다시 잰다",
      narration: "NVMe RAID0 12 GB/s 조건에서 PyTorch 대비 6~8.2배, Safetensors 대비 3.6~4.7배라는 저자 보고다. 내 장비에서는 대역폭의 몇 퍼센트가 나오는지부터 잰다.",
      mentions: ["저자 보고", "PyTorch 대비", "Safetensors 대비"],
    },
  ],
};
