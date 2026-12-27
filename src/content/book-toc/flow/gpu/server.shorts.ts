import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { expand, follow } from "./work.ts";

export const GPU_SERVER_SHORT = {
  id: "gh-server",
  tag: "1권 서버 구성",
  question: "가중치가 한 장에 들어가면 충분할까?",
  scenes: follow([
    {
      target: null, node: ["작업 조건", "동시 요청", "8개 요청"],
      title: "모델 하나를 여덟 요청이 함께 쓴다",
      subtitle: "BF16 가중치를 쓰는 70B 모델을 가정한다",
      values: ["매개변수 700억", "하나에 2바이트씩 담는다", "약 130.4 GiB"],
      takeaway: "먼저 여러 요청이 함께 읽는 **가중치**를 한 번 센다.",
      narration: "매개변수 700억 개를 하나에 2바이트씩 저장하면 약 130.4 GiB다. 같은 모델을 쓰는 8개 요청이 가중치 한 벌을 공유한다고 둔다.",
      mentions: ["8개 요청", "130.4 GiB"],
    },
    {
      target: "parts", node: ["장비 선택", "요청별 기록", "기록 80 GiB"],
      title: "문맥을 저장할 자리는 요청마다 따로 든다",
      subtitle: "문맥 32K, 80개 층, KV 헤드 8개, 폭 128로 둔다",
      values: ["요청당 10 GiB", "10 GiB × 8 = 80 GiB", "기록 80 GiB"],
      takeaway: "이 모델의 **문맥 기록**만 80 GiB다.",
      narration: "앞서 정한 구조에서 각 요청이 32K 문맥을 유지하려면 키와 값을 합쳐 요청당 10 GiB가 든다. 8개 요청의 문맥 기록은 총 80 GiB다. 층과 헤드 수가 달라지면 다시 계산한다.",
      mentions: ["요청당 10 GiB", "80 GiB"],
    },
    {
      target: null, node: ["필요 용량", "가중치와 기록", "최소 210.4 GiB"],
      title: "두 수를 더해 한 장에 들어갈지 본다",
      subtitle: "실행 중에 쓸 작업 공간은 따로 남긴다",
      values: ["약 130.4 GiB", "가중치에 80 GiB를 더한다", "약 210.4 GiB"],
      takeaway: "**210.4 GiB**는 실행 여유를 빼고 계산한 최소 용량이다.",
      narration: "가중치 약 130.4 GiB에 기록 80 GiB를 더하면 약 210.4 GiB다. 한 장으로 모자라 여러 장에 나누면 장치 사이의 연결과 통신도 시험해야 한다.",
      mentions: ["130.4 GiB", "210.4 GiB"],
    },
  ], expand(["GPU", "서버 구성"], 1)),
} satisfies ShortExplainerSpec;

export const GPU_PARTS_SHORT = {
  id: "gh-parts",
  tag: "장비 선택",
  question: "하루 동안 돌릴 작업은 어디에 담을까?",
  scenes: follow([
    {
      target: null, node: ["작업 자료", "읽을 양", "원본 8 TiB"],
      title: "24시간 동안 쓸 자료를 나눈다",
      subtitle: "작업 중 임시 결과도 쓴다",
      values: ["원본 8 TiB", "임시 자료 2 TiB를 더한다", "합계 10 TiB"],
      takeaway: "**원본 8 TiB**와 임시 자료 2 TiB는 복구 조건이 다르다.",
      narration: "원본 8 TiB를 읽으면서 임시 자료 2 TiB를 만드는 작업을 가정한다. 둘을 함께 두면 합계 10 TiB다. 진행 상태를 기록할 작은 파일도 남겨야 한다.",
      mentions: ["원본 8 TiB", "10 TiB"],
    },
    {
      target: "server-gpu", node: ["서버와 GPU", "함께 쓸 장치", "동시 전송"],
      title: "계산하는 동안 다음 자료를 보낸다",
      subtitle: "가속기와 통신 카드, 저장장치를 함께 쓴다",
      values: ["하루 작업", "장치들이 함께 쓰는 길을 찾는다", "공유 통로"],
      takeaway: "가속기를 여럿 붙일 때는 **공유 통로**에 몰리는 양도 확인한다.",
      narration: "하루 작업에서 데이터를 읽으면서 가속기에 보내고 네트워크로 결과도 보낸다. 세 장치가 같은 길로 연결되면 공유 통로에 요청이 겹치는 순간을 따져야 한다.",
      mentions: ["하루 작업", "공유 통로"],
    },
    {
      target: "memory-storage", node: ["메모리와 저장", "잃어도 될까", "복구 기준 분리"],
      title: "다시 만들 수 있는 값부터 가른다",
      subtitle: "저장장치가 멈췄을 때 무엇이 남아야 하는지 본다",
      values: ["임시 자료 2 TiB", "다시 만들 수 있는지 따진다", "재생성 가능"],
      takeaway: "진행 기록까지 잃으면 **하루 작업**을 처음부터 다시 해야 할 수 있다.",
      narration: "임시 자료 2 TiB는 원본에서 다시 만들 수 있다고 가정한다. 반면 파일의 위치와 진행 상태를 담은 기록을 잃으면 하루 작업 전체를 잃을 수 있다. 자료마다 다른 보호 기준을 둔다.",
      mentions: ["임시 자료 2 TiB"],
    },
  ], expand(["1권 서버 구성", "장비 선택"], 1)),
} satisfies ShortExplainerSpec;

