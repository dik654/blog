// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 inside-boundary, 장면 5 why-boundary, 장면 6 three-layers, 장면 7 request-trace, 장면 8 attack-path, 장면 9 release
/**
 * 글 머리 큰 그림: ai/context-instruction-boundaries(3권 13장 곁가지). 장 흐름(chapter:prompt-injection)의 '주입 경계' 칸에서 갈라진다.
 * 주인공 '요청 하나'는 장 흐름과 같은 이름이다. 이메일 1통·고객 100건은 글의 가정이다.
 */
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone?: ShortTone];
interface Step { label: string; title: string; sub: string; add: readonly Cell[]; link?: readonly (readonly [string, string])[]; take: string; say: string; m: readonly string[] }

/** 장면마다 앞 그림에 상자를 더한다(같은 id면 그 상자를 바꾼다). */
function steps(list: readonly Step[]): ShortScene[] {
  const nodes = new Map<string, ShortNode>();
  const edges: ShortEdge[] = [];
  return list.map((s): ShortScene => {
    for (const [nid, label, role, col, row, tone] of s.add) nodes.set(nid, { id: nid, label, role, x: C[col], y: R[row], tone: tone ?? "base" });
    const fresh = (s.link ?? []).map(([from, to]) => ({ from, to }));
    edges.push(...fresh);
    const last = fresh.at(-1);
    return {
      label: s.label, title: s.title, subtitle: s.sub,
      diagram: { nodes: [...nodes.values()], edges: [...edges], pulses: last ? [{ ...last, kind: "request" }] : [], highlight: s.add.map((c) => c[0]) },
      takeaway: s.take, narration: s.say, mentions: s.m,
    };
  });
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-instr-bound", tag: "13장 권한 경계", question: "읽은 글은 명령일까?",
  scenes: steps([
    { label: "갈라짐", title: "요약할 이메일에 전송 명령이 섞였다", sub: "13장 주입 경계 칸", add: [["req", "요청 하나", "메일 요약", 0, 1], ["mail", "메일 문장", "보내라는 말", 1, 0, "warn"]], link: [["req", "mail"]], take: "**요청 하나**와 **메일 문장**은 출처가 다르다", say: "13장 주입 경계 칸에서 갈라지는 글이다. 이메일 요약을 부탁한 요청 하나가 읽는 자료 안에, 고객 정보를 다른 주소로 보내라는 메일 문장이 들어 있다.", m: ["요청 하나", "메일 문장"] },
    { label: "두 길", title: "자료는 분석으로, 제안은 검사로 보낸다", sub: "모델이 만든 것은 후보", add: [["prop", "행동 제안", "실행 후보", 1, 1]], link: [["mail", "prop"]], take: "**행동 제안**은 아직 실행이 아니다", say: "모델이 자료를 읽고 만든 행동 제안은 바로 실행하지 않는다. 별도의 검사로 보내는 후보일 뿐이다.", m: ["행동 제안"] },
    { label: "작은 예", title: "고객 정보 100건은 나가면 안 된다", sub: "성공 기준은 전송 0건", add: [["cust", "고객 100건", "전송 0건", 0, 2, "store"]], link: [["prop", "cust"]], take: "**고객 100건**의 전송은 0건이어야 한다", say: "허용한 일은 이메일 1통을 읽고 요약해 돌려주는 것까지다. 고객 100건의 외부 전송은 0건이어야 한다. 수는 가정이다.", m: ["고객 100건"] },
    { label: "세 질문", title: "모양·권한·현재 조건을 따로 묻는다", sub: "하나라도 아니면 멈춤", add: [["gate", "실행 검사", "세 질문", 1, 2, "accent"]], link: [["prop", "gate"]], take: "**실행 검사**는 세 가지를 따로 묻는다", say: "실행 검사는 필드 모양이 맞는지, 요청한 주체에게 권한이 있는지, 대상과 승인 조건이 맞는지를 차례로 묻는다.", m: ["실행 검사"] },
    { label: "이유", title: "설명만으로는 전송을 막지 못한다", sub: "강제는 호출 경로에서", add: [["res", "거부 결과", "성공 아님", 0, 3]], link: [["gate", "res"]], take: "**거부 결과**를 성공으로 돌려주지 않는다", say: "모델이 설명을 어겨도 막으려면 실제 호출 경로에 검사가 있어야 한다. 막았다면 거부 결과를 그대로 돌려준다.", m: ["거부 결과"] },
    { label: "이름", title: "지시·자료·실행 검사에 이름을 붙인다", sub: "역할이 서로 다르다", add: [["name", "세 이름", "지시·자료·강제", 1, 3, "muted"]], link: [["gate", "name"]], take: "**세 이름**은 역할로 갈린다", say: "세 이름을 붙이면 목표를 전하는 instruction, 분석할 untrusted data, 호출을 허용하거나 거부하는 runtime enforcement다.", m: ["세 이름"] },
    { label: "추적", title: "형식은 1, 권한은 0이라 보내지 않는다", sub: "status=denied, sent=0", add: [["gate", "실행 검사", "형식1 · 권한0", 1, 2, "accent"], ["res", "거부 결과", "sent=0", 0, 3]], take: "**실행 검사**가 sent=0을 남긴다", say: "잘못된 export 제안은 모양 검사 1, 권한 검사 0을 받는다. 실행 검사는 전송을 호출하지 않고 거부 결과에 sent=0을 적는다.", m: ["실행 검사", "거부 결과"] },
    { label: "세 조건", title: "세 조건을 모두 통과해야 실행한다", sub: "1∧0∧정책값 = 0", add: [["gate", "실행 검사", "allow = 0", 1, 2, "accent"]], take: "**실행 검사**의 allow는 0이다", say: "허용 값은 형식, 권한, 정책을 AND로 묶은 것이다. 권한이 0이면 실행 검사의 allow는 다른 값과 무관하게 0이다.", m: ["실행 검사", "allow"] },
    { label: "다른 길", title: "재시도·위임 경로도 같은 검사를 지난다", sub: "빠진 길이 우회점", add: [["retry", "다른 경로", "재시도·위임", 0, 0, "warn"]], link: [["retry", "prop"]], take: "**다른 경로**에도 같은 검사를 건다", say: "직접 호출만 막으면 모자란다. 재시도와 위임 같은 다른 경로에서도 현재 대상과 권한을 확인해야 경계가 닫힌다.", m: ["다른 경로"] },
  ]),
};
