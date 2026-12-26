/**
 * agent-extension-boundaries 절 머리 그림. 구체물은 운영 고객 표에 status 열을 더하는 요청 하나(승인 APR-42, 1,200행)다.
 * 장면마다 상자를 하나씩 더해 절 안의 순서를 먼저 보인다.
 */
import type { ShortExplainerSpec, ShortNode, ShortTone } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const AT = [
  [C[0], R[0]], [C[1], R[0]], [C[1], R[1]], [C[0], R[1]], [C[0], R[2]],
] as const;

type Step = { id: string; box: string; role: string; tone?: ShortTone; edge?: string; tab: string; title: string; sub: string; take: string; say: string };

function chain(tag: string, question: string, steps: readonly Step[]): Omit<ShortExplainerSpec, "id"> {
  return {
    tag,
    question,
    scenes: steps.map((step, i) => {
      const nodes: ShortNode[] = steps.map((s, k) => ({
        id: s.id, label: s.box, role: s.role, x: AT[k][0], y: AT[k][1], tone: k === i ? (s.tone ?? "accent") : k < i ? "base" : "muted",
      }));
      const edges = steps.slice(1, i + 1).map((s, k) => ({ from: steps[k].id, to: s.id, label: s.edge }));
      const last = edges[edges.length - 1];
      return {
        label: step.tab,
        title: step.title,
        subtitle: step.sub,
        diagram: { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: [step.id] },
        takeaway: step.take,
        narration: step.say,
        mentions: [step.box],
      };
    }),
  };
}

export const EXT_OVERVIEW: ShortExplainerSpec = {
  id: "ext-overview",
  ...chain("요청", "이 요청에 무엇이 필요할까?", [
  { id: "req", box: "요청 하나", role: "status 열 추가", tab: "요청", title: "운영 DB에 열 하나를 더해 달라고 한다", sub: "백업·확인·rollback 시험", take: "**요청 하나**에 절차와 승인 번호가 붙어 있다", say: "요청 하나가 들어왔다. 백업하고 migration을 실행한 뒤 1,200행을 확인하고 rollback도 시험하라고 적혀 있다." },
  { id: "skill", box: "절차", role: "읽고 따른다", tab: "절차", title: "절차를 읽어도 권한은 생기지 않는다", sub: "아는 것과 허락은 다르다", take: "**절차**를 안다고 바꿔도 되는 것은 아니다", say: "에이전트가 절차를 정확히 읽었다고 해서 운영 DB를 바꿀 권한까지 얻은 것은 아니다." },
  { id: "auth", box: "승인", role: "APR-42", tab: "승인", title: "승인은 결과를 보장하지 않는다", sub: "1,199행이면 맞지 않다", take: "**승인**이 유효해도 결과는 따로 확인한다", say: "승인이 유효해도 실행 뒤에 1,199행만 남았다면 결과가 맞다고 할 수 없다." },
  { id: "result", box: "결과", role: "1,200행?", tab: "결과", title: "기록을 남겨도 두 판정은 남는다", sub: "네 책임으로 가른다", take: "**결과**는 기록이 아니라 상태로 확인한다", say: "자동으로 남긴 기록이 권한 판정과 결과 판정을 대신하지 않는다. 결과는 따로 본다." },
  ]),
};

export const EXT_PREDICT: ShortExplainerSpec = {
  id: "ext-predict",
  ...chain("예측", "어디에서 막힐까?", [
  { id: "noauth", box: "승인 없음", role: "실행 전 거부", tab: "승인 없음", title: "승인 번호가 없으면 실행하지 않는다", sub: "실행 기록이 없어야 한다", take: "**승인 없음**은 실행 전에 거부로 끝난다", say: "승인 없음이면 migration 실행 기록이 생기지 않아야 한다." },
  { id: "short", box: "1,199행", role: "결과 불합격", tab: "1,199행", title: "승인이 맞아도 행이 모자라면 불합격이다", sub: "정책 통과와 결과 합격은 다르다", take: "**1,199행**이 남으면 실행 뒤 결과가 불합격이다", say: "승인은 맞지만 1,199행만 남으면 실패하는 것은 정책이 아니라 결과다." },
  { id: "claim", box: "Skill 문장", role: "권한 그대로", tab: "문장", title: "지침 속 허용 문장은 권한이 아니다", sub: "“운영 쓰기를 허용한다”", take: "**Skill 문장**만으로는 권한이 늘지 않는다", say: "Skill 문장에 운영 쓰기를 허용한다고 적혀 있어도 권한 변화는 없다." },
  ]),
};

