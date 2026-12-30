import PathAttackVectorsViz from "./viz/PathAttackVectorsViz";
import SymlinkEscapeViz from "./viz/SymlinkEscapeViz";
import CheckUseRaceViz from "./viz/CheckUseRaceViz";
import { CitationBlock } from "@/components/ui/citation";

const platformRisks = [
  ["POSIX", "symlink·hard link·mount point·rename race"],
  ["Windows", "junction·reparse point·UNC·device path·case folding"],
  ["New path", "존재하지 않아 final target을 canonicalize할 수 없음"],
  ["Shared FS", "다른 process가 검사와 open 사이에 parent를 교체"],
] as const;

export default function Boundary() {
  return (
    <section id="boundary" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        경로를 확인한 파일과 실제로 연 파일이 같을까?
      </h2>

      <div className="not-prose my-8 min-w-0">
        <SymlinkEscapeViz />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          <code>workspace/foo</code>처럼 보이는 path도 <code>..</code>, symlink,
          junction, mount를 따라가면 전혀 다른 target을 가리킬 수 있다.
          입력 문자열을 다듬는 lexical normalization은 꼭 필요한 첫
          단계지만 실제 filesystem target이 boundary 안이라는 보장까지 주지는 않는다.
        </p>
        <p className="leading-7">
          경로의 접근 권한을 확인할 때는 실제 대상과 경로를 구성하는 폴더를 확인한다. 파일을 여는 동안 대상이 바뀌는 문제와 샌드박스의 마운트 범위도 따로 다룬다.
          검사마다 확인하는 대상이 다르므로 문자열 앞부분이나 차단 목록만 대조해서는 충분하지 않다.
        </p>
        <p className="leading-7">
          여기서 살펴보는 판본은 파일이 이미 있으면 실제 경로를 구한다.
          그런 다음 Rust의 <code>Path::starts_with</code>로 이 경로가 작업 폴더의 실제 경로에서 시작하는지
          폴더 이름을 하나씩 구분해 확인한다.
        </p>
        <p className="leading-7">
          단순 문자열 prefix보다는 강하지만, 검사 뒤 실제
          read·write가 path를 다시 resolve하므로 check-use race가 남는다. Missing
          target은 parent canonicalization이 실패하면 lexical parent를 쓸 수
          있어서 nested create의 보장은 더 약하다.
        </p>


        <div className="not-prose my-8">
          <PathAttackVectorsViz />
        </div>
      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {platformRisks.map(([title, body]) => (
          <article
            key={title}
            className="min-w-0 rounded-lg border border-border/70 bg-card p-4"
          >
            <h4 className="text-sm font-bold text-foreground">{title}</h4>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              {body}
            </p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          containment는 path component로 비교한다
        </h3>
        <p className="leading-7">
          <code>/work/app</code>과 <code>/work/application</code>은 앞부분의 글자가 같다.
          하지만 두 폴더는 이름이 다르므로 두 번째 폴더가 첫 번째 폴더에 속하지 않는다.
          운영체제가 경로 구분자와 대소문자, 볼륨을 처리하는 방식에 맞춰 경로를 정리해야 한다.
          그런 다음 대상이 작업 폴더 안에 있는지 폴더 단위로 비교한다.
          절대 경로로 받은 경우에도 허용된 폴더 안에 있는지 확인한다.
        </p>
        <p className="leading-7">
          Windows에서는 UNC와 device namespace, drive-relative path, junction,
          reparse point를 따로 처리해야 한다. POSIX의 canonicalize 동작을
          그대로 옮겨 왔다고 가정하지 말고 platform별 test corpus를 둔다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          새 file은 가장 가까운 기존 parent에서 시작한다
        </h3>
        <p className="leading-7">
          아직 없는 target은 final path를 canonicalize할 수 없다.
          가장 가까운 기존 parent를 canonicalize해 boundary 안인지 확인한 뒤,
          남은 component에 <code>..</code>, separator, platform special name이
          없는지 검사한다. 생성 mode에는 기존 target을 따라가지 않는 옵션을
          쓴다.
        </p>
        <p className="leading-7">
          parent directory까지 만들어야 한다면 component를 순서대로 만들면서, 열린
          directory handle을 기준으로 다음 component를 처리한다. 전체 문자열을
          다시 resolve하는 방식은 중간 directory가 바뀌는 race에 취약하다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          canonicalize와 open 사이의 race를 줄인다
        </h3>
        <div className="not-prose my-8">
          <CheckUseRaceViz />
        </div>
        <p className="leading-7">
          공격자가 검사 뒤에 symlink를 바꾸면 canonicalize 결과가 안전했어도 실제
          open은 boundary 밖으로 갈 수 있다. Linux에서는 threat model에 따라
          directory fd와 <code>openat2</code>의 <code>RESOLVE_BENEATH</code>,
          <code>RESOLVE_NO_SYMLINKS</code> 같은 기능을 검토하고, 다른
          platform에서는 handle 기반 API와 final object identity 재검증을
          쓴다.
        </p>
        <p className="leading-7">
          이 문제가 TOCTOU이고 portable string code만으로는 완전히 없애기
          어렵다. writable mount 자체를 workspace로 제한한 sandbox를 마지막
          경계로 두면 application 수준의 검사가 실패해도 피해가 host 전체로
          번지는 것을 줄일 수 있다.
        </p>

        <div id="paper-openat2-boundary" className="scroll-mt-24">
          <CitationBlock
            source="Linux openat2(2) — pathname resolution restrictions"
            href="https://man7.org/linux/man-pages/man2/openat2.2.html"
            citeKey={2}
          >
            <p>
              <strong>문제:</strong> untrusted path를 directory handle 아래에서
              resolve할 때 escape와 symlink traversal을 어떻게 제한할까.
              <strong> 기여:</strong> <code>RESOLVE_BENEATH</code>,
              <code>RESOLVE_IN_ROOT</code>, <code>RESOLVE_NO_SYMLINKS</code> 같은
              kernel-enforced resolution flag를 정의한다.
            </p>
            <p>
              <strong>전제:</strong>
              Linux kernel 지원, trusted dirfd, 필요한 link policy를 고정한다.
              <strong> 근거 범위:</strong> 한 open operation의 Linux pathname
              resolution이다. <strong>일반화 금지:</strong> Windows·macOS portable
              API, authorization policy, content version, multi-file transaction까지
              제공하는 것은 아니다.
            </p>
          </CitationBlock>
        </div>

        <div id="paper-cwe-toctou" className="scroll-mt-24">
          <CitationBlock
            source="CWE-367 — Time-of-check Time-of-use Race Condition"
            href="https://cwe.mitre.org/data/definitions/367.html"
            citeKey={3}
          >
            <p>
              <strong>문제:</strong> resource를 검사한 뒤 사용하기 전에 상태가
              바뀌면 검사가 무효가 된다. <strong>기여:</strong> check와 use 사이의
              window를 줄이고 같은 handle·locking 등으로 상태 결합을 강화하는
              weakness model을 제공한다.
            </p>
            <p>
              <strong>전제:</strong> 공격자나 다른
              process가 그 사이에 resource를 바꿀 수 있다. <strong>근거 범위:</strong>
              race weakness와 mitigation 방향이다. <strong>일반화 금지:</strong>
              canonicalize 한 번, hash 비교 한 번, 특정 OS API 하나가 모든
              filesystem race를 없앤다는 증거는 아니다.
            </p>
          </CitationBlock>
        </div>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          민감 file 정책과 workspace containment를 분리한다
        </h3>
        <p className="leading-7">
          <code>.env</code>, private key, <code>.git</code> 내부 file은
          workspace 안에 있어도 읽기·수정을 제한할 수 있다. 이것은 boundary
          check가 아니라 resource policy이므로 path containment를 통과한 뒤 별도
          rule로 판정하고 사용자에게 정확한 reason을 보여 준다.
        </p>
        <p className="leading-7">
          blacklist에 없는 이름이라고 안전한 것은 아니다. secret scanner와
          repository metadata는 보조 evidence로만 쓰고, 최소
          권한·approval·read-only mount를 기본 경계로 둔다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          audit에는 입력과 실제 target을 함께 남긴다
        </h3>
        <p className="leading-7">
          incident를 재현하려면 사용자가 준 relative path, canonical resource,
          operation, decision, final object identity가 필요하다. 다만
          username, secret path, file content는 redaction하고 access-controlled
          detail로 분리한다.
        </p>
      </div>
    </section>
  );
}
