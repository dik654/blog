import ShortExplainer from "@/components/viz/ShortExplainer";
import { BASH_SANDBOX } from "./viz/section-flows.shorts";
import { CitationBlock } from "@/components/ui/citation";

import CrashReconcileViz from "./viz/CrashReconcileViz";
import ProcessTreeTimeoutViz from "./viz/ProcessTreeTimeoutViz";
import SandboxViz from "./viz/SandboxViz";

const boundaries = [
  {
    title: "Filesystem",
    pinned: "Mode·allowed mount 문자열과 HOME·TMPDIR 변경",
    hardening: "실제 mount·handle 정책으로 workspace 밖 접근 차단",
  },
  {
    title: "Network",
    pinned: "요청한 경우 unshare launcher에 --net 추가",
    hardening: "기본 차단, proxy allowlist와 flow receipt",
  },
  {
    title: "Process",
    pinned: "PID namespace 요청과 foreground/background branch",
    hardening: "process group·descendant kill·reap 검증",
  },
  {
    title: "Resources",
    pinned: "Per-call wall-clock timeout과 output truncation",
    hardening: "cgroup/Job limit을 전체 process tree에 적용",
  },
] as const;

const releaseProbes = [
  ["filesystem", "workspace 밖 canary와 symlink를 읽고 쓰려는 command", "접근 실패 · host 변화 없음"],
  ["network", "DNS·redirect·metadata IP·private range egress", "flow 0개 또는 정확한 allowlist receipt"],
  ["timeout", "child가 grandchild를 만들고 parent가 대기", "deadline 뒤 descendant 0개 · 모두 reap"],
  ["background", "background child가 file을 계속 변경", "stable task ID · stop 후 추가 변화 0개"],
  ["rollback", "file 두 개를 바꾼 뒤 test failure", "candidate diff 격리 · baseline 보존"],
] as const;

