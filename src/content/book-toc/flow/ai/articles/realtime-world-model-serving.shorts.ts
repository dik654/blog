// 장면 1 overview, 장면 2 workload, 장면 3 steps, 장면 4 chunk, 장면 5 cache, 장면 6 context,
// 장면 7 memory, 장면 8 session, 장면 9 pipeline, 장면 10 robot, 장면 11 compare
import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/realtime-world-model-serving. 장 흐름(chapter:engines-and-models)의 엔진 비교 칸에서
 * 갈라지는 글이다. 따라가는 것은 영상 프레임 하나다(채팅의 요청 하나 자리를 잇는다). 값은 본문의 설명용 가정이다.
 */
const ZOOM = { path: ["2권 추론", "엔진 비교", "월드 모델"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const F = (role: string, tone: Tone = "accent"): ShortNode => ({ id: "frame", label: "프레임 하나", role, x: C[0], y: R[0], tone });
const N = (id: string, label: string, role: string, col: 0 | 1, row: 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const S = (label: string, title: string, subtitle: string, nodes: ShortNode[], from: string, to: string, takeaway: string, narration: string, mentions: string[]): ShortScene => ({
  label,
  title,
  subtitle,
  diagram: { nodes, edges: [{ from, to }], pulses: [{ from, to, kind: "payload" }], highlight: [to], zoom: ZOOM },
  takeaway,
  narration,
  mentions,
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rt-world",
  tag: "엔진 곁가지",
  question: "늦으면 무슨 일이?",
  scenes: [
    S("갈라짐", "늦은 토큰과 늦은 프레임은 다르다", "엔진 비교에서 갈라짐",
      [F("41.7ms 마감"), N("player", "플레이어", "늦으면 끊김", 1, 1, "warn")], "frame", "player",
      "**프레임 하나**에는 마감이 있다",
      "채팅의 토큰은 늦으면 느릴 뿐이지만 프레임 하나가 늦으면 플레이어의 화면이 끊긴다.", ["프레임 하나", "플레이어"]),
    S("일의 양", "프레임 한 장에 순전파 4번", "256토큰 × 4번 = 누적 1,024토큰",
      [F("256 토큰"), N("denoise", "잡음 제거", "순전파 4번", 1, 1, "accent")], "frame", "denoise",
      "**잡음 제거** 때마다 256토큰을 함께 처리한다",
      "프레임 하나에 순전파 4번으로 총 1,024토큰을 처리한다. 1.6B 모델에서 약 16.4ms다(가정).", ["프레임 하나", "잡음 제거", "순전파 4번"]),
    S("스텝", "4번까지 줄이는 것은 모델 쪽이다", "증류 · 큰 걸음 · 재사용",
      [F("4번에 완성"), N("steps", "스텝 줄이기", "학습·모델", 1, 1, "accent")], "steps", "frame",
      "**스텝 줄이기**는 서버 밖에서 온다",
      "증류, 큰 걸음 학습, 계산 재사용의 스텝 줄이기가 프레임 하나의 일을 줄인다.", ["스텝 줄이기", "프레임 하나"]),
    S("묶음", "4장 묶음은 반응이 4배 늦다", "233ms 대 58.1ms",
      [F("4장 중 하나"), N("key", "누른 키", "다음 묶음 대기", 1, 1, "warn")], "key", "frame",
      "**누른 키**는 다음 묶음에 탄다",
      "프레임 하나가 4장 묶음에 들면 누른 키의 최악 반응은 약 233ms다(가정).", ["누른 키", "프레임 하나"]),
    S("캐시", "다 고친 프레임만 올라간다", "지금 것은 매번 다시",
      [F("다 고쳐짐"), N("shelf", "캐시 선반", "끝난 것만", 0, 2, "store")], "frame", "shelf",
      "**캐시 선반**에는 끝난 것만 쌓인다",
      "다 고친 프레임 하나의 K와 V만 캐시 선반에 올라가고, 고치는 중에는 선반을 읽기만 한다.", ["캐시 선반", "프레임 하나"]),
    S("맥락", "9.6초에 차고 앞을 버린다", "192장 · 4.5 GiB",
      [F("오래된 한 장"), N("shelf", "캐시 선반", "192장 가득", 0, 2, "store"), N("drop", "버림", "기억이 끊김", 1, 2, "warn")], "shelf", "drop",
      "**버림**이 곧 기억 손실이다",
      "캐시 선반이 9.6초에 차면 가장 오래된 프레임 하나를 버림으로써 그 장면을 잃는다.", ["캐시 선반", "버림", "프레임 하나"]),
    S("기억", "자세를 붙여 밖에 둔다", "가까운 몇 장만 다시",
      [F("자세를 붙임", "muted"), N("store", "자세 창고", "프레임+자세", 1, 2, "accent")], "frame", "store",
      "**자세 창고**에서 다시 꺼낸다",
      "버린 프레임 하나를 자세 창고에 두고 자세가 가까우면 다시 올린다.", ["자세 창고", "프레임 하나"]),
    S("점유", "사용자 하나가 GPU를 쥔다", "1.6B 2스트림",
      [F("마감 50ms"), N("gpu", "GPU 한 장", "세션 고정", 1, 1, "accent")], "frame", "gpu",
      "**GPU 한 장**은 2스트림이다",
      "프레임 하나마다 16.4ms면 GPU 한 장은 2스트림이고 140억 모델은 스트림 하나에 3장이 든다(가정).", ["프레임 하나", "GPU 한 장"]),
    S("뒷길", "계산 뒤에도 길이 남는다", "복원 · 인코딩 · 전송",
      [F("잠재 상태"), N("out", "복원·전송", "같은 마감", 1, 1, "accent")], "frame", "out",
      "**복원·전송**도 50ms 안이다",
      "프레임 하나는 복원·전송을 거쳐야 화면이 되고, 밀리면 품질을 내준다(추론).", ["프레임 하나", "복원·전송"]),
    S("로봇", "로봇은 행동 묶음이 마감이다", "5.7초 → 150ms",
      [F("계획에 씀", "muted"), N("arm", "로봇 팔", "1초치 실행", 1, 1, "accent")], "frame", "arm",
      "**로봇 팔**의 실행과 겹치면 된다",
      "프레임 하나의 마감 대신 로봇 팔이 1초치를 실행하는 동안 계획이 끝나면 된다(가정).", ["로봇 팔", "프레임 하나"]),
    S("비교", "LLM 서빙과 갈리는 곳은 마감", "지표 · 캐시 · 배치",
      [F("마감 지표"), N("llm", "LLM 서빙", "속도 지표", 1, 1, "muted")], "llm", "frame",
      "**프레임 하나**의 마감이 차이를 만든다",
      "LLM 서빙의 도구를 빌리되 프레임 하나의 마감 때문에 캐시와 배치가 달라진다.", ["LLM 서빙", "프레임 하나"]),
  ],
};
