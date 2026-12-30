import ShortExplainer from "@/components/viz/ShortExplainer";
import { FO_VERSION_SHORT } from "./viz/version.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import ReadRangeViz from "./viz/ReadRangeViz";

const currentOperations = [
  ["read_file", "10 MB 이하 text를 line offset·limit으로 반환한다"],
  ["write_file", "10 MB 이하 content를 fs::write로 생성하거나 전체 교체한다"],
  ["edit_file", "old_string의 첫 occurrence 또는 replace_all 결과를 직접 쓴다"],
  ["workspace wrapper", "canonicalized path가 root prefix인지 먼저 확인한다"],
] as const;

export default function ReadWrite() {
  return (
    <section id="read-write" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">
        현재 read·write·edit 계약을 확인하고 versioned update를 설계한다
      </h2>

      <div className="not-prose my-8">
        <ShortExplainer spec={FO_VERSION_SHORT} />
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p className="leading-7">
          에이전트가 파일을 읽었을 때의 내용을 <strong>스냅숏</strong>이라고 한다.
          에이전트가 수정안을 만드는 동안 다른 프로그램도 같은 파일을 고칠 수 있다.
          따라서 어느 시점의 내용을 읽었는지, 수정안을 적용할 때도
          그 내용이 그대로인지 따로 확인해야 한다.
        </p>
        <p className="leading-7">
          pinned 구현의 read는 10 MB보다 큰 파일과 첫 8 KiB에 NUL byte가 있는
          파일을 거부하고, UTF-8 text를 line 단위로 자른다. 반면 write와 edit는
          expected version을 받지 않고 <code>fs::write</code>로 바로 갱신한다.
          <code>replace_all=false</code>인 edit는 match가 여러 개여도 첫 occurrence를
          바꾸므로 unique-match 계약도 아니다.
        </p>
      </div>

      <div className="not-prose my-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {currentOperations.map(([title, body]) => (
          <article
            key={title}
            className="min-w-0 rounded-lg border border-border/70 bg-card p-4"
          >
            <h4 className="break-words text-sm font-bold text-foreground">{title}</h4>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p>
          </article>
        ))}
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 className="text-xl font-semibold mt-8 mb-3">
          read_file의 offset과 limit은 line 기준이다
        </h3>
        <div className="not-prose my-8">
          <ReadRangeViz />
        </div>
        <p className="leading-7">
          구현은 전체 text를 읽어 <code>lines()</code>로 나눈 뒤 zero-based offset에서
          최대 limit개 line을 고른다. 결과의 <code>startLine</code>은 사람이
          읽는 one-based 번호이고 <code>numLines</code>와
          <code>totalLines</code>도 함께 돌려준다. Offset이 끝을 넘으면 오류가
          아니라 빈 range가 된다.
        </p>
        <p className="leading-7">
          UTF-8 문서에서 몇 줄씩 읽을 때는 편하지만, 바이너리나 아주 큰 문서를 읽을 때는 제약이 있다.
          고른 줄을 <code>\n</code>으로 다시 잇기 때문에 원래 줄바꿈이 CRLF였는지,
          마지막 줄 끝에도 줄바꿈이 있었는지까지 그대로 복원하기는 어렵다.
          파일 정보를 확인할 때, 바이너리인지 판정할 때, 실제 내용을 읽을 때 파일을 각각 연다.
          세 번의 작업 사이에 파일이 달라질 수도 있다.
        </p>

        <h3 className="text-xl font-semibold mt-8 mb-3">
          현재 write와 edit는 overwrite 의도를 조건으로 받지 않는다
        </h3>
        <p className="leading-7">
          <code>write_file</code>은 missing parent를 만들고, 기존 content를 읽을 수
          있으면 update, 아니면 create로 보고한 뒤 새 content를 쓴다. 대상이
          원래 없었어야 하는지, 읽은 version과 같은지, rename이 atomic했는지는
          요청에 담을 방법이 없다. 반환되는 patch와 original content는 사후
          설명일 뿐 적용 전 precondition이 아니다.
        </p>
        <p className="leading-7">
          <code>edit_file</code>은 old와 new가 같거나 old가 없으면 실패한다.
          그러나 기본 mode는 첫 match만 바꾸고, <code>replace_all</code>은 예상
          occurrence 수를 받지 않은 채 모두 바꾼다. 그래서 같은 문구가 여러 함수에 있는
          adversarial fixture에서 원하지 않은 위치가 바뀌는지 반드시 확인해야
          한다.
        </p>

        <ExplainedFormula
          question="Agent가 읽은 뒤 파일이 바뀌었다면 stale edit는 어떻게 막을까?"
          idea={<>읽은 content의 digest를 expected version으로 요청에 넣고, 적용 직전 현재 content의 digest가 같을 때만 replacement를 만든다. 다르면 자동으로 덮어쓰지 않고 새 snapshot을 읽게 한다.</>}
          formula={String.raw`\operatorname{apply}\iff H(C_{\mathrm{current}})=H(C_{\mathrm{expected}})`}
          annotatedFormula={String.raw`\underbrace{\operatorname{apply}}_{\text{교체 진행}}\iff \underbrace{H(C_{\mathrm{current}})}_{\text{적용 직전 파일 digest}}=\underbrace{H(C_{\mathrm{expected}})}_{\text{agent가 읽은 snapshot digest}}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{\operatorname{apply}}_{\text{교체 진행}}\\[11pt]\iff \underbrace{H(C_{\mathrm{current}})}_{\text{적용 직전 파일 digest}}\\[11pt]=\underbrace{H(C_{\mathrm{expected}})}_{\substack{\text{agent가 읽은}\\[2pt]\text{snapshot digest}}}\end{gathered}`}
          operations={[
            { expression: String.raw`H(C_{\mathrm{current}})`, annotation: ["교체 직전에 현재 file bytes를", "다시 읽어 version digest를 만든다"] },
            { expression: String.raw`H(C_{\mathrm{expected}})`, annotation: ["edit를 계산할 때 읽은 digest와 같을 때만", "temporary file·rename으로 진행하고,", "다르면 stale input으로 실패시킨다"] },
          ]}
          terms={[
            { symbol: "C_{current}", name: "current bytes", description: "변경을 적용하기 직전에 관찰한 현재 file bytes다." },
            { symbol: "C_{expected}", name: "expected snapshot", description: "Agent가 edit를 계산할 때 읽었던 file bytes다." },
            { symbol: "H", name: "version digest", description: "같은 bytes에 같은 version 값을 만드는 충돌 저항성 hash다." },
            { symbol: "apply", name: "conditional mutation", description: "조건이 참일 때만 temporary file과 rename 단계로 넘어가는 결정이다." },
          ]}
          assumptions={[
            "Digest 비교와 실제 replacement open 사이의 filesystem race를 handle-bound operation 또는 locking으로 막는다.",
            "Encoding·newline normalization 전후 중 어느 bytes를 version으로 삼는지 고정한다.",
            "한 file의 conditional replace를 여러 file transaction과 혼동하지 않는다.",
          ]}
          interpretation="같다면 읽었던 snapshot이 아직 현재 version일 가능성을 확인한 것이고, 다르면 stale input으로 실패해야 한다. Hash 비교만 더한다고 검사와 사용 사이의 symlink·rename race까지 저절로 사라지지는 않는다."
        />

        <h3 className="text-xl font-semibold mt-8 mb-3">
          Versioned update는 아직 구현 사실이 아니라 hardening 목표다
        </h3>
        <p className="leading-7">
          개선한 API라면 create-only와 replace-existing을 나누고 edit에는 expected digest와 expected match count를 받는다. 새
          content는 같은 directory의 temporary file에 쓰고 permission·encoding을 확인한 다음 rename한다. crash durability가
          필요하면 file과 parent directory의 fsync policy도 따로 정해 둔다.
        </p>
        <p className="leading-7">
          atomic rename은 한 file의 이름 교체를 한순간처럼 보이게 할 뿐, 여러 file 변경 전체를 transaction으로 만들지는 않는다. release test는
          concurrent writer, process crash, full disk, permission error, symlink swap을 주입해 original과
          complete replacement 중 하나만 남는지 검증한다.
        </p>
      </div>
    </section>
  );
}
