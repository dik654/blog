import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { PluginExecutionViz, PluginRegistryViz } from "./viz/ModernPluginViz";
import LifecycleOrderViz from "./viz/LifecycleOrderViz";
import ProcessBoundaryViz from "./viz/ProcessBoundaryViz";
import RegistryAggregationViz from "./viz/RegistryAggregationViz";
import ReloadGenerationViz from "./viz/ReloadGenerationViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PLUGIN_RELEASE_SHORT } from "./viz/release.shorts";

function Lead({ children }: { children: React.ReactNode }) {
  return <p className="text-lg leading-8 text-foreground/90">{children}</p>;
}

export default function ModernPluginArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">Plugin을 package부터 실행까지</p><h2 className="text-3xl font-bold tracking-tight">기능 묶음이자 host 권한으로 process를 띄우는 공급망 경계</h2></header>
        <PluginRegistryViz />
        <Lead>
          Claw plugin은 manifest에 metadata, hook, lifecycle command, tool, command를 적어 host의 기능을 넓힌다. “설치했다”는 상태 하나로는 부족하다. 어떤 source에서 어느 version을 가져왔는지, manifest가 유효한지, registry에서 enabled인지, initialize가 끝났는지, tool이 어떤 권한과 process 환경에서 실행되는지를 따로 봐야 한다.
        </Lead>
        <p>
          예시는 외부 plugin <code>acme/auth-lint@1.2.0</code> 하나로 고정한다. 로그인 401을 고친 뒤 <code>auth_lint</code> tool을 실행하는 plugin으로, <code>workspace-write</code> 권한을 선언하고 init·shutdown command와 PreToolUse hook 하나를 담고 있다. 설치부터 tool result까지 같은 identity가 유지되는지를 따라가 보자.
        </p>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>설명을 읽기 전에 세 가지를 먼저 예측해 보자.</p>
          <ol>
            <li>Manifest가 유효하고 settings에서 enabled이면 <code>auth-lint</code>의 init도 끝난 Ready 상태일까?</li>
            <li><code>requiredPermission=workspace-write</code>라는 선언만 있으면 unauthorized process 실행이 차단됐다고 볼 수 있을까?</li>
            <li>Reload 전후 version 문자열이 같으면 model이 본 tool schema와 실제 executor generation도 반드시 같을까?</li>
          </ol>
        </div>
        <ContentBoundary article="claw-plugin" />
      </section>

      <section id="manifest-registry" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">01 · Manifest와 registry</p><h2 className="mt-2 text-2xl font-bold">출처가 다른 builtin·bundled·external, tool name 충돌 검사는 함께</h2></header>
        <RegistryAggregationViz />
        <p>
          Pinned 구현은 Builtin, Bundled, External 세 종류를 구분한다. External manifest는 <code>.claude-plugin/plugin.json</code>에서 plugin의 신원(name·version·description), permission과 defaultEnabled, 그리고 hooks·lifecycle·tools·commands를 읽는다.
        </p>
        <p>
          필수 문자열, 중복 permission·entry, tool input schema, command path는 검증하지만 package signature나 publisher 신뢰까지 확인한다는 뜻은 아니다.
        </p>
        <p>
          Registry는 plugin ID로 정렬한 뒤 enabled plugin의 hook과 tool만 모은다. Tool에는 plugin별 namespace를 붙이지 않고 definition name으로 합치므로, 두 enabled plugin이 <code>auth_lint</code>를 정의하면 aggregation이 오류로 끝난다.
        </p>
        <p>
          조용한 last-wins 대신 충돌을 드러내는 것은 장점이다. 다만 duplicate plugin ID와 설치 source 우선순위가 모든 경로에서 하나의 generation으로 고정되는지는 따로 확인해야 한다.
        </p>
        <div className="overflow-x-auto rounded-lg border border-border"><table className="min-w-[740px] w-full text-sm"><thead className="bg-muted/50 text-left"><tr><th className="p-3">단계</th><th className="p-3">auth-lint 예시</th><th className="p-3">통과했다는 뜻</th><th className="p-3">아직 보장하지 않는 것</th></tr></thead><tbody className="divide-y divide-border text-muted-foreground"><tr><td className="p-3">Discover</td><td className="p-3">External path 발견</td><td className="p-3">후보 root가 있음</td><td className="p-3">신뢰된 publisher</td></tr><tr><td className="p-3">Validate</td><td className="p-3">schema·path 유효</td><td className="p-3">manifest 형식 통과</td><td className="p-3">command의 실제 effect</td></tr><tr><td className="p-3">Enable</td><td className="p-3">settings true</td><td className="p-3">aggregation 대상</td><td className="p-3">init 성공·ready</td></tr><tr><td className="p-3">Register</td><td className="p-3">auth_lint unique</td><td className="p-3">model 목록에 합류 가능</td><td className="p-3">권한 enforcement·격리</td></tr></tbody></table></div>
        <div id="paper-claw-plugin-source"><CitationBlock type="code" source="Claw Code · pinned plugins crate" citeKey={1} href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/plugins/src/lib.rs">
          <p>
            <strong>문제:</strong> Plugin 종류·manifest·설치 registry·tool execution·lifecycle이 실제로 어디까지 구현됐는지 확인해야 한다.
          </p>
          <p>
            <strong>기여:</strong> PluginKind, manifest validation, enabled aggregation, tool name collision, process 실행과 init/shutdown 순서를 pinned source 하나에서 볼 수 있다.
          </p>
          <p>
            <strong>전제와 근거 범위:</strong> commit b71afdd…의 source와 test에 한정한다. Package signature, sandbox, permission enforcement, atomic install·rollback은 인증하지 않는다.
          </p>
        </CitationBlock></div>
      </section>

      <section id="tool-execution" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">02 · Tool execution</p><h2 className="mt-2 text-2xl font-bold">requiredPermission은 선언일 뿐, 차단은 executor 앞 enforcement의 몫</h2></header>
        <PluginExecutionViz />
        <p>
          Tool manifest는 <code>read-only</code>, <code>workspace-write</code>, <code>danger-full-access</code> 가운데 하나를 요구하며, 값을 생략하면 pinned parser의 default는 가장 강한 <code>danger-full-access</code>다.
        </p>
        <p>
          그런데 <code>PluginTool.execute</code> 자체는 이 label을 검사하는 permission enforcer를 부르지 않고 command와 args로 process를 시작한다. label이 있다는 사실과 unauthorized execution이 불가능하다는 주장은 나눠 봐야 한다.
        </p>
        <ProcessBoundaryViz />
        <p>
          Input JSON은 stdin으로 쓰고 environment에 <code>CLAWD_PLUGIN_ID</code>, <code>CLAWD_PLUGIN_NAME</code>, <code>CLAWD_TOOL_NAME</code>, <code>CLAWD_TOOL_INPUT</code>을 더한다. Plugin root가 있으면 current directory와 <code>CLAWD_PLUGIN_ROOT</code>도 설정한다.
        </p>
        <p>
          부모 environment는 기본으로 상속되며, stdout·stderr를 모아 process가 끝날 때까지 기다린다. 이 함수 안에서는 timeout·output limit·process group·sandbox가 보이지 않는다.
        </p>
        <p>
          Auth-lint가 workspace-write를 선언했다면 host는 canonical input, plugin ID·version·tool schema digest, policy generation, approval을 한데 묶어 실행 직전에 다시 검사해야 한다. Plugin command가 다른 executable을 띄우거나 symlink target을 바꾸는 일까지는 label 하나로 설명되지 않으니 실제 effect receipt도 필요하다.
        </p>
      </section>

      <section id="lifecycle" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">03 · Lifecycle과 degraded</p><h2 className="mt-2 text-2xl font-bold">init은 정방향, shutdown은 역방향이어도 rollback transaction은 아니다</h2></header>
        <LifecycleOrderViz />
        <p>
          Registry initialize는 enabled plugin을 정렬된 순서대로 validate하고 init command를 실행하며, shutdown은 그 반대 순서로 실행한다. Dependency를 쌓은 역순으로 내린다는 기본 원칙에는 맞다.
        </p>
        <p>
          하지만 세 번째 plugin의 init이 실패했을 때 앞의 두 plugin이 자동으로 rollback됐다는 근거는 따로 확인해야 한다. Lifecycle command도 shell process와 외부 effect를 만들 수 있기 때문이다.
        </p>
        <ExplainedFormula
          question="세 plugin 가운데 두 개만 ready라면 registry 가용 비율은 얼마인가?"
          idea={<>Expected plugin 세 개 가운데 tool을 안전하게 제공하는 ready plugin이 두 개라면 값은 2/3다. degraded 정도를 보여 주는 진단일 뿐이어서, 남은 두 plugin의 기능이면 충분하다는 안전 보장은 되지 않는다.</>}
          formula={String.raw`A_{plugin}=\frac{N_{ready}}{N_{expected}}=\frac{2}{3}\approx 0.667`}
          annotatedFormula={String.raw`A_{plugin}=\frac{\underbrace{N_{ready}}_{\text{검증 통과 plugin}}}{\underbrace{N_{expected}}_{\text{manifest 기대 수}}}=\underbrace{\frac{2}{3}\approx 0.667}_{\text{degraded 진단값}}`}
          mobileFormula={String.raw`\begin{gathered}A_{plugin}=\frac{\underbrace{N_{ready}}_{\text{검증 통과 plugin}}}{\underbrace{N_{expected}}_{\text{manifest 기대 수}}}\\[13pt]=\underbrace{\frac{2}{3}\approx 0.667}_{\text{degraded 진단값}}\end{gathered}`}
          operations={[
            { expression: String.raw`\frac{N_{ready}}{N_{expected}}`, annotation: ["validation·init·health를 통과한","plugin을 manifest의 기대 수로 나눔"] },
            { expression: String.raw`\frac{2}{3}\approx 0.667`, annotation: ["3개 중 2개 ready면 0.667","필수 auth-lint가 빠져도 같은 값이라","안전 보장이 아닌 진단으로만 읽는다"] },
          ]}
          terms={[
            { symbol: "N_{ready}", name: "Ready plugin 수", description: "Validation과 initialize를 통과해 현재 generation에서 tool을 제공할 수 있는 plugin의 수다." },
            { symbol: "N_{expected}", name: "Expected plugin 수", description: "고정해 둔 배포 manifest에서 활성화되어야 하는 전체 plugin의 수다." },
            { symbol: "A_{plugin}", name: "Plugin availability ratio", description: "현재 registry가 기대한 plugin 집합을 얼마나 제공하는지 보여 주는 진단 비율이다." },
          ]}
          assumptions={["Expected 집합과 version은 deployment manifest에 고정해 둔다.", "Ready는 enabled만으로는 되지 않고 validation·init·health를 통과한 상태다.", "Plugin마다의 중요도와 기능 대체 가능성은 이 단순 비율에 담지 않는다."]}
          interpretation="0.667만 보고 서비스를 열면 필수 auth-lint가 빠진 상태를 놓칠 수 있다. 그래서 필수 capability별 readiness와 degraded 허용 정책을 함께 기록해야 한다."
        />
        <ReloadGenerationViz />
        <p>
          별도 lifecycle module에 있는 healthcheck·degraded type도 active registry에 실제로 연결되는지 확인해야 한다. “타입이 있다”는 말은 “모든 plugin call 전에 health generation을 검사한다”는 말과 다르다. Reload할 때는 model이 본 old schema와 새 executor가 섞이지 않도록 old generation을 drain하거나 stale call을 거부해야 한다.
        </p>
        <div id="paper-slsa"><CitationBlock source="SLSA · Supply-chain levels and provenance" citeKey={2} href="https://slsa.dev/spec/v1.2/levels">
          <p>
            <strong>문제:</strong> 외부 package가 어디서 어떤 build를 거쳐 나왔는지 알고 변조 위험을 줄여야 한다.
          </p>
          <p>
            <strong>기여:</strong> Build provenance와 공급망 보증 수준을 단계적으로 높이는 공통 vocabulary를 제공한다.
          </p>
          <p>
            <strong>전제와 근거 범위:</strong> 일반 supply-chain 설계의 근거다. Claw external plugin이 SLSA 수준을 충족한다거나 manifest validation이 provenance 검증을 대신한다는 뜻은 아니다.
          </p>
        </CitationBlock></div>
      </section>

      <section id="release-gate" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">04 · 역검사와 배포</p><h2 className="mt-2 text-2xl font-bold">package부터 lifecycle까지 같은 identity로 묶는 검증</h2></header>
        <ShortExplainer spec={PLUGIN_RELEASE_SHORT} />
        <p>
          기초 문제 여섯 개는 세 PluginKind, manifest path와 핵심 field, enabled aggregation, duplicate tool name, permission default, stdin·environment·exit result를 묻는다.
        </p>
        <p>
          심화 문제 네 개는 공급망 provenance, 빠진 enforcer, partial init rollback, reload generation을 다룬다. 모두 앞의 auth-lint 예시와 2/3 계산만으로 답할 수 있어야 한다.
        </p>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">Release gate:</strong> Plugin archive digest·publisher/provenance·manifest·host full SHA를 고정하고 malformed schema, missing path, duplicate tool, omitted permission, init 2/3 실패, shutdown 실패, timeout, oversized output, child descendant, reload 중 stale call을 주입한다. Base/candidate의 registry generation·실행 승인·process identity·effect receipt·cleanup을 비교하고, 권한 label만 있을 뿐 enforcement receipt가 없으면 배포하지 않는다.</aside>
      </section>
    </article>
  );
}
