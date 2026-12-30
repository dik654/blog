// 장면 1 overview, 장면 2 pair-contract, 장면 3 projection, 장면 4 release, 장면 5 return-map
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = {"path": ["4권 만들기", "임베딩 검색", "대조 학습"], "origin": {"x": 66, "y": 80}} as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-contrast",
  tag: "대조 학습",
  question: "같다는 건 누가 정할까?",
  scenes: [
    {
      label: "개요",
      title: "기준 사진 한 장을 다른 사진 세 장과 비교한다",
      subtitle: "1절 · 당길 것과 밀 것",
      diagram: {
        nodes: [
          {"id": "req", "label": "기준 사진", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
          {"id": "pos", "label": "밝은 crop", "role": "같은 상품", "x": 158, "y": 2, "tone": "base"},
          {"id": "neg", "label": "SKU-77", "role": "다른 상품", "x": 158, "y": 76, "tone": "accent"},
          {"id": "unk", "label": "판매자 사진", "role": "중복 여부 모름", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "req", "to": "pos"}, {"from": "req", "to": "neg"}, {"from": "req", "to": "unk"}],
        pulses: [{ "from": "req", "to": "neg", "kind": "payload" as const }],
        highlight: ["neg"],
        zoom: ZOOM,
      },
      takeaway: "다른 상품인 **SKU-77**은 멀게 두고, 확인이 안 된 사진은 판단을 미룬다",
      narration: "SKU-42 정면 사진을 기준으로 삼는다. 같은 상품의 밝은 사진에서 잘라 낸 부분(밝은 crop)은 기준 사진과 가깝게, 다른 상품인 SKU-77은 멀게 둔다. 판매자 사진이 같은 상품인지 확인되지 않았다면 판단을 미룬다.",
      mentions: ["SKU-42 정면", "밝은 crop", "SKU-77", "판매자 사진"],
    },
    {
      label: "관계 기록",
      title: "무엇을 보존하는지까지 적어 둔다",
      subtitle: "2절 · 업무상 관계",
      diagram: {
        nodes: [
          {"id": "req", "label": "기준 사진", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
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
          {"id": "req", "label": "기준 사진", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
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
          {"id": "req", "label": "기준 사진", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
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
      label: "기록",
      title: "사진을 짝지은 근거와 학습에 쓸 표현을 남긴다",
      subtitle: "5절 · 관계, 불변성, 표현",
      diagram: {
        nodes: [
          {"id": "req", "label": "기준 사진", "role": "SKU-42 정면", "x": 2, "y": 2, "tone": "base"},
          {"id": "unk", "label": "판매자 사진", "role": "중복 여부 모름", "x": 2, "y": 76, "tone": "muted"},
          {"id": "rec", "label": "pair 기록", "role": "근거와 변환", "x": 2, "y": 150, "tone": "base"},
          {"id": "nxt", "label": "다음 objective", "role": "관계 형식별", "x": 2, "y": 224, "tone": "base"},
          {"id": "ret", "label": "관계·표현", "role": "학습 기록", "x": 158, "y": 224, "tone": "accent"},
        ],
        edges: [{"from": "req", "to": "unk"}, {"from": "unk", "to": "rec"}, {"from": "rec", "to": "nxt"}, {"from": "nxt", "to": "ret"}],
        pulses: [{ "from": "nxt", "to": "ret", "kind": "payload" as const }],
        highlight: ["ret"],
        zoom: ZOOM,
      },
      takeaway: "**학습 기록**에는 사진의 관계와 변환 조건, 사용할 표현을 남긴다",
      narration: "사진 두 장의 관계를 정한 근거를 적고, 사진을 변환해도 그 관계가 유지되는지 반례로 확인한다. 인코더가 만든 h와 손실을 계산할 때 비교하는 z를 구분하고 실제 검색에 어느 표현을 쓸지도 기록한다.",
      mentions: ["학습 기록", "관계", "표현"],
    },
  ],
};