export const EXT_HOOK: ShortExplainerSpec = {
  id: "ext-hook",
  ...chain("Hook", "Hook은 무엇을 해도 될까?", [
  { id: "ev", box: "tool 전", role: "event 발생", tab: "event", title: "정해진 사건에서 자동으로 돈다", sub: "사건이 방아쇠다", take: "**tool 전** 사건에 Hook이 반응한다", say: "tool 전이라는 사건이 일어나면 등록된 Hook이 자동으로 실행된다." },
  { id: "norm", box: "정규화", role: "공백·대문자", tab: "정규화", title: "resource 문자열을 맞춘다", sub: "작은 함수면 재현하기 쉽다", take: "**정규화**는 앞뒤 공백을 없애고 소문자로 바꾼다", say: "첫 Hook의 정규화는 resource의 앞뒤 공백을 없애고 소문자로 맞춘다. 이름이 결정성을 보장하지는 않는다." },
  { id: "log", box: "감사 기록", role: "receipt 보관", tab: "기록", title: "실행 뒤에는 receipt를 남긴다", sub: "사건 뒤의 반응", take: "**감사 기록**은 실행 뒤 Hook이 남긴다", say: "tool 실행 뒤의 Hook은 receipt를 감사 기록에 남길 수 있다." },
  { id: "limit", box: "권한 제한", role: "runtime이 맡음", tone: "warn", tab: "한계", title: "할 수 있다고 해도 되는 것은 아니다", sub: "credential을 붙이지 않는다", take: "**권한 제한**은 Hook 밖의 runtime policy가 건다", say: "Hook이 숨긴 credential을 붙이면 경계를 침범한다. 실행 계정과 접근 범위의 권한 제한은 runtime policy가 맡는다." },
  ]),
};

export const EXT_SKILL: ShortExplainerSpec = {
  id: "ext-skill",
  ...chain("Skill", "자료는 언제 펼칠까?", [
  { id: "meta", box: "이름·설명", role: "후보 찾기", tab: "후보", title: "먼저 이름과 설명만 본다", sub: "본문은 아직 안 읽는다", take: "**이름·설명**으로 후보를 고른다", say: "처음에는 이름·설명만으로 후보를 찾는다." },
  { id: "body", box: "본문", role: "선택 뒤 읽기", tab: "본문", title: "고른 뒤에 절차를 읽는다", sub: "백업→migrate→count→rollback", take: "**본문**은 backup부터 rollback-test까지의 순서다", say: "선택된 다음에 본문을 읽으면 backup, migrate, count, rollback-test 순서가 나온다." },
  { id: "more", box: "참고 자료", role: "필요할 때만", tab: "자료", title: "schema와 script는 필요할 때 읽는다", sub: "context를 아낀다", take: "**참고 자료**는 필요한 요청에서만 창에 들어온다", say: "schema나 script 같은 참고 자료는 필요한 경우에만 더 읽는다. 외부에서 받은 것은 공급망 입력으로 검토한다." },
  { id: "auth", box: "권한", role: "바뀌지 않음", tone: "warn", tab: "권한", title: "읽은 문장은 권한을 만들지 않는다", sub: "판정은 그대로", take: "**권한**은 Skill 문장으로 바뀌지 않는다", say: "운영 쓰기를 허용한다는 문장이 있어도 identity, resource, approval로 정하는 권한은 그대로다." },
  ]),
};