export const GPU_SERVER_GPU_SHORT = {
  id: "gh-card",
  tag: "서버와 GPU",
  question: "서버에 GPU를 몇 장까지 연결할까?",
  scenes: follow([
    {
      target: null, node: ["모델 파일", "가중치 크기", "22 GB"],
      title: "가중치가 22 GB인 모델을 고른다",
      subtitle: "가중치부터 카드 안에 올린다",
      values: ["모델 22 GB", "카드 24 GB에 가중치를 올린다", "실행 공간 별도"],
      takeaway: "**22 GB**가 들어가도 요청을 처리할 자리가 더 필요하다.",
      narration: "가중치 22 GB를 카드 24 GB에 올리는 예다. 모델 파일을 올린 뒤 요청별 기록과 계산 도중 쓸 값까지 담을 수 있어야 한다.",
      mentions: ["모델 파일", "22 GB", "24 GB"],
    },
    {
      target: "gpu/hw-gpu-comparison", node: ["카드 여유", "남는 자리", "2 GB 남음"],
      title: "가중치를 빼면 2 GB가 남는다",
      subtitle: "용량을 같은 단위로 비교한다",
      values: ["카드 24 GB", "24 GB − 22 GB = 2 GB", "여유 2 GB"],
      takeaway: "남은 **2 GB**에 실행 중의 모든 값이 들어가는지 따진다.",
      narration: "카드 여유는 24 GB에서 22 GB를 뺀 2 GB다. 문맥 기록과 임시 계산 공간, 메모리를 나눠 쓸 때 생기는 빈틈까지 감당할지 같은 요청으로 시험한다.",
      mentions: ["카드 여유", "24 GB", "2 GB"],
    },
    {
      target: "gpu/ai-accelerator-vendor-comparison", node: ["모델 용량", "요청 8개", "약 210.4 GiB"], example: true,
      title: "큰 모델은 문맥까지 더해 본다",
      subtitle: "70B 모델과 32K 문맥 8개를 가정한다",
      values: ["약 130.4 GiB", "기록 80 GiB를 더한다", "약 210.4 GiB"],
      takeaway: "실행 여유를 빼도 **192 GiB** 한 장에는 들어가지 않는다.",
      narration: "다른 예로 80개 층에 폭 128인 KV 헤드 8개를 둔다. BF16 가중치 130.4 GiB에 문맥 기록 80 GiB를 더하면 약 210.4 GiB다. 모델 용량이 카드 한 장을 넘으면 장치 간 통신까지 따져야 한다.",
      mentions: ["모델 용량", "80 GiB", "210.4 GiB"],
    },
    {
      target: "gpu/hw-server-vs-desktop", node: ["서버 구성", "자료와 장치", "장치 동시 사용"], example: true,
      title: "가속기 밖에도 데이터가 오간다",
      subtitle: "24시간 동안 돌아가는 별도 작업을 가정한다",
      values: ["원본 8 TiB", "임시 자료 2 TiB도 읽고 쓴다", "총 10 TiB"],
      takeaway: "**서버 구성**을 고를 때는 저장장치와 통신 카드도 함께 연결해 본다.",
      narration: "원본 8 TiB에 임시 자료 2 TiB를 더하면 총 10 TiB다. 계산 중에도 저장장치와 통신 카드가 바쁘다. 서버 구성에 필요한 연결 통로와 원격 복구 수단을 함께 확인한다.",
      mentions: ["서버 구성", "8 TiB", "10 TiB"],
    },
    {
      target: "gpu/server-cpu-lineup-comparison", node: ["연결 레인", "직결 가능성", "176레인"], example: true,
      title: "장치가 쓸 연결선을 더한다",
      subtitle: "가속기 8장, 통신 카드 2장, 저장장치 4개다",
      values: ["GPU 128레인", "128 + 32 + 16 = 176", "합계 176레인"],
      takeaway: "장치에 **176레인**이 필요한데 CPU가 128개만 내주면 모두 직결할 수 없다.",
      narration: "가상 서버에서 GPU 8장이 16레인씩, 통신 카드 두 장도 16레인씩, NVMe 네 개는 4레인씩 쓴다. 합계 176레인이다. 스위치로 연결선을 나누면 동시에 전송할 때의 대역폭을 다시 따진다.",
      mentions: ["176레인", "128"],
    },
  ], expand(["1권 서버 구성", "장비 선택", "서버와 GPU"], 1)),
} satisfies ShortExplainerSpec;

