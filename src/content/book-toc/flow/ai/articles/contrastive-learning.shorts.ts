// 장면 1 overview, 장면 2 pair-contract, 장면 3 projection, 장면 4 release, 장면 5 return-map
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = {"path": ["4권 만들기", "임베딩 검색", "대조 학습"], "origin": {"x": 222, "y": 99}} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-contrast",
  tag: "대조 학습",
  question: "같다는 건 누가 정할까?",
  scenes: [
    {
      label: "개요",
      title: "사진 세 장의 관계가 서로 다르다",
      subtitle: "1절 · 당길 것과 밀 것",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
          {"id": "pos", "label": "밝은 crop", "role": "같은 상품", "x": 158, "y": 2, "tone": "base"},
          {"id": "neg", "label": "SKU-77", "role": "다른 상품", "x": 158, "y": 76, "tone": "accent"},
          {"id": "unk", "label": "판매자 사진", "role": "중복 여부 모름", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "req", "to": "pos"}, {"from": "req", "to": "neg"}, {"from": "req", "to": "unk"}],
        pulses: [{ "from": "req", "to": "neg", "kind": "payload" as const }],
        highlight: ["neg"],
        zoom: ZOOM,
      },
      takeaway: "**SKU-77**은 밀고, 모르는 사진은 판단을 미룬다",
      narration: "요청 하나가 SKU-42 정면 사진이다. 밝게 찍은 밝은 crop은 가까워져야 하고 SKU-77은 멀어져야 하며, 중복이 확인되지 않은 판매자 사진은 아직 모른다.",
      mentions: ["요청 하나", "SKU-42 정면", "밝은 crop", "SKU-77", "판매자 사진"],
    },
    {
      label: "관계 기록",
      title: "무엇을 보존하는지까지 적어 둔다",
      subtitle: "2절 · 업무상 관계",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
          {"id": "pos", "label": "밝은 crop", "role": "같은 상품", "x": 158, "y": 2, "tone": "base"},
          {"id": "neg", "label": "SKU-77", "role": "다른 상품", "x": 158, "y": 76, "tone": "base"},
          {"id": "unk", "label": "판매자 사진", "role": "중복 여부 모름", "x": 2, "y": 76, "tone": "base"},
          {"id": "rec", "label": "pair 기록", "role": "근거와 변환", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "pos"}, {"from": "req", "to": "neg"}, {"from": "req", "to": "unk"}, {"from": "unk", "to": "rec"}],
        pulses: [{ "from": "unk", "to": "rec", "kind": "payload" as const }],
        highlight: ["rec"],
        zoom: ZOOM,
      },
      takeaway: "**pair 기록**이 있어야 잘못 묶은 쌍을 되돌린다",
      narration: "색 변화가 무시해도 되는 것인지는 업무가 정한다. 그래서 pair 기록에 두 sample과 판단 근거, target, 변환 버전을 남기고, 근거가 없으면 unknown으로 둔다.",
      mentions: ["pair 기록"],
    },
    {
      label: "projection",
      title: "재사용할 h와 채점할 z를 나눈다",
      subtitle: "3절 · 길이 1인 vector",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
          {"id": "pos", "label": "밝은 crop", "role": "같은 상품", "x": 158, "y": 2, "tone": "base"},
          {"id": "unk", "label": "판매자 사진", "role": "중복 여부 모름", "x": 2, "y": 76, "tone": "muted"},
          {"id": "rec", "label": "pair 기록", "role": "근거와 변환", "x": 2, "y": 150, "tone": "base"},
          {"id": "h", "label": "표현 h", "role": "다시 쓸 값", "x": 158, "y": 150, "tone": "base"},
          {"id": "z", "label": "z (0.6,0.8)", "role": "길이 1", "x": 158, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "pos"}, {"from": "req", "to": "unk"}, {"from": "unk", "to": "rec"}, {"from": "rec", "to": "h"}, {"from": "h", "to": "z"}],
        pulses: [{ "from": "h", "to": "z", "kind": "payload" as const }],
        highlight: ["z"],
        zoom: ZOOM,
      },
      takeaway: "**표현 h**는 다시 쓰고 z는 거리 채점에 쓴다",
      narration: "두 사진을 같은 encoder에 넣으면 표현 h가 나온다. projection head가 옮긴 (3,4)를 길이 5로 나누면 z (0.6,0.8)이 되어 방향만 견준다.",
      mentions: ["표현 h", "z (0.6,0.8)"],
    },
    {
      label: "다음 선택",
      title: "관계의 모양이 loss를 고른다",
      subtitle: "4절 · pair, triplet, label",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
          {"id": "pos", "label": "밝은 crop", "role": "같은 상품", "x": 158, "y": 2, "tone": "base"},
          {"id": "unk", "label": "판매자 사진", "role": "중복 여부 모름", "x": 2, "y": 76, "tone": "muted"},
          {"id": "rec", "label": "pair 기록", "role": "근거와 변환", "x": 2, "y": 150, "tone": "base"},
          {"id": "h", "label": "표현 h", "role": "다시 쓸 값", "x": 158, "y": 150, "tone": "base"},
          {"id": "nxt", "label": "다음 objective", "role": "관계 형식별", "x": 2, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "pos"}, {"from": "req", "to": "unk"}, {"from": "unk", "to": "rec"}, {"from": "rec", "to": "h"}, {"from": "rec", "to": "nxt"}],
        pulses: [{ "from": "rec", "to": "nxt", "kind": "payload" as const }],
        highlight: ["nxt"],
        zoom: ZOOM,
      },
      takeaway: "**다음 objective**는 관계를 확인한 뒤에 고른다",
      narration: "pair 기록이 틀렸으면 loss를 바꿔도 틀린 뜻을 더 정교하게 배운다. 두 view, 세 점, class label 가운데 관계 모양에 맞는 다음 objective를 고른다.",
      mentions: ["pair 기록", "다음 objective"],
    },
    {
      label: "지도",
      title: "관계, 불변성, 표현으로 닫는다",
      subtitle: "5절 · 부모 지도",
      diagram: {
        nodes: [
          {"id": "req", "label": "요청 하나", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
          {"id": "unk", "label": "판매자 사진", "role": "중복 여부 모름", "x": 2, "y": 76, "tone": "muted"},
          {"id": "rec", "label": "pair 기록", "role": "근거와 변환", "x": 2, "y": 150, "tone": "base"},
          {"id": "nxt", "label": "다음 objective", "role": "관계 형식별", "x": 2, "y": 224, "tone": "base"},
          {"id": "ret", "label": "관계·표현", "role": "지도에 되돌림", "x": 158, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "unk"}, {"from": "unk", "to": "rec"}, {"from": "rec", "to": "nxt"}, {"from": "nxt", "to": "ret"}],
        pulses: [{ "from": "nxt", "to": "ret", "kind": "payload" as const }],
        highlight: ["ret"],
        zoom: ZOOM,
      },
      takeaway: "**지도에 되돌림**은 세 근거를 남기는 일이다",
      narration: "관계·표현을 지도에 적는다. 업무상 관계의 근거, 변환을 견디는지 본 반례, h에서 z까지의 handoff가 pair 기록과 함께 남아야 한다.",
      mentions: ["pair 기록", "관계·표현", "지도에 되돌림"],
    },
  ],
};
