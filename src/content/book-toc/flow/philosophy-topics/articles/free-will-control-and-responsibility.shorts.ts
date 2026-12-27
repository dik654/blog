// 장면 1 overview, 2 black-box, 3 case, 4 picture, 5 need, 6 names, 7 mechanism, 8 source, 9 comparison, 10 limits
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: philosophy-topics/free-will-control-and-responsibility(2권 1부 1장 1.2절).
 * 장 층(chapter:ph-identity)의 "선택의 자유" 칸(222,99)을 확대한 그림이다. 장 그림에서는 "문을 연 세 사람 → 스스로 고른 범위"가 오간다.
 * 주인공 "주장 한 줄"(왼쪽 위, accent)은 장 그림과 같고, 둘째 줄만 절마다 지금 따질 주장으로 바뀐다.
 * 창고 사례와 100점 표는 글의 가정이다. 8번 장면의 창고 적용은 원문이 아니라 이 글의 적용이다.
 */
const ZOOM = { path: ["2권 주제와 전통", "같음과 책임", "선택의 자유"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CLAIM = (role: string) => N("req", "주장 한 줄", role, C[0], R[0], "accent");
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });
type Box = [label: string, role: string, tone?: Tone];

/** 주장에서 시작해 오른쪽 → 아래 → 왼쪽으로 한 칸씩 따라가는 배치. 분홍 원은 마지막 선을 지난다. */
function path(claim: string, a: Box, b: Box, c?: Box) {
  const nodes = [CLAIM(claim), N("a", a[0], a[1], C[1], R[0], a[2]), N("b", b[0], b[1], C[1], R[1], b[2])];
  if (c) nodes.push(N("c", c[0], c[1], C[0], R[1], c[2]));
  return {
    nodes,
    edges: [{ from: "req", to: "a" }, { from: "a", to: "b" }, ...(c ? [{ from: "b", to: "c" }] : [])],
    pulses: [c ? ask("b", "c") : ask("a", "b")],
    zoom: ZOOM,
    highlight: c ? ["b", "c"] : ["a", "b"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-freewill",
  tag: "선택의 자유",
  question: "문만 열면 다 책임질까?",
  scenes: [
    {
      label: "세 사정",
      title: "같은 몸짓인데 책임 판단은 다르다",
      subtitle: "1절 · (가정) 창고 문과 도난",
      diagram: path("직원의 책임?", ["돈을 받음", "문을 엶"], ["위협받음", "문을 엶"], ["고장 착각", "문을 엶"]),
      takeaway: "**돈을 받음**, **위협받음**, **고장 착각**은 몸짓만 같다",
      narration: "직원이 창고 문을 열어 물건이 도난당했다고 하자. 돈을 받음, 위협받음, 고장 착각은 움직임이 같아도 책임 판단이 다르다.",
      mentions: ["돈을 받음", "위협받음", "고장 착각"],
    },
    {
      label: "네 단계",
      title: "책임 판단을 네 단계로 펼친다",
      subtitle: "2절 · 판단은 마지막",
      diagram: path("문 열기까지", ["선택지·정보", "행동하기 전"], ["이유 비교", "욕구·믿음"], ["강제·장애", "끼어드는 조건"]),
      takeaway: "**선택지·정보**, **이유 비교**, **강제·장애**를 본 뒤 책임을 묻는다",
      narration: "행동 앞에는 선택지·정보가 있고 행위자는 이유 비교를 한다. 강제·장애가 어떻게 끼어드는지 본 다음에야 책임을 판단한다.",
      mentions: ["선택지·정보", "이유 비교", "강제·장애"],
    },
    {
      label: "100 나누기",
      title: "통제 조건 100을 넷으로 나눠 본다",
      subtitle: "3절 · (가정) 설명용 표",
      diagram: path("네 조건은?", ["정보 25", "대안 25"], ["이유 반응 25", "강제 없음 25"], ["위협받은 직원", "끝 조건 붕괴", "warn"]),
      takeaway: "**위협받은 직원**은 **강제 없음**이 크게 무너진다",
      narration: "(가정) 정보 25, 대안 25, 이유 반응 25, 강제 없음 25로 나눈다. 위협받은 직원은 마지막 조건이 크게 무너진다. 실제 책임 점수는 아니다.",
      mentions: ["정보 25", "대안 25", "이유 반응 25", "강제 없음 25", "위협받은 직원"],
    },
    {
      label: "원인과 강제",
      title: "원인이 있다고 강제는 아니다",
      subtitle: "4절 · 두 물음을 가른다",
      diagram: path("원인=강제?", ["결정론", "뒤가 정해짐"], ["강제", "이유를 꺾음"], ["입장 둘", "양립·비양립", "muted"]),
      takeaway: "**결정론**과 **강제**는 서로 다른 물음이다",
      narration: "결정론은 세계 상태와 법칙이 뒤를 정한다는 주장이고, 강제는 위협이나 힘으로 이유를 꺾는 관계다. 둘을 가른 뒤에야 입장 둘이 부딪치는 곳이 보인다.",
      mentions: ["결정론", "강제", "입장 둘"],
    },
    {
      label: "통제의 쓸모",
      title: "전부 비난도 전부 면책도 곤란하다",
      subtitle: "5절 · 왜 통제를 요구할까",
      diagram: path("왜 통제?", ["전부 비난", "공정성 잃음", "warn"], ["전부 면책", "차이 설명 곤란", "warn"], ["어떤 통제?", "책임의 받침", "accent"]),
      takeaway: "**전부 비난**과 **전부 면책** 사이에서 **어떤 통제?**를 묻는다",
      narration: "통제 밖까지 전부 비난하면 공정성을 잃고, 원인이 있다고 전부 면책하면 숙고와 교육의 차이를 설명하기 어렵다. 그래서 어떤 통제?가 책임을 받치는지 묻는다.",
      mentions: ["전부 비난", "전부 면책", "어떤 통제?"],
    },
    {
      label: "세 이름",
      title: "통제의 후보를 셋으로 부른다",
      subtitle: "6절 · 서로 다른 개념",
      diagram: path("무슨 통제?", ["대안 가능성", "다르게 할까"], ["행위의 원천", "내 가치에서"], ["책임 통제", "이해·반응·조절"]),
      takeaway: "**대안 가능성**과 **행위의 원천**은 개념이 다르다",
      narration: "대안 가능성은 다르게 할 수 있었는지를, 행위의 원천은 내 가치에서 나왔는지를 묻는다. 책임 통제는 이해하고 반응하고 조절하는 능력이다.",
      mentions: ["대안 가능성", "행위의 원천", "책임 통제"],
    },
    {
      label: "세 사람",
      title: "책임은 문고리 앞 단계에서 갈린다",
      subtitle: "7절 · (가정) 창고의 세 사람",
      diagram: path("셋의 차이?", ["계획한 사람", "위협 없음"], ["위협받은 이", "거부 비용↑"], ["수면보행자", "조절 못 함", "warn"]),
      takeaway: "**계획한 사람**, **위협받은 이**, **수면보행자**는 앞 단계가 다르다",
      narration: "계획한 사람은 알고 견주고 움직였고, 위협받은 이는 거부 비용이 커졌고, 수면보행자는 스스로 조절하지 못했다.",
      mentions: ["계획한 사람", "위협받은 이", "수면보행자"],
    },
    {
      label: "원전",
      title: "달린 것을 가르는 말은 증명이 아니다",
      subtitle: "8절 · 『엥케이리디온』",
      diagram: path("달린 것은?", ["내게 달림", "판단·욕구·혐오"], ["다 안 달림", "몸·평판·지위"], ["자유 증명", "아니다", "warn"]),
      takeaway: "**내게 달림**의 구분은 **자유 증명**이 아니다",
      narration: "에픽테토스는 내게 달림과 다 안 달림을 가른다. 판단과 대응에 힘을 쓰라는 지침이며, 자유 증명으로 읽지는 않는다.",
      mentions: ["내게 달림", "다 안 달림", "자유 증명"],
    },
    {
      label: "프랑크푸르트",
      title: "달리 못 해도 책임이 남을까",
      subtitle: "9절 · 감시 장치 사례",
      diagram: path("달리 못 해도?", ["감시 장치", "개입 안 함"], ["자기 이유", "계획대로 엶"], ["PAP", "도전받는 원칙", "warn"]),
      takeaway: "**자기 이유**로 열었다면 **PAP**가 도전받는다",
      narration: "감시 장치는 끝까지 끼어들지 않았고 그는 자기 이유로 문을 열었다. 다르게 할 수 있어야 책임이 있다는 PAP가 도전받는다. 논쟁이 끝난 것은 아니다.",
      mentions: ["감시 장치", "자기 이유", "PAP"],
    },
    {
      label: "오해 둘",
      title: "무작위도 느낌도 혼자서는 모자란다",
      subtitle: "10절 · 함께 놓고 본다",
      diagram: path("무엇이 증명?", ["무작위 사건", "통제는 별개", "warn"], ["자유의 느낌", "자료일 뿐"], ["함께 보기", "강제·통제 기록", "accent"]),
      takeaway: "**무작위 사건**과 **자유의 느낌**만으로는 증명이 안 된다",
      narration: "무작위 사건이 통제를 늘리는지는 따로 따져야 하고 자유의 느낌은 자료일 뿐이다. 이유 반응·대안·강제를 함께 보기가 필요하다.",
      mentions: ["무작위 사건", "자유의 느낌", "함께 보기"],
    },
  ],
};
