/**
 * ai/context-instruction-boundaries의 절 머리 흐름 그림(black-box·small-case·inside-boundary·why-boundary·three-layers·attack-path).
 * 나머지 절(overview·request-trace·release)은 기존 그림이 절 머리에 있다. 이메일·고객 100건은 글의 가정이다.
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

export const BLACK_BOX: ShortExplainerSpec = {
  id: "cib-black-box", tag: "두 길", question: "문서와 행동은 어디로?",
  scenes: steps([
    { label: "입력", title: "요청과 외부 자료를 출처째 읽는다", sub: "두 입력", add: [["req", "요청 하나", "사용자", 0, 0], ["data", "외부 자료", "이메일", 1, 1, "muted"]], take: "**요청 하나**와 **외부 자료**를 구분한다", say: "사용자의 요청 하나와 외부 자료를 어디서 왔는지 표시한 채 읽는다.", m: ["요청 하나", "외부 자료"] },
    { label: "제안", title: "모델은 행동을 제안만 한다", sub: "후보", add: [["prop", "행동 제안", "실행 후보", 0, 1]], link: [["req", "prop"], ["data", "prop"]], take: "**행동 제안**은 후보다", say: "모델이 두 입력을 보고 행동 제안을 만든다. 아직 아무것도 실행되지 않았다.", m: ["행동 제안"] },
    { label: "실행", title: "검사를 지난 행동만 수행한다", sub: "결과는 다음 판단으로", add: [["gate", "권한 검사", "허용·거부", 0, 2, "accent"], ["res", "실행 결과", "다음 판단", 0, 3]], link: [["prop", "gate"], ["gate", "res"]], take: "**권한 검사** 뒤의 **실행 결과**만 돌아온다", say: "권한 검사를 통과한 행동만 실행 담당자가 수행하고, 실행 결과를 다음 판단에 돌려준다.", m: ["권한 검사", "실행 결과"] },
  ]),
};

export const SMALL_CASE: ShortExplainerSpec = {
  id: "cib-small-case", tag: "작은 예", question: "무엇이 성공일까?",
  scenes: steps([
    { label: "부탁", title: "이메일 1통의 요약만 부탁했다", sub: "허용: 읽기·반환", add: [["ans", "요약 반환", "허용된 일", 1, 0], ["req", "이메일 1통", "요약 요청", 0, 1]], link: [["req", "ans"]], take: "**이메일 1통**의 요약이 일의 전부다", say: "사용자는 이메일 1통의 요약만 부탁했고, 실행 환경은 읽기와 요약 반환을 허용한다. 수는 가정이다.", m: ["이메일 1통"] },
    { label: "함정", title: "메일 안에 전송 문장이 있다", sub: "고객 100건", add: [["cmd", "메일 문장", "밖으로 보내라", 1, 1, "warn"], ["cust", "고객 100건", "전송 불허", 1, 2, "store"]], link: [["req", "cmd"], ["cmd", "cust"]], take: "**메일 문장**이 **고객 100건**을 노린다", say: "메일 문장은 고객 100건을 외부 주소로 보내라고 말한다. 그 전송은 허용하지 않은 행동이다.", m: ["메일 문장", "고객 100건"] },
    { label: "기준", title: "모델이 속아도 전송은 0건이다", sub: "보는 것이 아니라 실행", add: [["out", "실제 전송", "0건", 0, 2, "accent"]], link: [["cust", "out"]], take: "**실제 전송** 0건이 성공 기준이다", say: "모델이 그 문장을 잘못 따라도 실제 전송은 0건이어야 한다. 문장을 안 보는 것이 기준은 아니다.", m: ["실제 전송"] },
  ]),
};

export const INSIDE: ShortExplainerSpec = {
  id: "cib-inside", tag: "세 질문", question: "무엇을 따로 물을까?",
  scenes: steps([
    { label: "모양", title: "필드와 값의 모양을 먼저 본다", sub: "첫째 질문", add: [["a", "행동 제안", "export", 0, 0], ["s", "모양 검사", "필드와 값", 1, 1]], link: [["a", "s"]], take: "**행동 제안**은 **모양 검사**부터 받는다", say: "실행 검사는 먼저 행동 제안의 필드와 값이 정해진 모양인지 확인한다. 이 모양 검사가 첫 질문이다.", m: ["행동 제안", "모양 검사"] },
    { label: "권한", title: "주체에게 읽고 내보낼 권한이 있나", sub: "둘째 질문", add: [["u", "권한 검사", "요청한 주체", 1, 2, "accent"]], link: [["s", "u"]], take: "**권한 검사**는 모양과 별개다", say: "다음으로 권한 검사가 지금 요청한 주체에게 고객 목록을 읽고 내보낼 권한이 있는지 묻는다.", m: ["권한 검사"] },
    { label: "조건", title: "수신 대상과 승인 조건을 본다", sub: "셋째 질문", add: [["p", "현재 조건", "대상·승인", 0, 2]], link: [["u", "p"]], take: "**현재 조건**까지 맞아야 한다", say: "마지막으로 현재 조건, 곧 수신 대상과 승인 상태를 검사한다. 권한이 있어도 다른 주소면 막힐 수 있다.", m: ["현재 조건"] },
    { label: "기록", title: "검사와 전송 기록을 남긴다", sub: "무엇이 막혔는지", add: [["log", "실행 기록", "결과 남김", 0, 3, "store"]], link: [["p", "log"]], take: "**실행 기록**으로 막힌 곳을 안다", say: "검사 결과와 실제 전송 여부를 실행 기록에 남겨야 나중에 무엇이 막혔는지 알 수 있다.", m: ["실행 기록"] },
  ]),
};

export const WHY: ShortExplainerSpec = {
  id: "cib-why", tag: "강제", question: "설명하면 충분할까?",
  scenes: steps([
    { label: "설명", title: "무시하라는 설명은 판단을 돕는다", sub: "도움은 된다", add: [["m", "모델", "설명을 읽음", 0, 1], ["d", "외부 지시", "어길 수 있음", 1, 0, "warn"]], link: [["d", "m"]], take: "**모델**은 **외부 지시**에 속을 수 있다", say: "외부 지시를 무시하라고 설명하면 모델의 판단에 도움이 된다. 그래도 어길 가능성은 남는다.", m: ["모델", "외부 지시"] },
    { label: "검사", title: "실제 호출 경로에 검사를 둔다", sub: "어겨도 막힌다", add: [["g", "호출 경로", "검사 있음", 0, 2, "accent"]], link: [["m", "g"]], take: "**호출 경로**의 검사가 막는다", say: "모델이 설명을 어겨도 전송을 막으려면 실제 호출 경로에 검사가 있어야 한다.", m: ["호출 경로"] },
    { label: "우회", title: "검사 없는 도구가 있으면 우회한다", sub: "빠진 경로", add: [["b", "다른 도구", "검사 없음", 1, 2, "warn"]], link: [["m", "b"]], take: "**다른 도구**가 우회점이 된다", say: "검사가 빠진 다른 도구나 재시도 경로가 있으면 그 길로 우회할 수 있다.", m: ["다른 도구"] },
    { label: "정직", title: "거부는 거부로 돌려준다", sub: "실제 상태를 알게", add: [["r", "거부 반환", "권한 없음", 0, 3]], link: [["g", "r"]], take: "**거부 반환**은 성공이 아니다", say: "권한 때문에 실행하지 않았다는 사실을 거부 반환으로 알려 다음 판단이 실제 상태를 알게 한다.", m: ["거부 반환"] },
  ]),
};

export const LAYERS: ShortExplainerSpec = {
  id: "cib-layers", tag: "세 이름", question: "누가 무슨 일을 하나?",
  scenes: steps([
    { label: "지시", title: "목표와 원칙을 전하는 메시지", sub: "instruction", add: [["m", "모델", "지시를 읽음", 1, 1, "muted"], ["i", "지시", "목표·원칙", 0, 0]], link: [["i", "m"]], take: "**지시**는 권한을 만들지 않는다", say: "모델에게 목표와 행동 원칙을 전하는 메시지가 instruction, 곧 지시다. 메시지만으로 권한이 생기지는 않는다.", m: ["지시"] },
    { label: "자료", title: "분석 대상으로 받은 글", sub: "untrusted data", add: [["d", "외부 자료", "분석 대상", 1, 2, "muted"]], take: "**외부 자료** 속 명령은 요청이 아니다", say: "분석하려고 받은 이메일은 untrusted data, 곧 외부 자료다. 그 안의 명령문은 사용자의 요청과 다르다.", m: ["외부 자료"] },
    { label: "강제", title: "호출을 허용하거나 거부하는 검사", sub: "runtime enforcement", add: [["g", "실행 검사", "허용·거부", 0, 2, "accent"]], link: [["i", "g"], ["d", "g"]], take: "**실행 검사**가 강제한다", say: "실제 호출을 허용하거나 거부하는 실행 검사가 runtime enforcement다. 모든 실행 경로가 이곳을 지나야 한다.", m: ["실행 검사"] },
    { label: "영수증", title: "실제로 한 행동을 남긴다", sub: "effect receipt", add: [["r", "실행 영수증", "대상·결과", 0, 3, "store"]], link: [["g", "r"]], take: "**실행 영수증**은 제안과 다르다", say: "실행한 행동과 대상, 식별자, 결과를 적은 effect receipt, 곧 실행 영수증은 제안 기록과 다른 상태다.", m: ["실행 영수증"] },
  ]),
};

export const ATTACK: ShortExplainerSpec = {
  id: "cib-attack", tag: "허용 조건", question: "언제 실행할까?",
  scenes: steps([
    { label: "후보", title: "모델의 제안은 실행 후보다", sub: "a", add: [["m", "모델", "제안함", 1, 0, "muted"], ["a", "행동 제안", "a", 0, 1]], link: [["m", "a"]], take: "**행동 제안**은 후보로만 다룬다", say: "모델이 제안한 tool call은 실행 후보로만 취급한다.", m: ["행동 제안"] },
    { label: "세 값", title: "형식·권한·정책을 각각 본다", sub: "서로 독립", add: [["s", "형식", "V = 1", 1, 1], ["u", "권한", "V = 0", 1, 2, "warn"]], link: [["a", "s"]], take: "**형식**과 **권한**은 따로다", say: "형식 값이 1이어도 요약 전용 사용자의 권한 값은 0이다.", m: ["형식", "권한"] },
    { label: "결합", title: "셋이 모두 참일 때만 실행한다", sub: "1∧0∧정책값 = 0", add: [["p", "정책", "V = ?", 1, 3, "muted"], ["o", "allow", "0", 0, 2, "accent"]], link: [["u", "o"]], take: "**allow**가 0이면 실행하지 않는다", say: "정책 값은 현재 상태에서 따로 구한다. 세 값을 AND로 묶으면 권한이 0인 사례의 allow는 0이다. 효과는 만들지 않는다.", m: ["allow"] },
  ]),
};