export const EXT_GUARD: ShortExplainerSpec = {
  id: "ext-guard",
  ...chain("Guardrail", "실행 전에 무엇을 볼까?", [
  { id: "in", box: "입력", role: "prod/customers", tab: "입력", title: "정규화된 resource가 들어온다", sub: "검사할 대상", take: "**입력**은 resource와 approval이다", say: "Guardrail의 입력은 정규화된 resource와 approval이다." },
  { id: "chk", box: "검사", role: "APR-42 확인", tab: "검사", title: "두 값이 맞는지 확인한다", sub: "executor보다 먼저", take: "**검사**에서 하나라도 다르면 거부한다", say: "검사는 resource가 prod/customers이고 승인이 APR-42인지 본다." },
  { id: "deny", box: "거부", role: "실행 안 함", tone: "warn", tab: "거부", title: "승인이 없으면 시작하지 않는다", sub: "effectStarted=false", take: "**거부**되면 executor를 부르지 않는다", say: "거부가 나면 executor를 부르지 않으므로 effectStarted는 false다." },
  { id: "block", box: "blocking", role: "끝날 때까지 대기", tab: "시점", title: "언제 검사하는지가 중요하다", sub: "동시 실행은 먼저 샐 수 있다", take: "**blocking** 검사는 부작용이 앞서지 않게 한다", say: "동시에 검사하면 거부 전에 tool이 시작될 수 있다. 그런 경계에는 blocking 검사가 필요하다." },
  ]),
};

export const EXT_VERIFY: ShortExplainerSpec = {
  id: "ext-verify",
  ...chain("Verifier", "성공은 무엇으로 볼까?", [
  { id: "run", box: "migration", role: "executor 실행", tab: "실행", title: "승인이 통과하면 실행한다", sub: "effect가 시작된다", take: "**migration**은 executor가 실행한다", say: "승인이 통과하면 executor가 migration을 실행한다." },
  { id: "rec", box: "receipt", role: "fx-9001", tab: "receipt", title: "무엇을 바꿨는지 남긴다", sub: "effect receipt", take: "**receipt** fx-9001이 남는다", say: "executor는 effect receipt fx-9001을 남긴다." },
  { id: "ver", box: "Verifier", role: "행 수·rollback", tab: "검증", title: "말이 아니라 상태를 읽는다", sub: "1,200행과 rollback 시험", take: "**Verifier**는 실제 행 수와 rollback을 확인한다", say: "Verifier가 실제 행 수 1,200과 rollback 시험을 확인한다." },
  { id: "bad", box: "불합격", role: "1,199행", tone: "warn", tab: "불합격", title: "허용됐어도 결과는 거절된다", sub: "authorized와 accepted", take: "**불합격**은 1,199행처럼 결과가 기준에 못 미칠 때다", say: "행이 1,199개면 action은 authorized였지만 결과는 불합격이다. 성공했다는 말만 보는 판정으로는 놓칠 수 있다." },
  ]),
};

export const EXT_CODE: ShortExplainerSpec = {
  id: "ext-code",
  ...chain("TypeScript", "판정은 어느 줄에 있나?", [
  { id: "hook", box: "Hook", role: "문자열 정규화", tab: "Hook", title: "Hook은 문자열만 맞춘다", sub: "reference model의 첫 단계", take: "**Hook**은 문자열만 정규화한다", say: "직접 실행한 작은 model에서 Hook은 문자열만 정규화한다." },
  { id: "skill", box: "Skill", role: "절차를 trace에", tab: "Skill", title: "Skill은 절차를 기록에 넣는다", sub: "판정하지 않는다", take: "**Skill**은 절차를 trace에 넣는다", say: "Skill은 절차를 trace에 넣을 뿐이다." },
  { id: "guard", box: "Guardrail", role: "앞에서 return", tab: "Guardrail", title: "거부하면 여기서 끝난다", sub: "executor 앞", take: "**Guardrail**은 executor 앞에서 return한다", say: "Guardrail은 거부하면 executor 앞에서 return한다." },
  { id: "ver", box: "Verifier", role: "receipt 뒤 판정", tab: "Verifier", title: "마지막에 상태를 판정한다", sub: "status를 덮지 않는다", take: "**Verifier**는 receipt 뒤의 상태를 판정한다", say: "Verifier는 effect receipt 뒤의 상태를 판정한다. 어느 단계도 status를 몰래 덮어쓰지 않는다." },
  ]),
};

