import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// gpu/ai-cluster-storage-io의 절 머리 흐름 그림(절마다 하나). 숫자는 본문에 있는 값만 쓴다.

export const STORAGE_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "st-fail",
  tag: "11장 저장",
  question: "저장했는데 왜 못 살릴까?",
  scenes: [
    {
      label: "학습",
      title: "학습 작업은 dataset을 읽으며 돈다",
      subtitle: "16-node 학습 작업(가정)",
      diagram: {
        nodes: [
          { id: "a", label: "학습 작업", role: "16-node", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "dataset", role: "읽으며 학습", x: C[1], y: R[2], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**학습 작업**이 **dataset**을 읽는다",
      narration: "(가정) B300 128개를 쓰는 16-node 학습 작업이 dataset을 읽으며 돌아간다.",
      mentions: ["학습 작업", "dataset"],
    },
    {
      label: "저장",
      title: "8TB를 저장하기 시작한다",
      subtitle: "화면에는 최신 세대가 보인다",
      diagram: {
        nodes: [
          { id: "a", label: "학습 작업", role: "계산 재개", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "dataset", role: "읽으며 학습", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "8TB 저장", role: "checkpoint", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "최신 세대", role: "화면에 보임", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c", "d"],
      },
      takeaway: "**8TB 저장** 뒤 **최신 세대**가 화면에 뜬다",
      narration: "작업은 8TB 저장을 시작했고 계산은 곧 다시 돌았다. 화면에는 최신 세대가 보였다.",
      mentions: ["8TB 저장", "최신 세대"],
    },
    {
      label: "상실",
      title: "저장 중에 node 하나가 사라진다",
      subtitle: "보이던 세대로 재시작하지 못한다",
      diagram: {
        nodes: [
          { id: "a", label: "학습 작업", role: "계산 재개", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "node 1대", role: "저장 중 상실", x: C[1], y: R[0], tone: "warn" },
          { id: "c", label: "최신 세대", role: "화면에 보임", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "재시작", role: "못 한다", x: C[0], y: R[1], tone: "warn" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["b", "d"],
      },
      takeaway: "**node 1대**를 잃자 **재시작**을 못 했다",
      narration: "저장 도중 node 1대가 사라지자 화면의 최신 세대로는 재시작하지 못했다.",
      mentions: ["node 1대", "재시작", "최신 세대"],
    },
    {
      label: "네 완료",
      title: "완료 조건은 하나가 아니었다",
      subtitle: "네 가지를 같은 시간축에서 증명한다",
      diagram: {
        nodes: [
          { id: "a", label: "byte 전송", role: "옮겼다", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "요청 반환", role: "호출이 끝남", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "남는 저장", role: "장애 뒤에도", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "restore", role: "다시 읽힘", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["c", "d"],
      },
      takeaway: "**byte 전송**과 **restore**는 다른 완료다",
      narration: "처리량이 높아도 복구하지 못한 까닭은 byte 전송, 요청 반환, 남는 저장, restore의 완료 조건이 서로 달라서다.",
      mentions: ["byte 전송", "요청 반환", "남는 저장", "restore"],
    },
  ],
};

export const STORAGE_PATH_SHORT: ShortExplainerSpec = {
  id: "st-four",
  tag: "11장 저장",
  question: "요청은 어디를 지나나?",
  scenes: [
    {
      label: "건넴",
      title: "학습 작업이 요청을 건넨다",
      subtitle: "파일 이름·위치·4MiB buffer",
      diagram: {
        nodes: [
          { id: "a", label: "만드는 곳", role: "4MiB buffer", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "찾는 곳", role: "cache·위치", x: C[1], y: R[2], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**만드는 곳**이 **찾는 곳**에 요청을 준다",
      narration: "만드는 곳은 파일 이름과 위치, 4MiB buffer를 건네고, 찾는 곳은 cache를 살핀 뒤 파일 위치를 찾는다.",
      mentions: ["만드는 곳", "찾는 곳"],
    },
    {
      label: "옮김",
      title: "줄 세워 옮기고 남았는지 본다",
      subtitle: "셋째와 마지막 책임 구간",
      diagram: {
        nodes: [
          { id: "a", label: "만드는 곳", role: "4MiB buffer", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "찾는 곳", role: "cache·위치", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "옮기는 곳", role: "queue·장치", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "남기는 곳", role: "copy·shard", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c", "d"],
      },
      takeaway: "**옮기는 곳** 뒤에 **남기는 곳**이 있다",
      narration: "옮기는 곳은 요청을 줄 세워 장치나 원격 서버로 보낸다. 남기는 곳은 합의한 고장 뒤에도 data가 남는지 판단한다.",
      mentions: ["옮기는 곳", "남기는 곳"],
    },
    {
      label: "read",
      title: "읽기는 4MiB가 돌아와야 끝난다",
      subtitle: "마지막 구간에서 학습 작업으로",
      diagram: {
        nodes: [
          { id: "a", label: "만드는 곳", role: "4MiB를 받음", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "찾는 곳", role: "cache·위치", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "옮기는 곳", role: "queue·장치", x: C[1], y: R[1], tone: "muted" },
          { id: "d", label: "남기는 곳", role: "4MiB를 읽음", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "b", to: "c" }, { from: "c", to: "d" }, { from: "d", to: "a" }],
        pulses: [{ from: "d", to: "a", kind: "payload" }],
        highlight: ["a"],
      },
      takeaway: "4MiB가 **만드는 곳**에 와야 read가 끝난다",
      narration: "읽기는 남기는 곳에서 가져온 4MiB가 만드는 곳, 곧 학습 작업에 돌아와야 끝난다.",
      mentions: ["만드는 곳", "남기는 곳"],
    },
    {
      label: "write",
      title: "쓰기는 byte를 넘긴 뒤가 더 남는다",
      subtitle: "조각·목록·다시 읽기",
      diagram: {
        nodes: [
          { id: "a", label: "내 byte", role: "넘겼다", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "다른 조각", role: "다른 process", x: C[1], y: R[0], tone: "accent" },
          { id: "c", label: "세대 목록", role: "전체를 가리킴", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "다시 읽기", role: "장애 뒤 확인", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**다시 읽기**까지 확인해야 write가 끝난다",
      narration: "내 byte를 넘겨도 다른 조각과 세대 목록, 장애 뒤 다시 읽기 확인이 남는다.",
      mentions: ["내 byte", "다른 조각", "세대 목록", "다시 읽기"],
    },
  ],
};

export const STORAGE_PLACE_SHORT: ShortExplainerSpec = {
  id: "st-place",
  tag: "11장 저장",
  question: "다 가까이 두면?",
  scenes: [
    {
      label: "복사",
      title: "node 안에 복사하면 반복 read가 짧다",
      subtitle: "가까울수록 빠르다",
      diagram: {
        nodes: [
          { id: "a", label: "계산 node", role: "반복 read", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "node 복사본", role: "읽기 짧아짐", x: C[1], y: R[2], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**node 복사본**은 read를 줄인다",
      narration: "계산 node 안에 node 복사본을 두면 반복 read가 짧아진다.",
      mentions: ["계산 node", "node 복사본"],
    },
    {
      label: "상실",
      title: "node가 사라지면 복사본도 사라진다",
      subtitle: "원본에서 다시 만들 수 있어야 한다",
      diagram: {
        nodes: [
          { id: "a", label: "계산 node", role: "사라짐", x: C[0], y: R[0], tone: "warn" },
          { id: "b", label: "node 복사본", role: "함께 사라짐", x: C[1], y: R[0], tone: "warn" },
          { id: "c", label: "원본", role: "다시 만듦", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "c", to: "b" }],
        pulses: [{ from: "c", to: "b", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**원본**이 있어야 **node 복사본**을 다시 만든다",
      narration: "계산 node가 사라지면 node 복사본도 함께 없어진다. 원본에서 다시 만들 수 있는 것만 여기에 둔다.",
      mentions: ["원본", "node 복사본", "계산 node"],
    },
    {
      label: "공유",
      title: "여럿이 같은 세대를 공개한다",
      subtitle: "공통으로 보이는 파일 tree",
      diagram: {
        nodes: [
          { id: "a", label: "worker들", role: "함께 씀", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "node 복사본", role: "다시 채움", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "원본", role: "version 보존", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "공동 tree", role: "같은 파일 이름", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "d" }],
        pulses: [{ from: "a", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**worker들**에게는 **공동 tree**가 필요하다",
      narration: "여러 worker들이 checkpoint 한 세대를 함께 공개하려면 공동 tree가 있어야 한다. 원본 보존은 key와 lifecycle이 더 중요한 다른 문제다.",
      mentions: ["worker들", "공동 tree", "원본"],
    },
    {
      label: "나눔",
      title: "계층 하나를 빠르게 만드는 문제가 아니다",
      subtitle: "잃어도 되는 범위를 정한다",
      diagram: {
        nodes: [
          { id: "a", label: "data", role: "잃어도 되나", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "node 복사본", role: "다시 만듦", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "원본", role: "오래 남김", x: C[1], y: R[1], tone: "store" },
          { id: "d", label: "공동 tree", role: "현재 상태", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "d" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**data**마다 잃어도 되는 범위가 다르다",
      narration: "data를 node 복사본, 공동 tree의 현재 상태, 오래 남길 원본으로 나누고 각각 어디까지 잃어도 되는지 정한다.",
      mentions: ["data", "node 복사본", "공동 tree", "원본"],
    },
  ],
};

export const STORAGE_LIVE_SHORT: ShortExplainerSpec = {
  id: "st-live",
  tag: "11장 저장",
  question: "무엇이 살아남아야 하나?",
  scenes: [
    {
      label: "dataset",
      title: "원본과 복사본은 수명이 다르다",
      subtitle: "node를 바꿔 끼운 뒤",
      diagram: {
        nodes: [
          { id: "a", label: "원본", role: "교체 뒤에도", x: C[0], y: R[0], tone: "store" },
          { id: "b", label: "읽기 복사본", role: "다시 채움", x: C[1], y: R[2], tone: "base" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["a"],
      },
      takeaway: "**원본**은 남고 **읽기 복사본**은 다시 채운다",
      narration: "dataset 원본은 학습 node를 바꾼 뒤에도 남아야 한다. 읽기 복사본은 사라져도 원본에서 다시 채운다.",
      mentions: ["원본", "읽기 복사본"],
    },
    {
      label: "shard",
      title: "checkpoint는 한 process로 안 끝난다",
      subtitle: "모든 rank와 목록",
      diagram: {
        nodes: [
          { id: "a", label: "원본", role: "교체 뒤에도", x: C[0], y: R[0], tone: "muted" },
          { id: "b", label: "읽기 복사본", role: "다시 채움", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "모든 shard", role: "rank마다", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "세대 목록", role: "전체 공개", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c", "d"],
      },
      takeaway: "**모든 shard** 뒤에 **세대 목록**이 온다",
      narration: "checkpoint는 모든 shard가 쓰이고 전체 세대를 가리키는 세대 목록이 공개돼야 한다.",
      mentions: ["모든 shard", "세대 목록"],
    },
    {
      label: "restart",
      title: "restart가 읽어야 완료다",
      subtitle: "공개만으로는 부족하다",
      diagram: {
        nodes: [
          { id: "a", label: "restart", role: "실제로 읽음", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "읽기 복사본", role: "다시 채움", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "모든 shard", role: "rank마다", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "세대 목록", role: "전체 공개", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "c", to: "d" }, { from: "d", to: "a" }],
        pulses: [{ from: "d", to: "a", kind: "payload" }],
        highlight: ["a"],
      },
      takeaway: "**restart**가 읽는 데까지가 checkpoint다",
      narration: "restart가 그 세대를 실제로 읽을 수 있어야 완성이다.",
      mentions: ["restart"],
    },
    {
      label: "두 시각",
      title: "두 시각을 따로 적는다",
      subtitle: "계산 재개와 저장 완료",
      diagram: {
        nodes: [
          { id: "a", label: "계산 재개", role: "먼저 온다", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "복구 가능", role: "저장이 끝남", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**계산 재개**와 **복구 가능**은 다른 시각이다",
      narration: "계산 재개 시각과 복구 가능 상태가 된 시각은 다르므로 따로 적는다.",
      mentions: ["계산 재개", "복구 가능"],
    },
  ],
};

export const STORAGE_NAME_SHORT: ShortExplainerSpec = {
  id: "st-name",
  tag: "11장 저장",
  question: "역할의 이름은?",
  scenes: [
    {
      label: "cache",
      title: "node 안의 복사본",
      subtitle: "다시 만들 수 있다",
      diagram: {
        nodes: [
          { id: "a", label: "읽기 복사", role: "node 안", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "NVMe cache", role: "local", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**읽기 복사**의 이름은 **NVMe cache**다",
      narration: "node 안에서 다시 만들 수 있는 읽기 복사는 local NVMe cache라고 부른다.",
      mentions: ["읽기 복사", "NVMe cache"],
    },
    {
      label: "공유",
      title: "여럿이 보는 file tree",
      subtitle: "shared 또는 parallel",
      diagram: {
        nodes: [
          { id: "a", label: "읽기 복사", role: "node 안", x: C[0], y: R[0], tone: "muted" },
          { id: "b", label: "NVMe cache", role: "local", x: C[1], y: R[0], tone: "muted" },
          { id: "d", label: "file tree", role: "여럿이 봄", x: C[0], y: R[1], tone: "base" },
          { id: "c", label: "shared FS", role: "parallel FS", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "d", to: "c" }],
        pulses: [{ from: "d", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**file tree**를 함께 보면 **shared FS**다",
      narration: "여러 client가 같은 file tree를 보는 계층이 shared FS, 곧 parallel filesystem이다.",
      mentions: ["file tree", "shared FS"],
    },
    {
      label: "object",
      title: "장기 원본은 key로 둔다",
      subtitle: "key와 version",
      diagram: {
        nodes: [
          { id: "a", label: "읽기 복사", role: "node 안", x: C[0], y: R[0], tone: "muted" },
          { id: "b", label: "NVMe cache", role: "local", x: C[1], y: R[0], tone: "muted" },
          { id: "d", label: "file tree", role: "여럿이 봄", x: C[0], y: R[1], tone: "muted" },
          { id: "c", label: "shared FS", role: "parallel FS", x: C[1], y: R[1], tone: "muted" },
          { id: "e", label: "장기 원본", role: "key·version", x: C[0], y: R[2], tone: "base" },
          { id: "f", label: "object", role: "storage", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "d", to: "c" }, { from: "e", to: "f" }],
        pulses: [{ from: "e", to: "f", kind: "request" }],
        highlight: ["f"],
      },
      takeaway: "**장기 원본**은 **object** storage에 둔다",
      narration: "key와 version으로 장기 원본을 두는 계층은 object storage다.",
      mentions: ["장기 원본", "object"],
    },
    {
      label: "메모리",
      title: "메모리와 지연에도 이름이 있다",
      subtitle: "cache 영향과 느린 끝",
      diagram: {
        nodes: [
          { id: "a", label: "OS의 보관", role: "file 내용", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "page cache", role: "memory", x: C[1], y: R[0], tone: "accent" },
          { id: "d", label: "cache 줄임", role: "buffer↔장치", x: C[0], y: R[1], tone: "base" },
          { id: "c", label: "direct I/O", role: "우회 시도", x: C[1], y: R[1], tone: "accent" },
          { id: "e", label: "느린 끝", role: "p99 같은 값", x: C[0], y: R[2], tone: "base" },
          { id: "f", label: "tail latency", role: "꼬리 지연", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "d", to: "c" }, { from: "e", to: "f" }],
        pulses: [{ from: "e", to: "f", kind: "request" }],
        highlight: ["b", "c", "f"],
      },
      takeaway: "**page cache**·**direct I/O**·**tail latency**",
      narration: "Linux가 file 내용을 붙들어 두는 곳이 page cache, 그 영향을 줄이는 방식이 direct I/O, 유난히 느린 끝부분이 tail latency다.",
      mentions: ["page cache", "direct I/O", "tail latency"],
    },
  ],
};

export const STORAGE_TRACE_SHORT: ShortExplainerSpec = {
  id: "st-path",
  tag: "11장 저장",
  question: "끝까지 어떻게 가나?",
  scenes: [
    {
      label: "read",
      title: "read는 GPU가 받을 때까지 간다",
      subtitle: "4MiB가 buffer를 거친다",
      diagram: {
        nodes: [
          { id: "a", label: "pread64", role: "4MiB", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "page cache", role: "miss면 아래", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "queue", role: "NVMe·원격", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "GPU batch", role: "decode·copy", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["d"],
      },
      takeaway: "**GPU batch**까지 가야 계산이 시작된다",
      narration: "pread64가 page cache를 놓치면 요청이 queue에 들어간다. 4MiB가 돌아와 decode와 copy까지 끝나야 GPU batch가 계산된다.",
      mentions: ["pread64", "page cache", "queue", "GPU batch"],
    },
    {
      label: "shard",
      title: "write는 임시 이름에서 시작한다",
      subtitle: "rank마다 한 shard",
      diagram: {
        nodes: [
          { id: "a", label: "임시 shard", role: "byte 쓰기", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "fsync", role: "완료 대기", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "rename", role: "최종 이름", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "rank 전부", role: "성공 확인", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**rank 전부**의 shard가 성공해야 한다",
      narration: "임시 shard에 byte를 쓰고 fsync로 기다린 뒤 rename으로 최종 이름을 준다. rank 전부가 성공해야 한다.",
      mentions: ["임시 shard", "fsync", "rename", "rank 전부"],
    },
    {
      label: "공개",
      title: "목록을 공개하고 restore한다",
      subtitle: "checksum을 통과한 세대만",
      diagram: {
        nodes: [
          { id: "a", label: "manifest", role: "전체 목록", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "restore", role: "checksum", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "complete", role: "세대 기록", x: C[1], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }],
        pulses: [{ from: "b", to: "c", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**complete**는 **restore** 뒤에 붙는다",
      narration: "global manifest를 공개한 다음 restore checksum을 통과한 세대만 complete로 적는다.",
      mentions: ["manifest", "restore", "complete"],
    },
    {
      label: "속도",
      title: "두 처리량 숫자는 따로 잰다",
      subtitle: "8TB와 128 GPU",
      diagram: {
        nodes: [
          { id: "a", label: "8TB÷120초", role: "66.7GB/s", x: C[0], y: R[0], tone: "accent" },
          { id: "b", label: "128 GPU", role: "200GB/s", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "같은 창?", role: "겹침 확인", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "더할 비용", role: "보호·메타", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c"],
      },
      takeaway: "**같은 창?**을 확인하고 비용을 더한다",
      narration: "8TB÷120초는 payload만 66.7GB/s이고, 128 GPU 지침의 200GB/s는 별개 기준이다. 같은 창? 곧 겹치는지 본 뒤 더할 비용인 network·metadata·보호를 얹는다.",
      mentions: ["8TB÷120초", "128 GPU", "같은 창?", "더할 비용"],
    },
  ],
};

export const STORAGE_POC_SHORT: ShortExplainerSpec = {
  id: "st-poc",
  tag: "11장 저장",
  question: "PoC에서 무엇을 묻나?",
  scenes: [
    {
      label: "범위",
      title: "공개된 것과 아닌 것을 가른다",
      subtitle: "interface는 알고 구현은 모른다",
      diagram: {
        nodes: [
          { id: "a", label: "공개 자료", role: "interface", x: C[0], y: R[0], tone: "store" },
          { id: "b", label: "미공개", role: "제품·성능", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**공개 자료**만으로 **미공개** 값은 못 정한다",
      narration: "공개 자료는 block·object·parallel filesystem이라는 interface를 알려 준다. 제품·보호 방식·처리량은 미공개라 물어야 한다.",
      mentions: ["공개 자료", "미공개"],
    },
    {
      label: "조건",
      title: "같은 조건에서 후보를 견준다",
      subtitle: "경로를 적고 manifest를 맞춘다",
      diagram: {
        nodes: [
          { id: "a", label: "공개 자료", role: "interface", x: C[0], y: R[0], tone: "muted" },
          { id: "b", label: "미공개", role: "제품·성능", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "경로 적기", role: "volume부터", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "같은 조건", role: "세 후보 비교", x: C[0], y: R[1], tone: "base" },
        ],
        edges: [{ from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c", "d"],
      },
      takeaway: "**경로 적기**와 **같은 조건**이 먼저다",
      narration: "VM의 volume부터 장치까지 경로 적기를 하고, 같은 조건에서 local·shared·object를 견준다.",
      mentions: ["경로 적기", "같은 조건"],
    },
    {
      label: "도구",
      title: "도구마다 보는 층이 다르다",
      subtitle: "마지막 판정은 실제 작업",
      diagram: {
        nodes: [
          { id: "a", label: "fio", role: "local block", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "IOR", role: "shared 파일", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "mdtest", role: "metadata", x: C[1], y: R[1], tone: "base" },
          { id: "d", label: "실제 replay", role: "마지막 판정", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["d"],
      },
      takeaway: "**실제 replay**가 마지막 판정을 내린다",
      narration: "fio, IOR, mdtest로 층을 나눠 보고, 실제 replay에서 data loader와 checkpoint restore를 확인한다.",
      mentions: ["fio", "IOR", "mdtest", "실제 replay"],
    },
    {
      label: "안정",
      title: "새 장치의 처음 값은 믿지 않는다",
      subtitle: "Steady State에서만 잰다",
      diagram: {
        nodes: [
          { id: "a", label: "FOB", role: "처음엔 높다", x: C[0], y: R[0], tone: "warn" },
          { id: "b", label: "미리 쓰기", role: "pre-condition", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "범위 20%", role: "다섯 라운드", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "직선 10%", role: "창 평균 대비", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c", "d"],
      },
      takeaway: "**범위 20%**와 **직선 10%**를 다 통과한다",
      narration: "FOB 장치의 처음 값은 높다. 미리 쓰기를 한 뒤 다섯 라운드 창이 범위 20%와 직선 10% 조건을 통과하면 잰다.",
      mentions: ["FOB", "미리 쓰기", "범위 20%", "직선 10%"],
    },
  ],
};

export const STORAGE_PASS_SHORT: ShortExplainerSpec = {
  id: "st-restore",
  tag: "11장 저장",
  question: "언제 채택하나?",
  scenes: [
    {
      label: "장애",
      title: "정상 상태 다음은 장애다",
      subtitle: "하나를 끊고 같은 작업을 한다",
      diagram: {
        nodes: [
          { id: "a", label: "정상 상태", role: "read·write", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "장애 주입", role: "drive·node", x: C[1], y: R[2], tone: "warn" },
        ],
        edges: [{ from: "a", to: "b" }],
        pulses: [{ from: "a", to: "b", kind: "request" }],
        highlight: ["b"],
      },
      takeaway: "**장애 주입** 뒤에도 같은 작업을 돌린다",
      narration: "정상 상태에서 read와 write를 돌린 다음 장애 주입으로 drive·storage node·network path 하나를 끊는다.",
      mentions: ["정상 상태", "장애 주입"],
    },
    {
      label: "restore",
      title: "rebuild 중에도 p99를 지킨다",
      subtitle: "마지막 세대를 실제로 읽는다",
      diagram: {
        nodes: [
          { id: "a", label: "정상 상태", role: "read·write", x: C[0], y: R[0], tone: "muted" },
          { id: "b", label: "장애 주입", role: "drive·node", x: C[1], y: R[0], tone: "muted" },
          { id: "c", label: "rebuild 중", role: "p99 유지", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "restore", role: "다른 node 수", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c", "d"],
      },
      takeaway: "**restore**까지 성공해야 합격이다",
      narration: "rebuild 중에도 foreground p99를 지키고, 마지막 complete checkpoint를 다른 node 수에서 restore한다.",
      mentions: ["rebuild 중", "restore"],
    },
    {
      label: "용량",
      title: "raw 2PB는 다 쓸 수 없다",
      subtitle: "EC와 여유를 뺀 값",
      diagram: {
        nodes: [
          { id: "a", label: "raw 2PB", role: "drive 합계", x: C[0], y: R[0], tone: "base" },
          { id: "b", label: "8+2 EC", role: "1.6PB", x: C[1], y: R[0], tone: "accent" },
          { id: "c", label: "20% 여유", role: "1.28PB", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "남은 공제", role: "snapshot 등", x: C[0], y: R[1], tone: "muted" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "b", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "payload" }],
        highlight: ["c"],
      },
      takeaway: "**raw 2PB**의 계획값은 **1.28PB**다",
      narration: "raw 2PB에 8+2 EC를 적용하면 1.6PB이고 20% 여유를 남기면 1.28PB다. 남은 공제는 snapshot·metadata 등이다.",
      mentions: ["raw 2PB", "8+2 EC", "20% 여유", "1.28PB", "남은 공제"],
    },
    {
      label: "재구축",
      title: "24TB를 누가 받느냐가 시간을 가른다",
      subtitle: "한 대와 105대",
      diagram: {
        nodes: [
          { id: "a", label: "drive 고장", role: "24TB 다시", x: C[0], y: R[0], tone: "warn" },
          { id: "b", label: "예비 1대", role: "약 27시간", x: C[1], y: R[0], tone: "base" },
          { id: "c", label: "105대 분산", role: "함께 씀", x: C[1], y: R[1], tone: "accent" },
          { id: "d", label: "PoC 숫자", role: "셋을 받음", x: C[0], y: R[1], tone: "store" },
        ],
        edges: [{ from: "a", to: "b" }, { from: "a", to: "c" }, { from: "c", to: "d" }],
        pulses: [{ from: "c", to: "d", kind: "request" }],
        highlight: ["c", "d"],
      },
      takeaway: "**105대 분산**은 **예비 1대**의 병목을 푼다",
      narration: "(가정) drive 고장 뒤 예비 1대가 24TB를 받으면 약 27시간이 든다. 105대 분산은 함께 받는다. PoC 숫자로는 재구축 시간, p99, usable 셋을 받는다.",
      mentions: ["drive 고장", "예비 1대", "105대 분산", "PoC 숫자"],
    },
  ],
};
