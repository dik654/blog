import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_3, SECTION_4, SECTION_5, SECTION_6, SECTION_8, SECTION_9, SECTION_11 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { currentCodeRefs, RISC0_COMMIT } from "./currentCodeRefs";
import { currentRisc0Tree } from "./currentFileTree";
import { Risc0ReceiptViz } from "./Risc0ReceiptViz";
import ClaimDigestViz from "./viz/ClaimDigestViz";
import SegmentChainViz from "./viz/SegmentChainViz";

const HELLO = `https://github.com/risc0/risc0/tree/${RISC0_COMMIT}/examples/hello-world`;
const RECEIPT = `https://github.com/risc0/risc0/blob/${RISC0_COMMIT}/risc0/zkvm/src/receipt.rs`;
const CLAIM = `https://github.com/risc0/risc0/blob/${RISC0_COMMIT}/risc0/zkvm/src/claim/receipt.rs`;

export default function ModernRisc0() {
  const sidebar = useCodeSidebar();
  const openSource = (key: string) => sidebar.open(key, currentCodeRefs[key]);

  return (
    <>
      <article className="space-y-14 [overflow-wrap:anywhere]">
        <section id="overview" className="space-y-6 scroll-mt-20">
          <header className="space-y-3">
            <p className="text-sm font-semibold text-primary">먼저 영수증으로 확인할 수 있는 것</p>
            <h2 className="max-w-4xl break-keep text-3xl font-bold tracking-tight">RISC Zero 실행 영수증에는 어떤 프로그램이 391을 냈다는 증거가 담긴다</h2>
            <Risc0ReceiptViz />
            </header>

          <p className="text-lg leading-8 text-foreground/90">
            공식 예제의 호스트(host)는 실행을 요청하는 프로그램이다. 호스트는 가상 머신에서 돌아갈 게스트(guest)에 비공개 입력 17과 23을 넘긴다. 게스트는 두 수가 각각 1이 아닌지 확인하고 곱 391만 공개 기록(journal)에 쓴다. 증명자가 발급한 실행 영수증(receipt)을 받은 검증자는 <code>verify(MULTIPLY_ID)</code>를 호출한다. 이때 증명 데이터(seal)를 검사하고, 허용한 게스트가 정상 종료했는지와 공개 기록이 그대로인지 함께 확인한다.
          </p>
          <p>
            어디까지 믿을 수 있을까? <strong>증명 데이터가 인증하는 범위는 검증자가 정한 ImageID에 해당하는 게스트의 실행 내역(claim)과 공개 기록의 바이트다.</strong> 검증을 통과했다고 해서 Rust 코드 자체가 옳거나 391이 현실의 정확한 값이라는 뜻은 아니다. 입력의 출처, 공개값의 업무상 의미, 요청의 유효 기간과 사용자 권한은 애플리케이션에서 따로 확인한다.
          </p>

          <ContentBoundary article="risc0" />

          <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
            {[
              ["비공개 입력", "17 · 23", "호스트가 게스트에 넘긴다. 공개 기록에는 남지 않는다."],
              ["공개 출력", "391", "env::commit으로 공개한 u64 값이다."],
              ["검증자 기준", "MULTIPLY_ID", "배포 때 허용한 게스트의 식별자다."],
            ].map(([eyebrow, title, body]) => (
              <article key={eyebrow} className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-primary">{eyebrow}</p>
                <h3 className="mt-2 break-words font-mono text-sm font-black">{title}</h3>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="black-box" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">01 · 누가 무엇을 주고받을까?</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">호스트가 입력을 넘기고 검증자가 프로그램 식별자를 대조한다</h2>
            <ShortExplainer spec={SECTION_2} />
            </header>

          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-3">주체</th><th className="p-3">받는 것</th><th className="p-3">내놓는 것</th></tr>
              </thead>
              <tbody>
                {[
                  ["호스트(Host)", "a=17, b=23, MULTIPLY_ELF", "실행 환경 ExecutorEnv와 증명 요청"],
                  ["게스트(Guest)", "두 u64", "공개 기록에 곱 391"],
                  ["증명자(Prover)", "환경과 ELF", "증명과 공개 기록, 부가 정보를 담은 Receipt"],
                  ["검증자(Verifier)", "Receipt와 고정한 MULTIPLY_ID", "성공 또는 원인이 구분된 검증 오류"],
                  ["애플리케이션", "검증 결과와 업무 상황", "최신성·권한·입력 신뢰도 판단"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="break-keep p-3 [overflow-wrap:anywhere]">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            이 예제에서 증명자는 실행에 필요한 비공개 입력을 받는다. 검증자는 두 수를 다시 받지 않아도 된다. 공개 기록과 미리 정한 프로그램 식별자가 같은 실행 내역에 묶여 있는지 확인한다.
          </p>
        </section>

        <section id="case" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">02 · 같은 곱셈을 끝까지 따라가기</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">17과 23을 넣어도 공개 기록에는 곱 391만 남는다</h2>
            <ShortExplainer spec={SECTION_3} />
            </header>

          <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
            <article className="min-w-0 bg-background p-5">
              <p className="text-xs font-black text-primary">게스트가 검사하는 것</p>
              <ol className="mt-3 space-y-2 text-xs leading-6">
                <li>1. <code>a: u64</code>와 <code>b: u64</code>를 읽는다.</li>
                <li>2. 어느 값도 1이 아니어야 한다.</li>
                <li>3. <code>checked_mul</code>이 자료형의 범위를 넘지 않고 391을 만들어야 한다.</li>
                <li>4. <code>env::commit(&amp;product)</code>로 곱만 공개한다.</li>
              </ol>
            </article>
            <article className="min-w-0 bg-background p-5">
              <p className="text-xs font-black text-amber-700 dark:text-amber-300">이 예제만으로는 알 수 없는 것</p>
              <ul className="mt-3 space-y-2 text-xs leading-6">
                <li>· 17과 23의 출처가 믿을 만하다는 보장</li>
                <li>· 증명자 측 호스트 메모리에서도 입력이 숨겨진다는 보장</li>
                <li>· 391이 가격·잔액 등 특정 업무 단위라는 보장</li>
                <li>· 같은 영수증의 재사용을 애플리케이션이 막았다는 보장</li>
              </ul>
            </article>
          </div>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="공식 게스트에서 17×23으로 391 계산" onClick={() => openSource("risc0-hello-guest")} />
            <CodeViewButton label="공식 호스트에서 증명 생성과 결과 읽기" onClick={() => openSource("risc0-hello-host")} />
          </div>
        </section>

        <section id="guest-journal" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">03 · 게스트의 계산과 공개 기록</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">게스트가 계산한 값 가운데 무엇을 공개할까?</h2>
            <ShortExplainer spec={SECTION_4} />
            </header>

          <p>
            게스트는 17과 23을 모두 읽고도 공개 기록에는 391만 쓴다. 검증자는 이 기록을 읽을 수 있다. 이메일이나 원본 문서, 비밀 키처럼 숨겨야 할 값을 <code>env::commit</code>에 넘기면 그 바이트가 영수증과 함께 공개된다.
          </p>

          <ExplainedFormula
            question="17과 23을 공개하지 않아도 검증자가 읽을 수 있는 값은 무엇일까?"
            idea="게스트는 두 입력의 곱을 구한 뒤 그 값만 바이트로 바꿔 공개한다."
            formula={String.raw`J=\operatorname{encode}_{u64}(391)`}
            annotatedFormula={String.raw`\begin{aligned}
              \underbrace{a=17,\ b=23}_{\text{비공개 입력}}\\
              \underbrace{p=a\times b=391}_{\text{guest 계산}}\\
              \underbrace{J=\operatorname{encode}_{u64}(p)}_{\text{공개 journal}}
            \end{aligned}`}
            operations={[
              { expression: String.raw`17\times23`, annotation: ["게스트가 두 u64 입력을 사용", "입력 1과 자료형 범위 초과도 같은 실행에서 확인"] },
              { expression: String.raw`\operatorname{encode}_{u64}(391)`, annotation: ["읽을 때도 같은 자료형과 순서를 사용", "17·23은 공개 기록에 쓰지 않음"] },
            ]}
            terms={[
              { symbol: "J", name: "Journal", description: "게스트가 공개하기로 정한 바이트다." },
              { symbol: "encode_u64", name: "직렬화", description: "호스트가 읽을 때와 같은 자료형과 순서를 쓰는 바이트 표현이다." },
            ]}
            assumptions={[
              "예제의 게스트는 곱만 기록한다. 다른 게스트는 입력이나 다른 값을 공개할 수 있다.",
              "비공개 입력은 공개 기록에 넣지 않았다는 뜻이다. 호스트와 증명자의 운영 보안은 별도로 확인한다.",
              "고정한 ELF에서 17×23의 계산과 게스트가 거친 모든 검사를 통과해야 한다.",
            ]}
            interpretation="공개 기록이 390이면 요약값이 달라진다. 17이나 23도 그곳에 쓰면 공개 출력에 포함된다."
          />
        </section>

        <section id="method-artifact" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">04 · 결과가 같을 때 프로그램을 구별하는 기준</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">검증자는 ImageID로 허용한 프로그램을 지정한다</h2>
            <ShortExplainer spec={SECTION_5} />
            </header>

          <p>
            서로 다른 게스트도 391을 출력할 수 있다. 검증자는 배포용으로 빌드한 게스트의 <code>MULTIPLY_ID</code>를 코드나 신뢰하는 설정에서 읽어 <code>verify</code>에 넘긴다. 요청자가 보낸 ImageID를 그대로 기준으로 삼으면 원래 허용하지 않은 다른 정상 프로그램의 영수증까지 승인할 수 있다.
          </p>

          <AlgorithmBlock
            title="공식 hello-world 예제가 증명을 만드는 과정"
            input={["비공개 입력 a=17, b=23", "빌드가 만든 MULTIPLY_ELF", "공개 기록의 형식은 u64 곱셈 결과"]}
            steps={[
              { code: "env ← ExecutorEnv.write(17).write(23)", note: "호스트가 실행 환경에 두 입력을 넘긴다." },
              { code: "guest ← execute(MULTIPLY_ELF, env)", note: "게스트는 1을 거절하고 checked_mul로 391을 계산한다." },
              { code: "journal ← commit(encode_u64(391))", note: "곱 하나만 공개한다." },
              { code: "receipt ← default_prover.prove(env, MULTIPLY_ELF).receipt", note: "실행을 인증하는 내부 영수증과 공개 기록이 생긴다." },
              { code: "c ← receipt.journal.decode::<u64>()", note: "호스트가 같은 자료형과 순서로 공개한 바이트를 읽는다." },
            ]}
            output="영수증과 공개한 곱 391"
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="MULTIPLY_ELF로 증명 생성" onClick={() => openSource("risc0-hello-host")} />
            <CodeViewButton label="MULTIPLY_ID로 검증" onClick={() => openSource("risc0-hello-verify")} />
          </div>
        </section>

        <section id="receipt-shape" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">05 · 세 필드에서 확인할 수 있는 것</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">영수증의 증명과 공개 기록, 부가 정보는 쓰임이 다르다</h2>
            <ShortExplainer spec={SECTION_6} />
            </header>

          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-3">필드</th><th className="p-3">역할</th><th className="p-3">보안상 읽는 법</th></tr>
              </thead>
              <tbody>
                {[
                  ["inner", "증명 종류·실행 내역·검증 매개변수", "증명 데이터와 실행 내역을 검증"],
                  ["journal", "게스트가 공개한 바이트", "verify가 요약값을 기대하는 실행 내역에 포함"],
                  ["metadata", "SDK와 증명 시스템의 연동 정보", "증명이 인증하지 않으므로 버전 승인 근거로 쓸 수 없음"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="break-keep p-3 [overflow-wrap:anywhere]">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            고정한 버전의 공식 소스는 metadata가 증명으로 인증되지 않으므로 그 안에 적힌 버전으로 영수증의 승인 여부를 정하지 말라고 경고한다. 허용하는 검증 매개변수와 프로그램 버전은 검증 실행 파일이나 서명한 배포 설정처럼 따로 신뢰하는 경로에서 가져온다.
          </p>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="Receipt 세 필드와 metadata 경고" onClick={() => openSource("risc0-receipt-shape")} />
          </div>
        </section>

        <section id="receipt-claim" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">06 · 정상 실행을 나타내는 필드</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">ReceiptClaim::ok가 정상 실행의 조건을 한 요약값에 묶는다</h2>
            <ClaimDigestViz />
            </header>

          <p>
            <code>ReceiptClaim</code>은 시작 상태(pre), 종료 상태(post), 종료 코드(exit code), 입력(input), 출력(output)을 담는다. <code>ok(image_id, journal)</code>는 시작 상태에 ImageID를 두고 정상 종료를 뜻하는 <code>Halted(0)</code>과 종료 상태를 채운다. 출력에는 공개 기록과 빈 전제 목록(assumptions)을 넣는다. 네 필드의 요약값과 종료 코드 두 값을 구조체의 태그와 순서에 맞춰 요약(digest)한다.
          </p>

          <ExplainedFormula
            question="verify(MULTIPLY_ID)는 어떤 기준값과 실행 내역을 대조할까?"
            idea="미리 정한 ImageID와 영수증에 실린 공개 기록의 요약값을 넣어 정상 실행을 표현한다. 그 요약값을 실제 실행의 요약값과 대조한다."
            formula={String.raw`d_{exp}=H_{\text{ReceiptClaim}}(d_{in},d_{pre},d_{post},d_{out};e_{sys},e_{user})`}
            mobileFormula={String.raw`\begin{aligned}d_{exp}={}&H_{\text{ReceiptClaim}}(\\&d_{in},d_{pre},\\&d_{post},d_{out};\\&e_{sys},e_{user})\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
              \underbrace{d_{exp}}_{\text{기대 요약값}}&=H_{\text{ReceiptClaim}}(\\&\underbrace{d_{in}}_{\text{input claim}}\|\underbrace{d_{pre}}_{\text{MULTIPLY\_ID}}\\
              &\|\underbrace{d_{post}}_{\text{정상 종료 상태}}\\&\|\underbrace{d_{out}}_{H(J=391),\,assumptions=\varnothing};\\
              &\underbrace{e_{sys},e_{user}}_{\text{Halted(0)}})
            \end{aligned}`}
            operations={[
              { expression: String.raw`d_{pre}=\operatorname{digest}(MULTIPLY\_ID)`, annotation: ["검증자가 허용한 프로그램", "요청자 임의값이 아님"] },
              { expression: String.raw`d_{out}=\operatorname{digest}(H(J),\varnothing)`, annotation: ["공개한 391의 요약값", "정상 실행은 전제 목록이 비어야 함"] },
              { expression: String.raw`d_{exp}\stackrel{?}=d_{inner}`, annotation: ["증명 데이터를 확인한 뒤 실행 내역의 요약값 대조", "하나라도 다르면 ClaimDigestMismatch"] },
            ]}
            terms={[
              { symbol: "d_pre", name: "시작 상태의 요약값", description: "정상 실행의 시작 상태다. 검증자가 정한 ImageID로 고정한다." },
              { symbol: "d_out", name: "출력 요약값", description: "공개 기록의 요약값과 전제 목록을 한데 묶어 나타내는 값이다." },
              { symbol: "Halted(0)", name: "정상 종료", description: "게스트가 성공 코드 0을 반환하고 끝났음을 뜻한다." },
              { symbol: "d_inner", name: "검증한 실행 내역의 요약값", description: "검증을 마친 내부 영수증이 인증하는 실제 실행의 요약값이다." },
            ]}
            assumptions={[
              "필드 순서와 태그, 일부를 요약값으로 대신하는 방식과 해시 구현은 고정한 커밋의 ReceiptClaim::digest를 따른다.",
              "ReceiptClaim::ok는 정상 종료하고 전제 목록이 빈 표준 실행을 나타낸다. 모든 실행을 나타내는 것은 아니다.",
              "먼저 증명 데이터의 무결성 검사를 통과해야 한다.",
            ]}
            interpretation="391을 390으로 바꾸거나 MULTIPLY_ID 대신 다른 ImageID를 쓰거나 종료 코드가 Halted(1)이면 기대한 요약값이 실제 실행 내역의 요약값과 달라져야 한다."
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="ReceiptClaim::ok와 요약값 계산" onClick={() => openSource("risc0-receipt-claim")} />
          </div>
        </section>

        <section id="verify-path" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">07 · 검증기가 실행을 확인하는 순서</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">증명을 확인한 뒤 기대한 실행과 실제 실행의 요약값을 대조한다</h2>
            <ShortExplainer spec={SECTION_8} />
            </header>

          <AlgorithmBlock
            title="고정한 버전의 Receipt::verify_with_context를 따라가는 의사코드"
            input={["Receipt { inner, journal=391, metadata }", "신뢰하는 식별자 MULTIPLY_ID", "신뢰하는 검증 환경 VerifierContext"]}
            steps={[
              { code: "require inner.verifier_parameters == metadata.verifier_parameters", note: "영수증 내부 정보가 맞지 않으면 형식 오류로 거절한다. 이 단계가 부가 정보 자체를 인증하지는 않는다." },
              { code: "inner.verify_integrity_with_context(ctx)", note: "선택한 증명 방식에 맞춰 증명과 내부 실행 내역의 무결성을 확인한다. 이 경로는 Receipt::verify_integrity의 공개 기록 및 출력 대조를 호출하지 않는다. 공개 기록이 다르면 5단계에서 걸러진다." },
              { code: "expected ← ReceiptClaim::ok(MULTIPLY_ID, Pruned(H(journal)))", note: "호출자가 지정한 프로그램, Halted(0), 공개 기록의 요약값과 빈 전제 목록으로 정상 실행 내역을 구성한다." },
              { code: "actual ← inner.claim().digest()", note: "증명 데이터가 인증하는 실제 실행 내역의 요약값을 읽는다." },
              { code: "require expected.digest() == actual", note: "ImageID, 종료 코드, 공개 기록, 전제 목록 가운데 하나라도 다르면 ClaimDigestMismatch 오류가 난다." },
            ]}
            output="MULTIPLY_ID 프로그램의 정상 실행과 공개 기록 391"
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="Receipt::verify 실제 원문" onClick={() => openSource("risc0-receipt-verify")} />
          </div>
        </section>

        <section id="integrity-boundary" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">08 · 이름이 비슷한 두 API가 확인하는 범위</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">무결성을 확인해도 원하는 프로그램의 성공 여부는 따로 확인해야 한다</h2>
            <ShortExplainer spec={SECTION_9} />
            </header>

          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-3">검사</th><th className="p-3">확인</th><th className="p-3">확인하지 않음</th></tr>
              </thead>
              <tbody>
                {[
                  ["verify_integrity", "증명 데이터와 실행 내역, 공개 기록과 출력 요약값의 일치", "정상 종료와 기대한 ImageID"],
                  ["verify(MULTIPLY_ID)", "내부 증명의 무결성, Halted(0), ImageID, 공개 기록, 빈 전제 목록", "입력 출처, 최신성, 업무 권한"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="break-keep p-3 [overflow-wrap:anywhere]">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            다른 게스트가 391을 기록한 정상 영수증도 그 자체의 무결성 검사를 통과할 수 있다. 같은 게스트가 <code>Halted(1)</code>로 끝난 경우에도 무결성 검사만으로 성공 여부를 알 수 없다. 여기서 확인하려는 것은 MULTIPLY_ID가 지정한 게스트가 정상 종료하고 391을 공개했다는 사실이다. 그래서 최종 승인 전에는 <code>verify(MULTIPLY_ID)</code>를 호출한다.
          </p>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="verify_integrity의 공식 경고" onClick={() => openSource("risc0-integrity-boundary")} />
          </div>
        </section>

        <section id="session-segments" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">09 · 긴 실행을 여러 구간으로 나눌 때</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">앞 구간의 종료 상태와 다음 구간의 시작 상태를 대조한다</h2>
            <SegmentChainViz />
            </header>

          <p>
            실행이 길어지면 구간(segment)별로 영수증을 만들 수 있다. 서로 독립적인 실행을 임의의 순서로 붙일 수는 없다. 복합 영수증을 확인하는 검증자는 마지막을 제외한 각 구간이 <code>SystemSplit</code>으로 끝났는지, 출력이 비었는지 확인한다. 앞 구간의 종료 상태 요약값을 다음 구간의 시작 상태에서 기대할 값으로 쓴다.
          </p>

          <ExplainedFormula
            question="구간 A와 B가 하나의 실행에서 이어지는지 어떻게 알까?"
            idea="A의 종료 상태를 나타내는 값과 B의 시작 상태를 나타내는 값을 비교한다. 마지막 전까지는 최종 공개 기록을 내지 않는다."
            formula={String.raw`H(s_i^{post})=H(s_{i+1}^{pre}),\qquad exit_i=SystemSplit,\qquad output_i=None`}
            mobileFormula={String.raw`\begin{aligned}H(s_i^{post})&=H(s_{i+1}^{pre})\\exit_i&=SystemSplit\\output_i&=None\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
              \underbrace{H(s_i^{post})}_{\text{i번째 종료 state}}&=\underbrace{H(s_{i+1}^{pre})}_{\text{다음 시작 state}}\\
              \underbrace{exit_i}_{\text{비최종 종료}}&=SystemSplit\\
              \underbrace{output_i}_{\text{비최종 공개 출력}}&=None
            \end{aligned}`}
            operations={[
              { expression: String.raw`H(s_i^{post})\stackrel{?}=H(s_{i+1}^{pre})`, annotation: ["앞 구간 종료 상태를 다음 구간의 예상 시작 상태로 저장", "순서 교체·누락이면 연결 실패"] },
              { expression: String.raw`exit_i=SystemSplit`, annotation: ["다음 구간에서 실행을 이어 간다는 표시", "Halted를 중간에 끼우면 거절"] },
              { expression: String.raw`output_i=None`, annotation: ["최종 공개 기록은 마지막 영수증에서 확인", "중간에 출력이 생기면 형식 오류"] },
            ]}
            terms={[
              { symbol: "s_i^post", name: "종료 상태", description: "i번째 구간이 끝났을 때의 기계 상태다." },
              { symbol: "s_{i+1}^pre", name: "다음 시작 상태", description: "다음 구간을 시작할 때의 기계 상태다." },
              { symbol: "SystemSplit", name: "이어지는 실행", description: "다음 구간으로 실행을 이어 간다는 종료 코드다." },
            ]}
            assumptions={[
              "각 SegmentReceipt의 seal 무결성도 먼저 확인한다.",
              "마지막 구간에서는 최종 실행 내역과 전제 목록을 별도로 확인한다.",
              "상태 요약값의 충돌 저항성과 정해진 표준 인코딩을 전제로 한다.",
            ]}
            interpretation="두 구간의 증명이 각각 유효해도 A의 종료 상태와 B의 시작 상태를 요약한 값이 다르면 한 실행으로 볼 수 없다."
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="복합 영수증의 구간 연결" onClick={() => openSource("risc0-composite-chain")} />
          </div>
        </section>

        <section id="release-gate" className="space-y-6 scroll-mt-20">
          <header>
            <p className="text-sm font-semibold text-primary">10 · 배포 전에 확인할 조건과 비용</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">거절할 사례를 확인하고 실행 비용을 따로 잰다</h2>
            <ShortExplainer spec={SECTION_11} />
            </header>

          <p>
            여기서 고정한 main 버전의 <code>SessionStats</code>는 실행 구간 수, 전체 행과 채움 행 수, RISC-V 명령 수, ecall과 syscall 통계, 블록 수, 실행 시간을 제공한다.
          </p>
          <p>
            여러 수치를 사이클 수 하나로 합치면 어느 단계가 늘었는지 알기 어렵다. 증명과 검증에 실제로 걸린 시간, 영수증의 바이트 수, 최대 메모리 사용량은 따로 잰다.
          </p>

          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-3">배포 전 점검</th><th className="p-3">통과 기준</th><th className="p-3">반드시 거절할 사례</th></tr>
              </thead>
              <tbody>
                {[
                  ["게스트 동작", "17×23의 공개 기록 391", "1×391, 자료형 범위 초과, 공개 기록 390, 해석 형식 변경"],
                  ["프로그램", "MULTIPLY_ID", "다른 ImageID, 요청자가 정한 ImageID, 이전 빌드의 파일"],
                  ["영수증", "증명 데이터와 Halted(0), 기대한 실행 내역", "증명 데이터 손상, Halted(1), 공개 기록 요약값 불일치"],
                  ["구간", "앞 구간 종료와 다음 구간 시작의 일치", "누락, 순서 변경, 상태 불일치, 중간 출력"],
                  ["운영 정책", "서명한 허용 목록·최신성·권한", "metadata 버전만 신뢰, 재사용, 출처 불명 입력"],
                  ["비용", "행 수와 채움 행, 명령 수, ecall과 syscall, 단계별 실제 소요 시간", "다른 게스트와 장치에서 얻은 값을 섞은 비교"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="break-keep p-3 [overflow-wrap:anywhere]">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="현재 SessionStats 원문" onClick={() => openSource("risc0-session-stats")} />
          </div>

          <div className="not-prose rounded-lg border border-border bg-muted/20 p-5 text-sm leading-7">
            <p className="font-bold">실행 영수증을 읽고 확인할 다섯 가지</p>
            <ol className="mt-3 space-y-2 text-muted-foreground">
              <li>1. 공개 기록이 391이라는 사실만으로는 왜 충분하지 않을까?</li>
              <li>2. <code>verify_integrity</code>와 <code>verify(MULTIPLY_ID)</code>의 차이는 무엇인가?</li>
              <li>3. 영수증의 부가 정보에 적힌 버전을 허용 목록의 근거로 쓸 수 없는 이유는 무엇일까?</li>
              <li>4. 각 구간의 증명이 유효해도 복합 영수증이 거절되는 이유는 무엇일까?</li>
              <li>5. 영수증이 유효해도 앱에서 최신성과 입력의 신뢰성을 확인해야 하는 이유는 무엇일까?</li>
            </ol>
          </div>

          <div id="paper-risc0-overview">
            <CitationBlock source="RISC Zero hello-world · main commit 164c64bb" citeKey={1} type="code" href={HELLO}>
              <p><strong>문제</strong> 두 인수를 비공개 입력으로 받아 곱을 공개하고 그 계산을 검증한다.</p>
              <p><strong>이 글에 쓴 부분</strong> 17과 23을 입력해 값 1을 거절하는 검사와 곱셈 범위 검사를 거친다. 공개 기록의 391, MULTIPLY_ELF 실행과 MULTIPLY_ID 검증까지 같은 예로 이었다.</p>
              <p><strong>근거 범위</strong> 고정한 커밋의 공식 hello-world 게스트와 호스트 예제에서 어떤 값을 주고받는지 확인했다.</p>
              <p><strong>남는 조건</strong> 예제는 호스트 메모리의 보호와 입력 출처, 최신성, 실제 배포의 안전까지 보장하지 않는다.</p>
            </CitationBlock>
          </div>

          <div id="paper-risc0-receipt">
            <CitationBlock source="RISC Zero Receipt verifier · main commit 164c64bb" citeKey={2} type="code" href={RECEIPT}>
              <p><strong>문제</strong> 증명 데이터의 무결성과 애플리케이션이 기대한 게스트의 정상 종료 및 공개 기록을 구분해야 한다.</p>
              <p><strong>이 글에 쓴 부분</strong> 영수증 구조와 metadata 주의 사항, verify_integrity의 범위, ReceiptClaim::ok를 써서 요약값을 대조하는 순서를 확인했다.</p>
              <p><strong>근거 범위</strong> 고정한 커밋에서 패키지 버전 5.0.0으로 표시한 검증 API를 기준으로 삼았다.</p>
              <p><strong>남는 조건</strong> main의 특정 시점을 안정 배포판으로 간주하지 않는다. 유효한 증명만으로 업무상 승인 여부를 결정할 수도 없다.</p>
            </CitationBlock>
          </div>

          <div id="paper-risc0-claim">
            <CitationBlock source="RISC Zero ReceiptClaim · main commit 164c64bb" citeKey={3} type="code" href={CLAIM}>
              <p><strong>문제</strong> 시작 상태와 종료 상태, 종료 코드, 입력과 출력을 일관된 규칙으로 요약해야 한다.</p>
              <p><strong>이 글에 쓴 부분</strong> 설명용 축약식에서 태그를 붙인 구조체의 실제 필드 순서와 정상 종료 Halted(0)를 기대하는 조건을 따랐다.</p>
              <p><strong>근거 범위</strong> 고정한 커밋의 ReceiptClaim 자료 구조와 요약값을 만드는 구현을 확인했다.</p>
              <p><strong>남는 조건</strong> 이 자료형만으로 게스트의 업무 규칙, 외부 전제와 입력의 출처를 자동으로 검증하지는 않는다.</p>
            </CitationBlock>
          </div>

          <p className="text-sm text-muted-foreground">
            이 글은 패키지 버전 <code>5.0.0</code>으로 표시된 2026-10-26의 main 커밋을 기준으로 한다. 계속 바뀌는 main과 안정 배포판을 구분한다. 배포할 때는 커밋 식별자, Cargo.lock, Rust 도구 모음, 게스트의 ELF와 ImageID, 검증 매개변수, 공개 기록의 자료 형식을 함께 보관한다.
          </p>
        </section>
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={currentCodeRefs}
        fileTrees={{ risc0: currentRisc0Tree }}
        projectMetas={{
          risc0: {
            id: "risc0",
            label: "RISC Zero · Rust · main 164c64bb",
            badgeClass: "border-sky-500 bg-sky-500/10 text-sky-700",
          },
        }}
      />
    </>
  );
}
