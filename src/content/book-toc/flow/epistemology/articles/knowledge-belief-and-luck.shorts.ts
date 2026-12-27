// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need,
// 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: epistemology/knowledge-belief-and-luck. 장 그림 ph-inference의 "우연한 정답" 칸(222,99)을 확대한다.
 * 주인공은 C0·R0의 ‘주장 한 줄’이고, 둘째 줄에 그 절에서 따지는 주장을 쓴다.
 * 숫자와 사례는 모두 본문 값이다(멈춘 시계의 12시·4시, 열 개, 11:59와 12:01, 게티어의 f와 브라운).
 */
const ZOOM = { path: ["1권 기초", "추론과 지식", "우연한 정답"], origin: { x: 222, y: 99 } } as const;
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const CLAIM = (role: string) => N("claim", "주장 한 줄", role, C[0], R[0], "accent");
const D = (nodes: ShortNode[], rest: Omit<ShortDiagram, "nodes" | "zoom">): ShortDiagram => ({ nodes, zoom: ZOOM, ...rest });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ph-kbl",
  tag: "우연한 정답",
  question: "맞혔으면 안 것일까?",
  scenes: [
    {
      label: "맞힌 답",
      title: "멈춘 시계를 보고도 시각은 맞았다",
      subtitle: "1절 · 정답과 지식",
      diagram: D(
        [CLAIM("지금 12시다"), N("hand", "시계 바늘", "어제 12시", C[1], R[0], "warn"), N("fact", "실제 시각", "12시", C[1], R[1], "store")],
        { edges: [{ from: "hand", to: "claim" }], pulses: [{ from: "hand", to: "claim", kind: "request" }], highlight: ["hand", "fact"] },
      ),
      takeaway: "**실제 시각**과 맞아도 안 것인지는 따로 묻는다",
      narration: "길을 나서며 본 시계 바늘이 12시였고 실제 시각도 12시였다. 그런데 그 시계는 어제 12시에 멈춰 있었다. 정답을 맞혔다는 것만으로 시간을 알았다고 말하기는 어렵다.",
      mentions: ["실제 시각", "시계 바늘"],
    },
    {
      label: "네 부분",
      title: "판단을 네 부분으로 나눠 놓는다",
      subtitle: "2절 · 믿음·사실·근거·경로",
      diagram: D(
        [CLAIM("믿은 문장"), N("hand", "시계 바늘", "근거", C[1], R[0]), N("fact", "실제 시각", "바깥 사실", C[1], R[1], "store"), N("path", "닿은 경로", "이어졌나?", C[0], R[1], "accent")],
        { edges: [{ from: "hand", to: "claim" }, { from: "fact", to: "path", dashed: true }], pulses: [{ from: "hand", to: "claim", kind: "request" }], highlight: ["path"] },
      ),
      takeaway: "셋이 다 있어도 **닿은 경로**는 따로 확인한다",
      narration: "믿음은 머릿속 상태이고 실제 시각은 바깥 사실이며 시계 바늘은 근거다. 여기에 근거가 사실에 닿은 경로를 하나 더 놓아야 우연히 맞은 경우를 가려낼 수 있다.",
      mentions: ["실제 시각", "시계 바늘", "닿은 경로"],
    },
    {
      label: "열 개",
      title: "열 개 가운데 고른 하나가 4시였다",
      subtitle: "3절 · (가정) 멈춘 시계 열 개",
      diagram: D(
        [CLAIM("지금 4시다"), N("hand", "시계 바늘", "4:00", C[1], R[0], "warn"), N("fact", "실제 시각", "4:00", C[1], R[1], "store"), N("ten", "멈춘 시계", "10개 중 하나", C[0], R[1])],
        { edges: [{ from: "ten", to: "claim" }, { from: "hand", to: "claim" }], pulses: [{ from: "hand", to: "claim", kind: "request" }], highlight: ["ten"] },
      ),
      takeaway: "**멈춘 시계** 열 개 중 고른 하나가 우연히 맞았다",
      narration: "1시부터 10시까지 다른 정각에 선 멈춘 시계 가운데 민아는 4시를 가리키는 것을 믿었다. 실제 시각도 4시였지만 다른 시계를 골랐거나 1분 뒤에 봤다면 틀렸다.",
      mentions: ["멈춘 시계", "실제 시각"],
    },
    {
      label: "두 줄",
      title: "바늘은 고장에서, 정답은 다른 줄에서 왔다",
      subtitle: "4절 · 정답과 판단 경로",
      diagram: D(
        [CLAIM("지금 4시다"), N("hand", "시계 바늘", "4:00 고정", C[1], R[0], "warn"), N("broke", "고장", "바늘을 붙듦", C[1], R[1], "warn"), N("fact", "실제 시각", "따로 흐름", C[0], R[1], "store")],
        { edges: [{ from: "broke", to: "hand" }, { from: "hand", to: "claim" }], pulses: [{ from: "hand", to: "claim", kind: "request" }], highlight: ["broke"] },
      ),
      takeaway: "**실제 시각**에서 **시계 바늘**로 가는 선이 없다",
      narration: "고장이 시계 바늘을 4:00에 붙들어 두었고 민아의 믿음은 그 바늘을 따라갔다. 실제 시각은 따로 흘러 4:00에 닿았을 뿐이라서, 표시와 사실은 같은 원인에서 나오지 않았다.",
      mentions: ["고장", "시계 바늘", "실제 시각"],
    },
    {
      label: "근거",
      title: "평소 좋은 방법도 이번 고장은 못 잡았다",
      subtitle: "5절 · 근거를 더해도 남는 행운",
      diagram: D(
        [CLAIM("지금 4시다"), N("hand", "시계 바늘", "4:00 고정", C[1], R[0], "warn"), N("broke", "고장", "못 잡음", C[1], R[1], "warn"), N("just", "정당화", "평소 좋은 방법", C[0], R[1], "accent")],
        { edges: [{ from: "broke", to: "hand" }, { from: "hand", to: "claim" }, { from: "just", to: "claim" }], pulses: [{ from: "just", to: "claim", kind: "request" }], highlight: ["just"] },
      ),
      takeaway: "**정당화**가 있어도 숨은 **고장**은 남는다",
      narration: "눈으로 시계를 보는 것은 보통 좋은 방법이라 민아에게는 어느 정도 정당화가 있다. 하지만 그 사실이 이번 상황의 고장까지 잡아 주지는 않는다.",
      mentions: ["정당화", "고장"],
    },
    {
      label: "이름",
      title: "참과 정당화 사이에 행운이 남는다",
      subtitle: "6절 · 네 개의 이름",
      diagram: D(
        [CLAIM("믿음: 4시다"), N("true", "참", "실제도 4시", C[1], R[0], "store"), N("just", "정당화", "시계를 확인", C[0], R[1]), N("luck", "인식적 행운", "겹친 순간", C[1], R[1], "warn")],
        { edges: [{ from: "claim", to: "true" }, { from: "just", to: "claim" }, { from: "luck", to: "true" }], pulses: [{ from: "claim", to: "true", kind: "request" }], highlight: ["true", "luck"] },
      ),
      takeaway: "결론을 참으로 만든 것이 **인식적 행운**이다",
      narration: "4시라는 믿음은 실제와 맞으니 참이고, 시계를 확인했으니 정당화도 있다. 그런데 결론을 참으로 만든 것은 멈춘 바늘과 실제 시간이 겹친 순간, 곧 인식적 행운이다.",
      mentions: ["정당화", "인식적 행운", "믿음"],
    },
    {
      label: "1분 앞뒤",
      title: "1분만 옮기면 같은 판단이 틀린다",
      subtitle: "7절 · 12시 정각의 사례",
      diagram: D(
        [CLAIM("지금 12시다"), N("noon", "12시 정각", "맞음", C[1], R[0], "store"), N("near", "1분 앞뒤", "둘 다 틀림", C[1], R[1], "warn")],
        { edges: [{ from: "claim", to: "noon" }, { from: "claim", to: "near", dashed: true }], pulses: [{ from: "claim", to: "near", kind: "request" }], highlight: ["noon", "near"] },
      ),
      takeaway: "**1분 앞뒤**로 옮기면 곧바로 틀린다",
      narration: "12시 정각에는 맞지만 1분 앞뒤인 11시 59분과 12시 1분에는 멈춘 바늘을 따른 판단이 모두 틀린다. 어디까지를 가까운 경우로 볼지는 논쟁이 남는다.",
      mentions: ["12시 정각", "1분 앞뒤"],
    },
    {
      label: "게티어",
      title: "거짓 믿음을 거쳤는데 결론은 참이 된다",
      subtitle: "8절 · 게티어의 두 번째 사례",
      diagram: D(
        [CLAIM("h: 포드 또는…"), N("f", "f: 존스의 포드", "거짓", C[1], R[0], "warn"), N("brown", "브라운의 위치", "h를 참으로", C[1], R[1], "store")],
        { edges: [{ from: "f", to: "claim" }, { from: "brown", to: "claim", dashed: true }], pulses: [{ from: "f", to: "claim", kind: "request" }], highlight: ["f", "brown"] },
      ),
      takeaway: "h를 참으로 만든 것은 **브라운의 위치**다",
      narration: "스미스는 f: 존스의 포드라는 거짓 믿음에서 h, 곧 존스가 포드를 가졌거나 브라운이 바르셀로나에 있다는 문장을 이끌어 냈다. h가 참인 까닭은 스미스가 몰랐던 브라운의 위치에 있다.",
      mentions: ["f: 존스의 포드", "브라운의 위치"],
    },
    {
      label: "세 접근",
      title: "보완책마다 들여다보는 곳이 다르다",
      subtitle: "9절 · 신뢰성·안전성·덕",
      diagram: D(
        [CLAIM("지금 12시다"), N("two", "신뢰성·안전성", "과정·가까움", C[1], R[0]), N("virtue", "덕 인식론", "능력·성품", C[1], R[1])],
        { edges: [{ from: "claim", to: "two" }, { from: "claim", to: "virtue" }], pulses: [{ from: "claim", to: "two", kind: "request" }], highlight: ["two", "virtue"] },
      ),
      takeaway: "같은 시계를 놓고 **과정·가까움·사람**을 본다",
      narration: "신뢰성·안전성 가운데 신뢰성은 믿음을 만든 과정을, 안전성은 가까운 경우를 묻는다. 덕 인식론은 민아의 지적 능력과 성품 덕분에 참에 닿았는지를 본다.",
      mentions: ["신뢰성·안전성", "덕 인식론"],
      textOnly: ["사람"],
    },
    {
      label: "남는 경계",
      title: "기준의 세기에 따라 놓치는 것이 다르다",
      subtitle: "10절 · 네 번째 조건의 한계",
      diagram: D(
        [CLAIM("어디까지 알까?"), N("strong", "너무 강하면", "지각도 탈락", C[1], R[0], "warn"), N("avg", "평균만 보면", "예외를 놓침", C[1], R[1], "warn")],
        { edges: [{ from: "claim", to: "strong" }, { from: "claim", to: "avg" }], pulses: [{ from: "claim", to: "avg", kind: "request" }], highlight: ["strong", "avg"] },
      ),
      takeaway: "요구가 **너무 강하면** 지각을, **평균만 보면** 오늘의 예외를 놓친다",
      narration: "안전성 요구가 너무 강하면 정상적인 지각도 속임수 가능성 때문에 떨어지고, 신뢰도의 평균만 보면 오늘 멈춘 예외를 놓친다. 그래서 믿는 근거와 불확실한 점을 함께 적는다.",
      mentions: ["너무 강하면", "평균만 보면"],
    },
  ],
};