export const GPU_MEMORY_STORAGE_SHORT = {
  id: "gh-memory",
  tag: "메모리와 저장",
  question: "자료를 어디에 얼마나 둘까?",
  scenes: follow([
    {
      target: null, node: ["실행 중인 값", "최대 사용량", "180 GiB"],
      title: "한 프로그램이 가장 많이 쓴 양을 적는다",
      subtitle: "운영체제와 다른 작업이 쓸 자리도 필요하다",
      values: ["최대 180 GiB", "운영체제 24, 동시 작업 32 GiB", "합계 236 GiB"],
      takeaway: "**180 GiB**를 쓰는 작업을 위해 먼저 236 GiB를 잡는다.",
      narration: "프로그램이 최대 180 GiB를 쓴다고 가정한다. 운영체제와 캐시에 24 GiB, 동시에 실행할 다른 작업에 32 GiB를 더하면 합계 236 GiB다.",
      mentions: ["180 GiB", "236 GiB"],
    },
    {
      target: "gpu/hw-memory", node: ["메모리", "성장 여유", "283.2 GiB"],
      title: "앞으로 늘어날 양도 반영한다",
      subtitle: "필요량이 20% 늘어날 수 있다고 본다",
      values: ["현재 236 GiB", "236 × 1.2 = 283.2", "필요 283.2 GiB"],
      takeaway: "**256 GiB** 구성은 지금은 맞아도 20% 여유를 주지 못한다.",
      narration: "필요량 236 GiB에 20%를 더하면 메모리가 283.2 GiB 필요하다. 실제로 꽂을 수 있는 모듈 조합과 채널별 배치를 확인한다.",
      mentions: ["메모리", "236 GiB", "283.2 GiB"],
    },
    {
      target: "gpu/hw-nvme-storage", node: ["장착 조건", "장치와 슬롯", "맞는 베이"], example: true,
      title: "저장장치는 꽂을 자리도 맞아야 한다",
      subtitle: "8 TiB 원본과 2 TiB 임시 자료를 쓰는 예다",
      values: ["NVMe SSD", "M.2와 E1.S의 장착부를 대조한다", "맞는 슬롯"],
      takeaway: "**NVMe**는 명령을 주고받는 규칙이다. 실제로 꽂는 모양은 따로 확인한다.",
      narration: "원본과 임시 자료를 저장할 NVMe SSD를 고른다. M.2와 E1.S는 크기와 연결 모양이 다르다. 장착 조건을 비교할 때는 연결 통로와 냉각, 교체 방법까지 확인한다.",
      mentions: ["NVMe SSD", "M.2", "E1.S"],
    },
    {
      target: "gpu/hw-storage-comparison", node: ["저장 경로", "복구 요구", "자료별로 분리"],
      title: "작은 파일을 잃어도 작업이 멈춘다",
      subtitle: "원본, 임시 자료, 진행 기록의 읽기와 쓰기를 구별한다",
      values: ["세 종류의 자료", "잃었을 때의 비용을 비교한다", "진행 기록 보호"],
      takeaway: "**저장 경로**마다 작업 중의 지연과 복구 시간을 함께 비교한다.",
      narration: "세 종류의 자료를 한꺼번에 담을 때는 순서대로 길게 읽는 시간과 작은 기록을 저장하는 시간을 나눠 본다. 임시 자료는 재생성할 수 있어도 진행 기록까지 잃으면 재시작이 어렵다. 저장 경로마다 그 조건으로 시험한다.",
      mentions: ["세 종류의 자료", "저장 경로"],
    },
  ], expand(["1권 서버 구성", "장비 선택", "메모리와 저장"], 2)),
} satisfies ShortExplainerSpec;
