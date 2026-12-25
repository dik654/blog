import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(1절)와 captions(4절). 숫자는 ../../image-lora-dataset-and-captions.tsx 머리 주석의 공유 숫자(모두 가정): 컵 사진 20장.
 */
const PHOTO: ShortNode = { id: "photo", label: "컵 사진", role: "20장", x: C[0], y: R[0], tone: "store" };
const DESK: ShortNode = { id: "desk", label: "같은 책상", role: "모두 똑같다", x: C[1], y: R[0], tone: "warn" };
const TRAIN: ShortNode = { id: "train", label: "학습", role: "LoRA", x: C[0], y: R[1] };
const OUT: ShortNode = { id: "out", label: "결과 그림", role: "책상이 붙음", x: C[0], y: R[2], tone: "warn" };
const CAP: ShortNode = { id: "cap", label: "캡션", role: "책상을 적음", x: C[1], y: R[1], tone: "accent" };
const NEW: ShortNode = { id: "new", label: "새 문장", role: "배경을 바꿈", x: C[1], y: R[2] };
const GRID: ShortNode = { id: "grid", label: "검증 격자", role: "시드 고정", x: C[1], y: R[3], tone: "store" };

export const IMAGE_CAPTION_SHORT: ShortExplainerSpec = {
  id: "img-caption",
  tag: "이미지 LoRA · 자료",
  question: "컵을 가르쳤는데 왜 책상까지 따라올까?",
  scenes: [
    {
      label: "사진",
      title: "컵 사진 20장은 전부 같은 책상 위입니다",
      subtitle: "컵만 찍힌 것이 아니라 책상도 같이 찍혔습니다",
      diagram: {
        nodes: [PHOTO, DESK],
        edges: [{ from: "desk", to: "photo", dir: "none" }],
        marks: [{ x: 144, y: 118, text: "컵과 책상이 함께 찍힘", anchor: "middle" }],
        highlight: ["photo", "desk"],
      },
      takeaway: "사진마다 컵과 **책상**이 같이 찍혔습니다",
      narration: "도자기 컵 사진 스무 장을 모두 같은 책상에서 찍었습니다. 컵만 찍은 것 같아도 사진에는 같은 책상이 함께 들어 있습니다.",
      mentions: ["컵 사진", "같은 책상"],
    },
    {
      label: "학습",
      title: "캡션 없이 학습시킵니다",
      subtitle: "사진 속 모든 것이 컵에 한꺼번에 묶입니다",
      diagram: {
        nodes: [PHOTO, DESK, TRAIN],
        edges: [{ from: "photo", to: "train", label: "그대로" }],
        pulses: [{ from: "photo", to: "train", kind: "payload" }],
        highlight: ["train"],
      },
      takeaway: "무엇을 배울지 가리지 않고 **전부** 배웁니다",
      narration: "글 없이 사진만 학습에 넣으면 모델은 컵과 책상을 가려내지 못하고 사진에 찍힌 것 전체를 한 덩어리로 배웁니다.",
      mentions: ["학습"],
    },
    {
      label: "결과",
      title: "어떤 프롬프트에도 책상이 따라옵니다",
      subtitle: "바닷가의 컵을 그려도 발밑은 나무 책상입니다",
      diagram: {
        nodes: [PHOTO, DESK, TRAIN, OUT],
        edges: [
          { from: "photo", to: "train", dir: "none" },
          { from: "train", to: "out", label: "책상까지" },
        ],
        pulses: [{ from: "train", to: "out", kind: "payload" }],
        highlight: ["out"],
      },
      takeaway: "컵을 부르면 **책상**도 같이 나옵니다",
      narration: "학습이 끝난 뒤 바닷가의 컵을 그려 달라고 해도 결과 그림에는 책상이 붙어 나옵니다. 컵과 책상이 한 덩어리로 묶였기 때문입니다.",
      mentions: ["결과 그림"],
    },
    {
      label: "캡션",
      title: "바뀔 수 있어야 하는 것은 캡션에 적습니다",
      subtitle: "책상, 빛, 각도를 글로 써 주면 컵과 따로 놉니다",
      diagram: {
        nodes: [PHOTO, DESK, TRAIN, OUT, CAP],
        edges: [
          { from: "photo", to: "train", dir: "none" },
          { from: "train", to: "out", dir: "none" },
          { from: "cap", to: "train" },
        ],
        pulses: [{ from: "cap", to: "train", kind: "payload" }],
        highlight: ["cap"],
      },
      takeaway: "적은 것은 **분리**되고 적지 않은 것은 컵에 붙습니다",
      narration: "사진마다 책상과 빛과 각도를 적은 캡션을 붙이면, 적은 것은 컵과 따로 놀고 적지 않은 컵의 모양이 이름에 묶입니다.",
      mentions: ["캡션"],
    },
    {
      label: "바꾸기",
      title: "프롬프트의 배경을 바꾸면 그림이 따라 바뀝니다",
      subtitle: "책상 자리에 바닷가를 적어 봅니다",
      diagram: {
        nodes: [PHOTO, DESK, TRAIN, OUT, CAP, NEW],
        edges: [
          { from: "photo", to: "train", dir: "none" },
          { from: "cap", to: "train", dir: "none" },
          { from: "new", to: "out" },
        ],
        pulses: [{ from: "new", to: "out", kind: "request" }],
        highlight: ["new"],
      },
      takeaway: "문장의 배경을 바꾸면 **배경이 바뀝니다**",
      narration: "새 문장에서 책상 대신 바닷가를 적으면 결과 그림의 배경이 바닷가로 바뀌고 컵은 그대로 나옵니다.",
      mentions: ["새 문장"],
    },
    {
      label: "격자",
      title: "고정 시드 격자로 전과 후를 나란히 봅니다",
      subtitle: "같은 문장과 같은 시드로 스텝마다 뽑습니다",
      diagram: {
        nodes: [PHOTO, DESK, TRAIN, OUT, CAP, NEW, GRID],
        edges: [
          { from: "photo", to: "train", dir: "none" },
          { from: "cap", to: "train", dir: "none" },
          { from: "new", to: "out", dir: "none" },
          { from: "new", to: "grid", label: "같은 문장" },
        ],
        pulses: [{ from: "new", to: "grid", kind: "payload" }],
        highlight: ["grid"],
      },
      takeaway: "캡션에 적은 것은 바뀌고, 적지 않은 것은 **컵에 붙는다**",
      narration: "문장 몇 개와 시드를 고정해 두고 학습 중간마다 같은 그림을 뽑아 검증 격자로 늘어놓으면 책상이 따라오는지와 컵이 보존되는지를 한눈에 봅니다.",
      mentions: ["검증 격자"],
    },
  ],
};