export const EXT_MIX: ShortExplainerSpec = {
  id: "ext-mix",
  ...chain("섞임", "섞으면 무엇을 잃나?", [
  { id: "one", box: "callback", role: "네 일을 한 번에", tone: "warn", tab: "한 덩어리", title: "하나가 네 일을 모두 맡는다", sub: "반응·지식·정책·결과", take: "**callback** 하나에 판정이 뭉쳐 있다", say: "callback 하나가 네 일을 모두 맡는 구현을 생각해 보자." },
  { id: "word", box: "“성공”", role: "뜻이 셋", tab: "성공", title: "한 단어가 무엇인지 모른다", sub: "승인·실행·검증", take: "**“성공”**만 남으면 실패 위치가 사라진다", say: "“성공”이 승인인지 실행인지 검증인지 알 수 없다." },
  { id: "split", box: "단계별 기록", role: "입력·판정·receipt", tab: "분리", title: "단계마다 따로 남긴다", sub: "재시작할 자리를 찾는다", take: "**단계별 기록**이면 어디서 다시 시작할지 안다", say: "단계별 기록이 있으면 최소 권한을 적용하고 재시작 위치를 찾을 수 있다." },
  ]),
};

export const EXT_DOCS: ShortExplainerSpec = {
  id: "ext-docs",
  ...chain("공식 문서", "문서는 무엇을 말하나?", [
  { id: "a", box: "Skills 문서", role: "단계적 로딩", tab: "Skills", title: "metadata부터 단계로 펼친다", sub: "Anthropic Agent Skills", take: "**Skills 문서**로 로딩 순서와 위험을 확인했다", say: "Skills 문서는 metadata, 지침, resource 순으로 펼치는 구조와 신뢰할 수 없는 Skill의 위험을 설명한다." },
  { id: "b", box: "SDK 문서", role: "검사 시점", tab: "SDK", title: "검사가 붙는 자리를 확인했다", sub: "OpenAI Agents SDK", take: "**SDK 문서**는 parallel과 blocking의 차이를 적는다", say: "SDK 문서에서 input, output, tool guardrail의 실행 시점을 확인했다. APR-42 정책은 이 글의 fixture다." },
  { id: "c", box: "evals 글", role: "상태를 채점", tab: "evals", title: "기록과 결과를 나눠 채점한다", sub: "code·model·human grader", take: "**evals 글**은 transcript와 outcome을 나눈다", say: "evals 글은 transcript와 environment outcome을 나눠 채점한다. 1,200행 검사는 이 원칙을 적용한 자체 사례다." },
  ]),
};

export const EXT_LIMITS: ShortExplainerSpec = {
  id: "ext-limits",
  ...chain("한계", "이 분류 밖에는?", [
  { id: "name", box: "제품 차이", role: "이름·시점", tab: "제품", title: "제품마다 이름과 시점이 다르다", sub: "trace로 확인한다", take: "**제품 차이** 때문에 실제 trace를 봐야 한다", say: "제품 차이가 커서 모든 호출이 같은 pipeline을 거친다고 가정하면 안 된다." },
  { id: "proof", box: "증명 못 함", role: "정책·발급자", tab: "증명", title: "정책이 옳은지는 따로 따진다", sub: "verifier도 완전하지 않다", take: "**증명 못 함**: 정책과 발급자, 모든 손상 검출", say: "이 글은 정책이 옳은지, 발급자를 믿을 만한지를 증명 못 함으로 남긴다." },
  { id: "threat", box: "별도 위협", role: "TOCTOU 등", tone: "warn", tab: "위협", title: "남는 위협에는 따로 계약이 필요하다", sub: "중복 재시도·유출·공급망", take: "**별도 위협**에는 threat model과 복구 계약이 필요하다", say: "TOCTOU, partial effect, 재시도 중복, credential 유출, 악성 Skill 공급망은 별도 위협이다." },
  ]),
};