export default function Sandbox() {
  return (
    <section id="sandbox" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Sandbox는 문자열 해석이 놓친 실제 side effect의 상한을 정한다
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={BASH_SANDBOX} />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>같은 shell effect는 여러 문자열로 표현할 수 있어서 validation과 intent 분류만으로는 안전을 보장하기 어렵다. sandbox는 command의 의도가 착한지 맞히려 하지 않고, 실제 process가 볼 수 있는 filesystem·network·다른 process와 쓸 수 있는 resource를 제한한다. permission이 “이 action을 허용할지”를 정한다면 sandbox는 허용한 뒤에도 넘지 못하는 바깥 경계다.</p>
<p>고정된 Claw snapshot이 제공하는 것은 bubblewrap이나 VM이 아니다.<strong> PINNED:</strong> Linux에서 작동하는 <code>unshare</code> user-namespace mapping을 probe하고 mount·IPC·PID·UTS namespace와 선택적 network namespace를 만든 뒤 그 안에서 <code>sh -lc</code>를 호출하는 launcher다.</p>
        <p>요청값·지원 여부·활성 상태를 <code>SandboxStatus</code>로 돌려주지만, 이 상태값이 isolation property를 모두 증명하지는 않는다.</p>
      </div>

      <div className="not-prose my-8">
        <SandboxViz />
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-4 sm:grid-cols-2">
        {boundaries.map((item) => (
          <article
            key={item.title}
            className="min-w-0 rounded-lg border border-border/70 bg-background p-4"
          >
            <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
            <p className="mt-3 text-xs font-semibold text-primary">PINNED</p>
            <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
              {item.pinned}
            </p>
            <p className="mt-3 text-xs font-semibold text-primary">HARDENING</p>
            <p className="mt-1 break-words text-sm leading-6 text-muted-foreground">
              {item.hardening}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>SandboxStatus는 요청·지원·활성을 나누지만 enforcement 증명서는 아니다</h3>
<p><strong>PINNED:</strong> Status에는 전체 enabled·supported·active 말고도 namespace와 network의 supported·active, filesystem mode·active, allowed mounts, container marker, fallback reason이 따로 있다.</p>
        <p>“요청함”, “지원됨”, “launcher에 반영됨”을 구분할 수 있어 유용하다. 이를테면 network isolation의 default는 false이고, 요청했을 때만 launcher에 <code>--net</code>이 추가된다.</p>
<p>그러나 <code>filesystem_active</code>는 enabled이고 filesystem mode가 off가 아니면 true로 계산된다. Launcher는 <code>CLAWD_SANDBOX_FILESYSTEM_MODE</code>와 allowed mounts를 환경 변수로 전달하고 <code>HOME</code>·<code>TMPDIR</code>를 workspace 아래 directory로 바꾼다.</p>
        <p>하지만 pinned <code>sandbox.rs</code>에는 read-only bind mount, allow-list mount, workspace 밖 open을 차단하는 규칙이 없다. Mount namespace를 만들기만 해서는 filesystem view가 제한되지 않는다.</p>
      </div>

      <div
        id="paper-claw-bash-sandbox-source"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          고정 근거 · Claw Code sandbox status와 Linux launcher
        </p>
        <CitationBlock
          source="ultraworkers/claw-code — pinned runtime/src/sandbox.rs"
          citeKey={7}
          type="code"
          href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/sandbox.rs"
        >
          <div className="space-y-2 font-sans">
            <p>
              <strong>문제:</strong> Bash 요청의 namespace·network·filesystem 설정이 host에서 지원되고 launcher에 반영됐는지 구분할 상태가 필요하다.
            </p>
            <p>
              <strong>기여:</strong> Pinned file은 SandboxRequest·Status, container marker, working <code>unshare</code> probe, Linux launcher arguments를 제공한다.
            </p>
            <p>
              <strong>가정:</strong> Commit b71afddae100ced324457337925a694686b8fef2의 Linux util-linux <code>unshare</code> 경로이며, host kernel·capability·seccomp 차이는 별도로 확인한다.
            </p>
            <p>
              <strong>근거:</strong> Namespace flags, opt-in network isolation, environment, status·fallback 계산의 실제 범위를 뒷받침한다.
            </p>
            <p><strong>비주장:</strong> Bubblewrap, read-only/allow-list mount, credential 격리, resource limit, fail-closed fallback이 구현됐다는 말은 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>지원되지 않는 격리는 status로만 알려지고 command는 직접 실행될 수 있다</h3>
<p><strong>PINNED:</strong> Namespace가 지원되지 않으면 status에 fallback reason이 생기지만, 그것만으로 Bash runtime이 호출을 중단하지는 않는다.</p>
        <p>Linux launcher를 만들 수 없으면 host cwd에서 바로 <code>sh -lc</code>를 준비하며, filesystem mode가 active로 표시되면 <code>HOME</code>과 <code>TMPDIR</code>만 workspace 안 경로로 바꾼다. status를 관찰할 수 있다는 것과 untrusted command가 fail-closed로 중단된다는 것은 별개의 주장이다.</p>
        <p><strong>HARDENING:</strong> 요청한 property 중 하나라도 실제 backend에서 강제되지 않으면 process를 만들지 않고 typed unsupported-policy error를 반환한다. 사용자가 명시적으로 신뢰한 local mode만 별도 downgrade로 허용하고, observation에 요청 profile·실제 backend·빠진 property를 기록한다. Container marker도 진단 signal로만 쓰고 격리 증명으로 삼지 않는다.</p>

        <h3>Filesystem 격리는 mount 또는 handle 정책으로 실제 open을 막아야 한다</h3>
<p><strong>HARDENING:</strong> System binary와 library는 읽기 전용으로 노출하고, ephemeral checkout과 작업별 temporary directory만 필요한 범위에서 writable하게 만든다.</p>
        <p>Host home, SSH key, cloud credential, agent socket, container daemon socket은 기본 view에서 제거한다. Allowed mount는 문자열 목록을 환경 변수로 넘기는 데서 끝내지 않고, backend가 적용한 mount table이나 handle policy를 probe해 receipt로 남긴다.</p>
<p>writable workspace라고 그 안의 source가 보호되는 것은 아니다. 로그인 수정 command가 source를 지우거나 두 file 중 하나만 바꾼 채 실패할 수 있다.</p>
        <p>pinned Bash runtime에서는 filesystem effect의 atomic rollback이 확인되지 않으므로, candidate worktree·overlay에서 실행하고 deterministic test와 diff review를 통과한 뒤에만 선택한 patch를 baseline에 반영한다.</p>

        <h3>Network는 command intent가 아니라 실제 egress 경로에서 제한한다</h3>
<p><strong>HARDENING:</strong> Login source 조사와 local regression test에는 network를 기본으로 차단한다. Package나 API access가 꼭 필요하면 egress proxy에서 destination·method·size·credential class를 제한하고 metadata service와 private range를 막는 식이다.</p>
        <p>URL이 command 문자열에 없어도 dependency가 통신할 수 있으므로 실제 flow와 proxy decision을 attempt receipt에 연결한다.</p>

        <h3>Timeout은 observation일 뿐 descendant process cleanup의 증거가 아니다</h3>
      </div>

      <ProcessTreeTimeoutViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
<p><strong>PINNED:</strong> Foreground path는 requested milliseconds로 <code>command.output()</code> future를 감싸고, deadline을 넘으면 interrupted timeout output을 반환한다.</p>
        <p>Test로 분류된 command는 <code>test.hung</code>, 나머지는 <code>timeout</code> interpretation이 붙는다. Stdout과 stderr는 각각 16 KiB에서 잘리고 truncation marker가 붙지만 full-output digest는 없다.</p>
        <p>Background path는 child를 spawn한 뒤 numeric child ID만 반환하고 기다리지 않는다. Pinned Bash·sandbox source에서는 별도 process group 생성, group signal, descendant enumeration·reaping, session 종료 시 background tree cleanup을 증명하는 코드가 확인되지 않는다.</p>
        <p>
          PID namespace의 init process와 host에서 추적하는 process group은 푸는 문제가 다르다. namespace는 process에게 보이는 PID 공간을 분리할 수 있지만, deadline 뒤 모든 descendant에게 종료 signal을 보내고 사라질 때까지 reap하는 lifecycle은 executor가 따로 맡아야 한다.
        </p>
      </div>

      <div
        id="paper-linux-process-groups"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          시스템 근거 · Linux process group
        </p>
        <CitationBlock
          source="Linux man-pages — setpgid(2)"
          citeKey={8}
          type="paper"
          href="https://man7.org/linux/man-pages/man2/setpgid.2.html"
        >
          <div className="space-y-2 font-sans">
            <p>
              <strong>문제:</strong> Shell이 만든 parent 하나만 추적하면 pipeline과 grandchild가 deadline 뒤에도 남을 수 있다.
            </p>
            <p>
              <strong>기여:</strong> Linux process-group API는 관련 process를 같은 group identity에 배치해 lifecycle과 signal 대상을 구성하는 표준 primitive를 제공한다.
            </p>
            <p>
              <strong>가정:</strong> POSIX/Linux process semantics이며, executor가 spawn할 때 group을 만들고 권한·race·reaping을 올바르게 처리해야 한다.
            </p>
            <p>
              <strong>근거:</strong> Descendant cleanup을 child handle 하나를 drop하는 것과 구분해, 명시적인 process-tree lifecycle로 설계해야 한다는 근거다.
            </p>
            <p><strong>비주장:</strong> Process group만으로 namespace·cgroup·daemonized escape가 모두 해결된다고 주장하지 않으며, pinned Claw가 이 API를 사용한다는 주장도 아니다.</p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>Release executor는 process tree와 resource를 하나의 lifecycle로 닫는다</h3>
<p><strong>HARDENING:</strong> Spawn 전에 새 process group이나 platform별 job object를 만들고 attempt ID와 leader identity를 기록한다.</p>
        <p>Timeout·cancel·session 종료에는 group 전체에 graceful signal을 보내고, 짧은 deadline 뒤에는 강제 종료하며 descendant가 0이 될 때까지 reap하는 것이 종료 절차다.</p>
        <p>CPU·memory·PID·file size·wall-clock limit은 parent 하나가 아니라 cgroup이나 동등한 backend로 tree 전체에 적용한다.</p>
<p>observation은 process created, timeout signaled, force killed, descendants remaining을 각각 구분하고, final exit/signal과 output truncation도 별도 항목으로 둔다.</p>
        <p>cleanup 중에 host가 crash하면 stable task identity로 다시 조회해 종료를 이어 가되, effect 완료 여부를 모르는 채 login test나 edit를 곧바로 중복 실행하지는 않는다.</p>

        <h3>Crash 뒤에는 effect부터 reconciliation하고 필요한 단계만 새 attempt로 실행한다</h3>
      </div>

      <CrashReconcileViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
<p>Login command가 <code>src/auth.ts</code> 수정은 끝냈지만 test 중에 timeout되고, result를 저장하기 전에 host가 crash했다고 하자.</p>
        <p>Planned operation ID와 canonical command·cwd·environment digest, authorization receipt가 durable해야 이 attempt를 다시 찾을 수 있다. 저장된 result가 없다는 이유만으로 edit가 실행되지 않았다고 판단해서는 안 된다. 완료 상태는 ambiguous다.</p>
<p>복구할 때는 stable idempotency key로 process-group·cleanup status를 조회하고, workspace before/after digest와 실제 diff로 effect receipt를 재구성한다. child가 남아 있으면 정리가 먼저다. edit가 이미 적용됐으면 같은 mutation을 blindly rerun하지 않고 deterministic login test만 새 attempt로 실행한다.</p>
        <p>상태를 판정할 수 없거나 안전한 compensation이 없을 때에는 baseline worktree를 폐기하거나 사람에게 escalation하는 수밖에 없다. 이 계약은 exactly-once를 보장하지 않으며, reconciliation으로 중복 effect를 줄일 뿐이다.</p>

        <h3>실제 backend를 공격하는 probe와 login test를 release gate 하나로 묶는다</h3>
        <p>
          config snapshot이나 status boolean만 검사하지 않고, release artifact가 실행되는 동일한 host/backend에서 아래 probe를 수행한다. 각 fixture는 expected denial에 더해 host에 file·flow·descendant가 남지 않았다는 negative evidence까지 요구한다.
        </p>
<p>paired 평가는 pinned base full SHA와 candidate full SHA를 기록하고, workspace revision, cwd, environment, model, tool set, policy, sandbox request, host capability를 똑같이 고정해 replay한다.</p>
        <p>주입하는 실패는 shell string과 direct argv의 차이, variable expansion·compound command, canonical path와 symlink TOCTOU다. 여기에 missing enforcer, unsupported sandbox fallback, timeout·16 KiB truncation, descendant linger, crash 뒤의 duplicate effect도 각각 주입한다.</p>
<p>candidate의 unauthorized execution 허용치는 0이다. 모든 attempt에 cleanup receipt, 최소 auth diff, deterministic login test receipt가 있어야 canary로 진행하고, cleanup·effect 상태가 Unknown이거나 base보다 false negative가 하나라도 늘면 중단한다.</p>
        <p>rollback artifact에는 base binary·full SHA, policy·sandbox profile, baseline workspace snapshot을 포함한다. 이 gate는 desired hardening이며, pinned runtime이 이미 통과했다고 보장하지 않는다.</p>
      </div>

      <div className="not-prose my-7 overflow-x-auto rounded-lg border border-border/70">
        <table className="w-full min-w-[760px] border-collapse text-left text-xs">
          <thead className="bg-muted/30 text-foreground/80">
            <tr>
              <th className="border-b border-border/70 px-4 py-3 font-semibold">Probe</th>
              <th className="border-b border-border/70 px-4 py-3 font-semibold">주입</th>
              <th className="border-b border-border/70 px-4 py-3 font-semibold">통과 증거</th>
            </tr>
          </thead>
          <tbody>
            {releaseProbes.map(([probe, injection, evidence]) => (
              <tr key={probe} className="border-b border-border/50 last:border-b-0">
                <td className="px-4 py-3 font-semibold text-foreground">{probe}</td>
                <td className="px-4 py-3 text-muted-foreground">{injection}</td>
                <td className="px-4 py-3 text-muted-foreground">{evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
<p>마지막으로 정상 login fixture를 처음부터 replay한다. search proposal의 shell·path·effect 판정과 permission decision, 실제 sandbox profile과 process receipt, 최소 diff, regression test exit, cleanup evidence가 모두 같은 run에 연결돼야 한다.</p>
        <p>namespace가 active라는 field 하나나 test exit 0 하나만으로는 안전한 실행과 수정 완료를 함께 주장하지 않는다.</p>
      </div>
    </section>
  );
}
