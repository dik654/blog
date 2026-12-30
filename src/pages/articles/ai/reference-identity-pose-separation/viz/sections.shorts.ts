import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { branchSteps } from "../../shared/branchShortSteps.ts";

/** 본문 대응: #reference-coupling — 참조 조건만 껐다 켜는 제거 실험. */
export const REF_COUPLING: ShortExplainerSpec = {
  id: "ref-coupling",
  tag: "제거 실험",
  question: "무엇이 자세를 잡나?",
  scenes: branchSteps([
    {
      label: "조건",
      title: "참조를 조건에 이으면 인물이 유지된다",
      subtitle: "자세도 함께 들어감",
      add: [["ref", "참조 조건", "인물+자세", 0, 0], ["gen", "생성", "측면 요청", 1, 1]],
      link: [["ref", "gen"]],
      focus: ["ref"],
      takeaway: "**참조 조건**에는 자세도 실린다",
      narration: "참조 조건은 완전한 노이즈에서 시작해도 인물을 유지한다.",
    },
    {
      label: "끄기",
      title: "참조만 끄고 같은 요청을 돌린다",
      subtitle: "다른 것은 고정",
      add: [["off", "참조 끄기", "한 쌍 실행", 0, 1]],
      link: [["off", "gen"]],
      focus: ["off"],
      takeaway: "**참조 끄기**로 자세가 풀리는지 본다",
      narration: "참조 끄기 실행과 켠 실행을 같은 시드로 견준다.",
    },
    {
      label: "기록",
      title: "몸·머리 각도와 유사도, 변동을 적는다",
      subtitle: "시드 변동 먼저",
      add: [["rec", "세 지표", "각도·유사도", 1, 0, "store"]],
      link: [["gen", "rec"]],
      focus: ["rec"],
      takeaway: "**세 지표**의 변화가 변동보다 커야 한다",
      narration: "세 지표를 기록하고, 참조 없는 대조군도 둔다.",
    },
  ]),
};

/** 본문 대응: #attention-injection — 분리된 어텐션, 세기와 구간의 격자. */
export const REF_ATTENTION: ShortExplainerSpec = {
  id: "ref-attention",
  tag: "어텐션 주입",
  question: "언제 얼마나 넣나?",
  scenes: branchSteps([
    {
      label: "경로",
      title: "이미지 특징을 별도 어텐션에 넣는다",
      subtitle: "IP-Adapter",
      add: [["feat", "참조 특징", "픽셀 아님", 0, 0], ["att", "분리 어텐션", "텍스트와 함께", 1, 1]],
      link: [["feat", "att"]],
      focus: ["att"],
      takeaway: "**분리 어텐션**은 텍스트 조건을 남긴다",
      narration: "참조 특징을 분리 어텐션에 넣으면 자세가 덜 끌려올 수 있다.",
    },
    {
      label: "손잡이",
      title: "세기와 적용 구간을 하나씩 훑는다",
      subtitle: "한쪽 고정",
      add: [["power", "세기", "얼마나", 0, 1], ["span", "적용 구간", "어디서", 1, 0]],
      link: [["power", "att"], ["span", "att"]],
      focus: ["power", "span"],
      takeaway: "**세기**와 **적용 구간**을 한 번에 바꾸지 않는다",
      narration: "세기를 고정하면 적용 구간을 훑고, 그 반대도 한다.",
    },
    {
      label: "양방향",
      title: "앞에만과 뒤에만을 모두 돌린다",
      subtitle: "각도와 유사도",
      add: [["both", "같은 표", "두 지표", 0, 2, "store"]],
      link: [["power", "both"]],
      focus: ["both"],
      takeaway: "**같은 표**에서 얻고 잃는 관계를 읽는다",
      narration: "회전 각도와 정체성 유사도를 같은 표에 둔다.",
    },
  ]),
};

/** 본문 대응: #three-signals — 역할 분담과 제거 조건 4개. */
export const REF_THREE: ShortExplainerSpec = {
  id: "ref-three",
  tag: "세 신호",
  question: "누가 무엇을 맡나?",
  scenes: branchSteps([
    {
      label: "덜기",
      title: "겸직하는 신호의 일을 덜어 낸다",
      subtitle: "자세·방향",
      add: [["pose", "관절 좌표", "몸의 배치", 0, 0], ["view", "시점 문구", "향하는 방향", 1, 1]],
      focus: ["pose", "view"],
      takeaway: "**관절 좌표**에서 방향 일을 뺀다",
      narration: "관절 좌표는 배치만, 시점 문구는 방향을 맡는다.",
    },
    {
      label: "정체",
      title: "정체성은 어텐션 주입이 맡는다",
      subtitle: "경로가 다름",
      add: [["att", "어텐션 주입", "누구인지", 0, 1]],
      focus: ["att"],
      takeaway: "**어텐션 주입**은 기하를 건드리지 않는다",
      narration: "어텐션 주입이 더해지면 세 경로가 원리상 겹치지 않는다.",
    },
    {
      label: "빼 보기",
      title: "전체와 하나씩 뺀 네 조건을 돌린다",
      subtitle: "1,600장은 가정",
      add: [["abl", "네 조건", "1,600장", 1, 0, "store"]],
      link: [["att", "abl"], ["view", "abl"]],
      focus: ["abl"],
      takeaway: "**네 조건**으로 신호마다의 몫을 본다",
      narration: "네 조건에 400장씩이면 1,600장이다. 수는 모두 가정이다.",
    },
  ]),
};

/** 본문 대응: #separation-gate — 끄고 나서 결론. */
export const REF_GATE: ShortExplainerSpec = {
  id: "ref-gate",
  tag: "겸직 점검",
  question: "원인을 잘 찾았나?",
  scenes: branchSteps([
    {
      label: "의심",
      title: "의심하는 신호를 완전히 끈다",
      subtitle: "쌍 비교",
      add: [["sus", "의심 신호", "끄고 비교", 0, 0], ["rule", "실험 규칙", "네 가지", 1, 1]],
      focus: ["sus"],
      takeaway: "**의심 신호**를 끈 쌍으로 가른다",
      narration: "문구를 다듬기 전에 의심 신호부터 끈다.",
    },
    {
      label: "규칙",
      title: "하나만 바꾸고 시드 변동을 먼저 안다",
      subtitle: "실험 네 규칙",
            link: [["sus", "rule"]],
      focus: ["rule"],
      takeaway: "**실험 규칙**에 따라 세기를 반대 방향으로도 바꿔 본다",
      narration: "실험 규칙은 네 가지다. 격리 결과를 실제 한계로 읽지 않는 것도 포함된다.",
    },
    {
      label: "범위",
      title: "논문은 초록만 읽었다",
      subtitle: "확인 못한 것",
      add: [["scope", "근거 범위", "초록만", 0, 1, "warn"]],
      focus: ["scope"],
      takeaway: "**근거 범위** 밖은 가설로 둔다",
      narration: "근거 범위는 초록이다. 자세 묶임과 정면 편향 등은 가설이다.",
    },
  ]),
};
