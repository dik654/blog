import ShortExplainer from "@/components/viz/ShortExplainer";
import { CP_OVERRIDE } from "./viz/section-flows.shorts";
import OverrideViz from "./viz/OverrideViz";

const OVERRIDES = [
  [
    "Deny",
    "즉시 거부",
    "Hook reason을 denial reason으로 사용한다. 기존 allow rule이나 mode보다 앞선다.",
  ],
  [
    "Ask",
    "Prompt-or-deny",
    "구체적인 PermissionRequest를 만들고 prompter에게 묻는다. Prompter가 없으면 Deny다.",
  ],
  [
    "Allow",
    "조건부 통과",
    "Ask rule을 우회하지 못하며, allow rule 또는 현재 mode가 tool requirement를 만족해야 한다.",
  ],
] as const;

const RELEASE_CASES = [
  [
    "Rule conflict",
    "denied_tools·deny·ask·allow·override 충돌에서 예상 precedence",
  ],
  [
    "Unknown input",
    "미등록 tool·malformed subject·path escape·symlink·shell ambiguity",
  ],
  [
    "Approval",
    "Pending·expired·revoked·replayed·scope mismatch·wrong executor",
  ],
  [
    "Composition",
    "missing enforcer·Prompt deferral·policy reload·edit 뒤 crash",
  ],
  [
    "Outcome",
    "unauthorized execution 0 · deterministic login test receipt 존재",
  ],
] as const;

export default function ContextOverride() {
  return (
    <section id="context-override" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Override도 approval token도 Deny는 못 지운다</h2>
      <div className="not-prose my-8 min-w-0">
        <ShortExplainer spec={CP_OVERRIDE} />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>기존 본문에서 말한 <code>ContextOverride</code>라는 단일 기능은 pinned source에 없다. 실제로는 두 구조를 구분해야 한다.</p>
        <p>첫째, <code>PermissionContext</code>는 hook이나 higher-level orchestration이 현재 판정에 Deny·Ask·Allow 의견과 이유를 전달하는 임시 context다.</p>
        <p>둘째, <code>ApprovalTokenLedger</code>는 policy exception을 action과 actor·executor·resource·수명에 묶는 별도 in-memory ledger다.</p>
        <p>로그인 수정에서 pre-tool hook이 “이 edit는 허용해도 된다”고 말할 수는 있지만, 그 말이 host authority를 새로 만들지는 않는다. <code>denied_tools</code>와 deny rule은 context override보다 먼저 적용되고, Ask rule도 hook Allow로 건너뛰지 않는다. Hook의 전체 lifecycle과 신뢰 경계는 <a href="/cs/ai/claw-hooks">Claw hook 시스템</a>을 참고하면 된다.</p>
      </div>

      <div className="not-prose my-8 min-w-0">
        <OverrideViz />
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {OVERRIDES.map(([decision, result, boundary]) => (
          <div
            key={decision}
            className="grid min-w-0 gap-2 p-4 sm:grid-cols-[5rem_9rem_minmax(0,1fr)] sm:gap-5"
          >
            <code className="break-words text-xs font-bold text-primary">
              {decision}
            </code>
            <p className="break-words text-sm font-semibold">{result}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">
              {boundary}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Standalone ledger와 context override는 자동으로 연결되지 않는다</h3>
        <p>앞 절의 approval token ledger는 별도 module이며, 이 context override와 dispatch에 연결된 소비 경로는 확인되지 않는다. 따라서 hook Allow를 token 발급으로 간주하거나 token이 존재한다고 current override가 생긴다고 설명해서는 안 된다.</p>
<p>제안에서 정규화한 인수와 정책 버전, 승인 범위와 실행기가 모두 같은 작업을 가리키는지 기록으로 확인해야 한다. 정책 A에서 편집을 승인했더라도 실행 직전에 정책 B를 불러왔다면 기존 결정을 버리고 다시 판단한다.</p>
        <p>Call ID, arguments digest, matched rule/version, actor, expiry/use count와 effect digest를 연결하는 protocol은 <strong>필요한 hardening</strong>이지 pinned 구현 사실이 아니다.</p>

        <h3>권한 규칙을 바꾸기 전후에 같은 로그인 예시로 검사한다</h3>
        <p>비교할 두 버전의 전체 커밋 SHA를 기록한다. 요청과 작업 공간, 모델, 도구 목록과 정책 조건을 맞춘 뒤 아래 상황을 하나씩 재현한다. 금지된 작업은 한 번도 실행되지 않아야 한다. 편집을 허용했다면 같은 조건에서 결과를 재현할 수 있는 최종 검사 기록까지 남아야 한다.</p>
      </div>

      <div className="not-prose my-7 divide-y divide-border/70 rounded-lg border border-border/70">
        {RELEASE_CASES.map(([slice, check]) => (
          <div
            key={slice}
            className="grid min-w-0 grid-cols-1 gap-2 p-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-5"
          >
            <p className="break-words text-sm font-semibold">{slice}</p>
            <p className="break-words text-sm leading-6 text-muted-foreground">
              {check}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
<p>일부 사용자에게 먼저 배포한 뒤 승인 없는 실행, 예상 밖의 승인 요청, 잘못된 거절, 작업 결과나 검사 기록의 누락을 살핀다. 허용 기준을 넘으면 이전에 고정한 빌드와 정책 파일을 함께 복원한다.</p>
        <p>로그인 예시 한 건을 통과한 것만으로 운영 환경의 안전을 보장할 수 없다. 경로와 셸, 네트워크, 인증 정보, 실제 샌드박스에서의 전체 실행 과정은 따로 시험한다.</p>
      </div>
    </section>
  );
}
