import ShortExplainer from "@/components/viz/ShortExplainer";
import { FO_FLOW_SHORT } from "./viz/file-flow.shorts";
import { CitationBlock } from "@/components/ui/citation";
import ReadWriteViz from "./viz/ReadWriteViz";
import StaleEditViz from "./viz/StaleEditViz";

const operations = [
  ["read_file", "읽기", "offset과 limit으로 필요한 구간만 가져온다."],
  ["glob_search", "탐색", "파일 이름 패턴으로 후보를 좁힌다."],
  ["grep_search", "탐색", "파일 내용에서 문자열이나 정규식을 찾는다."],
  ["write_file", "변경", "새 파일을 만들거나 전체 내용을 교체한다."],
  ["edit_file", "변경", "기존 내용의 정확한 위치를 찾아 일부를 수정한다."],
];

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        파일 도구는 탐색과 변경을 분리한다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={FO_FLOW_SHORT} />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          코딩 에이전트가 파일시스템 전체를 한 번에 읽으면 비용도 크고 안전하지도 않다. 먼저 파일 이름과 내용을 검색해 후보를 좁히고, 필요한 구간만 읽은 뒤 정확한 대상을 확인해
          수정해야 하는데, Claw Code의 파일 도구는 이 과정을 작은 연산으로 나눠 놓았다.
        </p>
        <p>
          기준은 commit <code>b71afdd</code>다. 현재 구현은
          10 MB read cap, NUL byte 기반 binary 차단, line offset·limit, hard-coded
          directory 제외, glob 최대 100개와 regex grep을 제공한다. 반면 쓰기와
          edit는 expected digest나 atomic rename을 요구하지 않고 file을 직접 갱신하므로,
          현재 기능과 production hardening은 따로 읽어야 한다.
        </p>
        <p>
          Agent가 <code>src/auth.ts</code>를 읽어 digest <code>h1</code>을 얻은 뒤 다른 process가 같은 file을 <code>h2</code>로 바꿨다고
          해 보자. Agent는 여전히 h1을 보고 만든 <code>old_string</code> edit를 내는데, 그 문자열은 지금 file 안에 두 번 있다.
        </p>
        <p>그림을 보기 전에 세 가지를 짐작해 보자.</p>
        <ol>
          <li>Pinned <code>edit_file</code>은 적용 전에 현재 digest가 h1인지 확인할까?</li>
          <li><code>replace_all=false</code>이면 두 match를 모두 거부할까, 아니면 첫 occurrence를 바꿀까?</li>
          <li>Expected digest만 추가하면 temporary file·atomic rename과 path race 문제까지 함께 풀릴까?</li>
        </ol>
        <StaleEditViz />
        <p>
          답은 이렇다. Pinned <code>edit_file</code>은 expected
          digest를 받지 않아서 h1과 h2를 비교하지 않고,{" "}
          <code>replace_all=false</code>여도 match가 둘이라는 이유로 거부하지 않은 채 첫
          occurrence를 바꿔 바로 쓴다.
        </p>
        <p>
          Expected digest를 넣으면 낡은 edit는
          거부할 수 있지만 temporary file·atomic rename과 검사·사용 사이의 path
          race까지 풀리지는 않으니 따로 설계해야 한다. 근거는{" "}
          <strong>Version을 확인하는 읽기·쓰기·수정</strong> 절에서 자세히 본다.
        </p>
        <ReadWriteViz />

        <div id="paper-claw-file-ops-source" className="scroll-mt-24">
          <CitationBlock
            source="Claw Code file operations @ b71afdd"
            href="https://github.com/ultraworkers/claw-code/blob/b71afddae100ced324457337925a694686b8fef2/rust/crates/runtime/src/file_ops.rs"
            citeKey={1}
            type="code"
          >
            <p>
              <strong>문제:</strong> workspace 안에서 bounded read, write, edit,
              glob과 grep primitive를 제공하는 것이 과제다. <strong>기여:</strong> pinned
              source는 line range, size·binary guard, canonical containment,
              WalkDir glob과 regex scan을 구현한다.
            </p>
            <p>
              <strong>전제:</strong> commit,
              canonical workspace root, file tree와 request를 고정한다.
              <strong> 근거 범위:</strong> 이 source와 unit test의 실제 동작이다.
              <strong> 일반화 금지:</strong> handle-bound open, expected digest,
              unique edit, atomic replacement, stable cursor·snapshot과 multi-file
              transaction까지 구현됐다는 뜻은 아니다.
            </p>
          </CitationBlock>
        </div>
      </div>

      <div className="not-prose my-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {operations.map(([name, kind, description]) => (
          <div key={name} className="min-w-0 rounded-lg border bg-card p-4">
            <span className="text-xs font-medium text-muted-foreground">
              {kind}
            </span>
            <code className="mt-1 block break-words text-sm font-semibold text-primary">
              {name}
            </code>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              {description}
            </p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          상대 경로도 최종 대상은 절대 경로로 판정한다
        </h3>
        <p>
          사용자가 지정한 워크스페이스를 기준점으로 삼아 입력 경로를 정규화한
          다음, 최종 대상이 그 경계 안에 있는지 확인해야 한다. 단순 문자열
          <code>startsWith</code> 비교는 <code>..</code>, 비슷한 접두사
          디렉터리, 심볼릭 링크에 뚫릴 수 있으므로 경로 컴포넌트와 실제
          파일시스템 대상을 보고 검사해야 한다.
        </p>
        <p>
          새 파일은 아직 <code>canonicalize</code>할 수 없다는 점도 중요하다.
          이때는 가장 가까운 기존 부모 디렉터리를 canonicalize한 뒤 새 파일명을
          붙이고, 쓰기 직전에도 심볼릭 링크가 바뀌지 않았는지 확인해야 한다.
          검사와 사용 사이에 대상이 바뀌는 TOCTOU 문제까지 완전히 막으려면 OS의
          디렉터리 핸들 기반 API나 샌드박스가 필요하다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          블랙리스트는 보조 정책일 뿐이다
        </h3>
        <p>
          <code>.env</code>, 개인 키, 버전 관리 내부 파일처럼 자주 보호하는
          패턴을 차단하면 실수는 줄어든다. 그러나 파일명만으로 민감도를
          다 알 수 없고 새 패턴도 계속 생기므로 블랙리스트만으로는 안전을
          보장하지 못한다. 워크스페이스 경계, 최소 권한, 사용자 승인, 읽기
          전용 마운트 같은 더 강한 경계 위에 보조 규칙으로 얹는 편이 맞다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">이어지는 순서</h3>
        <p>
          <strong>읽기와 쓰기</strong>에서 현재의 부분 읽기·직접 쓰기가 원자적 교체
          hardening과 어떻게 다른지 본 뒤,{" "}
          <strong>검색</strong>에서 큰 저장소의 후보를 줄여 가는 흐름을 살핀다. 마지막{" "}
          <strong>경계 검사</strong>에서는 경로 정규화, 심볼릭
          링크, 보호 패턴이 각각 어떤 공격과 실수를 막는지 가른다.
        </p>
      </div>
    </section>
  );
}
