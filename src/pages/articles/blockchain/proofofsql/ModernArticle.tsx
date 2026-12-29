import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_3, SECTION_4, SECTION_6, SECTION_7, SECTION_8, SECTION_9, SECTION_10, SECTION_11 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ProofSQLFlowViz from "./ProofSQLFlowViz";
import RowCubeSumcheckViz from "./viz/RowCubeSumcheckViz";
import { codeRefs } from "./codeRefs";
import { proofOfSqlTree } from "./fileTrees";

const COMMIT = "f28544df71c1afd04e4675ee4e798fa2a5f82551";
const SOURCE = `https://github.com/spaceandtimefdn/sxt-proof-of-sql/tree/${COMMIT}`;
const SQL_SPEC = `https://github.com/spaceandtimefdn/sxt-proof-of-sql/blob/${COMMIT}/docs/SQLSyntaxSpecification.md`;
const DORY = "https://eprint.iacr.org/2020/1274.pdf";

const ROWS = [
  [1, 99, 101, 1, 101],
  [2, 99, 102, 1, 102],
  [2, 99, 103, 1, 103],
  [1, 99, 104, 1, 104],
  [2, 0, 105, 0, 0],
] as const;

export default function ModernProofSQLArticle() {
  const sidebar = useCodeSidebar();
  const openSource = (key: string) => sidebar.open(key, codeRefs[key]);

  return (
    <>
      <article className="space-y-14 [overflow-wrap:anywhere]">
        <section id="overview" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">조회 결과를 믿을 수 있는 조건</p>
            <h2 className="max-w-4xl break-keep text-3xl font-bold tracking-tight">Proof of SQL은 조회 계획과 결과가 원래 열의 값과 맞는지 확인한다</h2>
            <ProofSQLFlowViz />
            <p className="text-lg leading-8 text-foreground/90">
            다섯 행에서 네 행을 골라 더했더니 410이 나왔다. 그 결과가 맞는지 어떻게 확인할까? Proof of SQL은 실제 연산 순서를 담은 증명 계획과 반환 결과, 표 길이, 참조한 열을 미리 고정한 값인 커밋먼트, 증명 메시지를 같은 기록(transcript)에 넣는다. 합 검사(sumcheck)로 한 점에서 대조할 값을 구한 뒤 이 값이 처음에 정한 열에서 나온 것인지 확인한다.
          </p>
          <p>
            검증에 성공했다면 검증자가 사용한 계획과 결과, 길이, 커밋먼트, 설정을 전제로 계산이 맞았다는 뜻이다. 데이터의 어느 시점 사본이 최신인지, 커밋먼트를 누가 올바르게 배포했는지, 원본을 구할 수 있는지는 따로 확인해야 한다.
          </p>

          <ContentBoundary article="proofofsql" />

          <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
            {[
              ["사례", "5행 → 410과 4", "공식 집계 시험의 같은 예를 끝까지 따라간다."],
              ["합 검사", "3라운드", "5행을 8칸에 두고 한 점에서 확인할 값으로 줄인다."],
              ["열 확인", "평가 증명", "Dory 등 선택한 방법으로 열과 평가값을 대조한다."],
            ].map(([eyebrow, title, body]) => (
              <article key={eyebrow} className="min-w-0 bg-background p-4">
                <p className="text-xs font-bold text-primary">{eyebrow}</p>
                <h3 className="mt-2 break-keep text-sm font-black">{title}</h3>
                <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="black-box" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">01 · 주고받는 자료</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">증명자는 원본을 읽고 검증자는 열을 고정한 값과 결과를 받는다</h2>
            <ShortExplainer spec={SECTION_2} />
            <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-1.5 sm:p-3">주체</th><th className="p-1.5 sm:p-3">받는 것</th><th className="p-1.5 sm:p-3">하는 일</th></tr>
              </thead>
              <tbody>
                {[
                  ["증명자", "계획과 원본 열, 설정, 매개변수", "조회를 실행해 결과와 QueryProof 생성"],
                  ["검증자", "같은 계획과 결과, 열별 커밋먼트, 설정, 매개변수", "검증 기록을 재현하고 결과와 합, 커밋먼트 열기 결과를 대조"],
                  ["앱", "데이터 시점과 형식, 출처와 버전 정책", "신뢰할 커밋먼트와 계획을 선택"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="[overflow-wrap:anywhere] p-1.5 sm:p-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            외부 API의 <code>VerifiableQueryResult&lt;CP&gt;</code>는 결과 표와 증명을 별도 필드에 보관한다. 검증을 요청할 때는 같은 연산식 <code>expr</code>과 커밋먼트를 읽는 인터페이스, 검증 설정, 쿼리에 쓰는 상수 매개변수도 다시 전달한다.
          </p>
          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="결과와 증명을 반환하는 API" onClick={() => openSource("posql-result-api")} />
          </div>
        </section>

        <section id="case" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">02 · 다섯 행에서 네 행 고르기</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">b가 99인 네 행에서 c를 더하면 410이고 행 수는 4다</h2>
            <ShortExplainer spec={SECTION_3} />
            <p>
            공식 시험의 조회문은 <code>SELECT SUM(c) AS sum_c, COUNT(*) AS __count__ FROM sxt.t WHERE b=99</code>다. 다섯 번째 행의 <code>c=105</code>가 가장 크지만 <code>b=0</code>이어서 집계에서 빠진다.
          </p>

          <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-center text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-2">행</th><th className="p-2">a</th><th className="p-2">b</th><th className="p-2">c</th><th className="p-2">s</th><th className="p-2">s·c</th></tr>
              </thead>
              <tbody>
                {ROWS.map(([a, b, c, selector, selected], index) => (
                  <tr key={index} className="border-t border-border font-mono">
                    <td className="p-2 text-muted-foreground">{index}</td><td className="p-2">{a}</td><td className="p-2">{b}</td><td className="p-2">{c}</td><td className="p-2">{selector}</td><td className="p-2 font-bold">{selected}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="border-t border-border bg-muted/20 font-bold">
                <tr><td className="p-2" colSpan={4}>합계</td><td className="p-2">4</td><td className="p-2">410</td></tr>
              </tfoot>
            </table>
          </div>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="공식 집계 시험에 쓰인 5행" onClick={() => openSource("posql-aggregate-fixture")} />
          </div>
        </section>

        <section id="query-relation" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">03 · 행별 계산</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">한 번 고른 행을 합계와 개수에 함께 쓴다</h2>
            <ShortExplainer spec={SECTION_4} />
            <ExplainedFormula
            question="합계 410과 개수 4는 어떻게 나올까?"
            idea="b가 99인 행만 s를 1로 표시한다. s와 c의 곱을 더하면 SUM이고 s만 더하면 COUNT다."
            formula={String.raw`s=(1,1,1,1,0),\qquad \sum_i s_i c_i=410,\qquad \sum_i s_i=4`}
            mobileFormula={String.raw`\begin{aligned}s&=(1,1,1,1,0)\\\sum_i s_i c_i&=410\\\sum_i s_i&=4\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
              \underbrace{s}_{\text{b=99인 행만 1}}&=(1,1,1,1,0) \\
              \sum_i s_i c_i&=101+102+103 \\
              &\quad+104+0 \\
              &=\underbrace{410}_{\text{선택된 c의 합}} \\
              \sum_i s_i&=1+1+1+1+0 \\
              &=\underbrace{4}_{\text{선택된 행의 수}}
            \end{aligned}`}
            operations={[
              { expression: String.raw`s_i=[b_i=99]`, annotation: ["0번부터 3번까지 1", "4번 행은 0", "조건과 표시가 서로 일치"] },
              { expression: String.raw`\sum_i s_i c_i`, annotation: ["빠진 행의 105에 0을 곱함", "101+102+103+104=410"] },
              { expression: String.raw`\sum_i s_i`, annotation: ["같은 선택 표시를 사용", "선택 행 수 4"] },
            ]}
            terms={[
              { symbol: "s_i", name: "선택 표시", description: "i번째 행에서 WHERE b=99를 만족할 때만 1이다." },
              { symbol: "c_i", name: "합계에 넣을 값", description: "i번째 행에서 SUM에 넣을 c 값이다." },
              { symbol: "410,4", name: "반환 결과", description: "검증자가 증명과 함께 받은 결과 표의 두 값이다." },
            ]}
            assumptions={[
              "선택 표시는 SQL의 의미를 보여 주는 예다. 실제 구현에서는 두 값의 일치를 확인하고 집계 결과를 한 식으로 묶는다.",
              "자료형별 표기, NULL과 범위 초과의 처리, 비교 규칙은 지원하는 SQL의 동작과 같아야 한다.",
              "선택 표시는 0 또는 1이다. 조건이 참일 때만 1이어야 하고 참인 행은 모두 1이어야 한다.",
            ]}
            interpretation="마지막 행의 105까지 더하면 515가 되어 잘못된 결과가 나온다. SUM으로 409를 반환하면 원래 합계와 1만큼 어긋난다."
          />

          <p>
            앞의 장부는 SQL의 뜻을 설명한다. 실제 <code>AggregateExec</code>는 입력과 출력의 SUM과 COUNT 열을 질문값 <code>beta</code>로 묶는다. 이어 입력 쪽과 출력 쪽의 차이를 모두 더하면 0이 되도록 <code>ZeroSum</code> 부분 다항식을 등록한다.
          </p>
          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="실제 집계의 ZeroSum 관계" onClick={() => openSource("posql-aggregate-relation")} />
          </div>
        </section>

        <section id="row-space" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">04 · 행 번호와 검사 횟수</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">다섯 행을 여덟 칸에 놓으면 끝 세 칸이 빈다</h2>
            <RowCubeSumcheckViz />
            <ExplainedFormula
            question="행이 5개인데 합 검사를 왜 세 번 할까?"
            idea="두 비트로는 네 칸까지 구별한다. 세 비트로 여덟 칸을 만들고 길이 5를 나타내는 표시로 끝 세 칸을 실제 행과 구분한다."
            formula={String.raw`n=5,\qquad v=\max(\lceil\log_2 5\rceil,1)=3,\qquad \{0,1\}^3\text{ has }8\text{ points}`}
            mobileFormula={String.raw`\begin{aligned}n&=5\\v&=\max(\lceil\log_2 5\rceil,1)\\&=3\\\lvert\{0,1\}^3\rvert&=8\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
              \underbrace{n}_{\text{실제 행 수}}&=5 \\
              \underbrace{v}_{\text{변수 수}}&=\max(\lceil\log_2 5\rceil,1)=3 \\
              \underbrace{2^v}_{\text{꼭짓점 수}}&=8=\underbrace{5}_{\text{실제 행}}+\underbrace{3}_{\text{빈자리}}
            \end{aligned}`}
            operations={[
              { expression: String.raw`2^2=4<5`, annotation: ["두 변수로는 다섯 행을 나타낼 수 없음"] },
              { expression: String.raw`2^3=8\ge5`, annotation: ["세 변수가 필요", "합 검사도 세 라운드"] },
              { expression: String.raw`\chi_5(u)`, annotation: ["첫 다섯 위치만 실제 행", "남는 자리 세 곳은 제외"] },
            ]}
            terms={[
              { symbol: "v", name: "합 검사의 변수 수", description: "행의 주소에 쓰는 비트 수이자 합 검사의 라운드 수다." },
              { symbol: "χ₅", name: "길이 표시", description: "표 길이 5를 나타내는 다중선형 확장(MLE)을 임의의 점에서 평가한 값이다." },
              { symbol: "padding", name: "빈자리", description: "칸 수를 2의 거듭제곱으로 맞추기 위해 더한 빈자리다." },
            ]}
            assumptions={[
              "검증자가 만드는 기록에 표 길이가 들어간다.",
              "계획을 평가할 때는 길이 표시와 행의 범위를 일관되게 쓴다.",
              "표 길이가 다르면 같은 증명을 받아도 검증 기록과 길이 표시의 평가값이 달라진다.",
            ]}
            interpretation="다섯 번째 행을 두고 표 길이를 4로 읽거나 남은 칸의 값을 집계하면 기록한 길이와 한 점에서 구한 값이 일치하지 않아야 한다."
          />
        </section>

        <section id="statement" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">05 · 검증할 내용을 먼저 정하는 이유</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">표 전체의 루트 하나 대신 길이와 열별 기록을 확인한다</h2>
            <ShortExplainer spec={SECTION_6} />
            <p>
            이 버전의 라이브러리는 열의 구성과 행 순서, 버전을 담은 표 전체의 루트 하나를 기본 전송 형식으로 쓰지 않는다.
          </p>
          <p>
            <code>QueryProof::new</code>와 <code>verify</code>는 설정 해시, 직렬화한 계획, 반환 결과, 참조한 표의 길이와 열별 커밋먼트를 같은 순서로 기록한다. 이어 시작 행 번호 <code>min_row_num</code>, 두 단계의 메시지와 평가값도 넣는다.
          </p>

          <ExplainedFormula
            question="다른 결과와 구분하려면 질문값을 뽑기 전에 무엇을 기록해야 할까?"
            idea="증명자와 검증자가 공개한 내용과 앞선 메시지를 같은 순서로 바이트로 바꾼다. 한 항목이라도 달라지면 그다음 질문값을 만드는 입력이 달라진다."
            formula={String.raw`T=H(\text{setup}\Vert\text{plan}\Vert\text{result}\Vert\text{lengths}\Vert\text{column commitments}\Vert\text{messages})`}
            mobileFormula={String.raw`\begin{aligned}&T=H(\text{setup}\Vert\text{plan}\\&\Vert\text{result}\Vert\text{lengths}\\&\Vert\text{column commitments}\\&\Vert\text{messages})\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
              T=H(&\underbrace{\text{setup}\Vert\text{plan}}_{\text{검증 규칙}} \\
                  &\Vert\underbrace{\text{result}\Vert\text{lengths}}_{\text{410·4와 5행}} \\
                  &\Vert\underbrace{\text{column commitments}}_{\text{참조한 b·c 등}} \\
                  &\Vert\underbrace{\text{round messages}}_{\text{질문값보다 먼저 기록}})
            \end{aligned}`}
            operations={[
              { expression: String.raw`\mathrm{serialize}(plan,result)`, annotation: ["자료형을 정한 실제 계획을 기록", "결과 표도 먼저 고정"] },
              { expression: String.raw`\mathrm{serialize}(lengths,commitments)`, annotation: ["표마다 행 수 기록", "참조한 열별 커밋먼트"] },
              { expression: String.raw`r_j\leftarrow T.challenge()`, annotation: ["앞선 메시지를 기록한 뒤 질문값 생성", "증명자와 검증자가 같은 순서를 따름"] },
            ]}
            terms={[
              { symbol: "plan", name: "직렬화한 계획", description: "검증할 연산 트리와 자료형을 정한 표현식을 담는다." },
              { symbol: "result", name: "반환할 표", description: "이 예의 결과는 sum_c=410, __count__=4다." },
              { symbol: "commitments", name: "참조 열의 커밋먼트", description: "열을 읽는 인터페이스가 조회에 쓰인 열의 커밋먼트를 제공한다." },
            ]}
            assumptions={[
              "직렬화 형식과 SETUP_HASH를 포함한 설정을 고정한다.",
              "앱은 올바른 시점의 사본에서 검증자가 신뢰할 커밋먼트를 가져와야 한다.",
              "소스의 커밋이 달라지면 검증 기록과 증명이 호환되는지 따로 살핀다.",
            ]}
            interpretation="결과 410을 409로, 길이 5를 4로, b 열의 커밋먼트를 다른 시점의 값으로 바꾼다면 같은 질문값을 얻는 과정을 그대로 재현할 수 없어야 한다."
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="증명자가 쓰는 검증 기록" onClick={() => openSource("posql-prover-transcript")} />
            <CodeViewButton label="검증자가 재현하는 기록" onClick={() => openSource("posql-verifier-transcript")} />
          </div>
        </section>

        <section id="prove-path" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">06 · 증명자가 만드는 자료</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">결과를 고정한 뒤 한 점에서 필요한 값을 구한다</h2>
            <ShortExplainer spec={SECTION_7} />
            <AlgorithmBlock
            title="공식 QueryProof::new의 동작 순서"
            input={["b=99인 행의 SUM(c)와 COUNT(*)를 구할 계획", "a, b, c 세 열과 5행", "커밋먼트 증명 설정", "params=[]"]}
            steps={[
              { code: "result ← execute(plan, columns) = {sum_c:410, count:4}", note: "쿼리를 실행한 뒤 반환할 표를 검증 기록에 넣는다." },
              { code: "T.absorb(setup, plan, result, lengths, column_commitments, first_message)", note: "질문값을 뽑기 전에 검증할 내용과 첫 단계 중간 자료의 커밋먼트를 정한다." },
              { code: "final_message ← evaluate_plan_with_post_result_challenges(plan)", note: "조건과 집계 연산에 쓸 중간 MLE와 ZeroSum 관계를 만든다." },
              { code: "r ← sumcheck.create(T, three_variable_state)", note: "3라운드를 거치면 전체 합에 관한 주장이 한 점 r에서 확인할 값으로 줄어든다." },
              { code: "evals ← evaluate(first_round, columns, final_round, at=r)", note: "같은 r에서 필요한 모든 MLE 값을 구해 기록한다." },
              { code: "folded_mle ← random_linear_combination(all_mles); opening ← CP.new(folded_mle,r)", note: "여러 평가값을 하나의 커밋먼트 평가 증명으로 묶는다." },
            ]}
            output="결과 표 {410,4}와 QueryProof<CP>"
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="합 검사와 임의의 점, 커밋먼트 열기" onClick={() => openSource("posql-prover-sumcheck")} />
          </div>
        </section>

        <section id="proof-shape" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">07 · 증명 구조와 열을 확인하는 방식</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">열의 값을 확인하는 방법은 Dory와 HyperKZG 중에서 고를 수 있다</h2>
            <ShortExplainer spec={SECTION_8} />
            <p>
            <code>QueryProof&lt;CP&gt;</code>에는 첫 단계와 마지막 단계의 메시지, 합 검사 증명, 두 단계와 참조 열의 다중선형 확장(MLE) 평가값, <code>evaluation_proof: CP</code>가 있다. 마지막의 <code>CP</code>가 평가값과 커밋먼트가 맞는지 확인할 방법을 정한다.
          </p>

          <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2">
            <article className="min-w-0 bg-background p-4">
              <p className="text-xs font-black text-primary">증명에 포함된 자료</p>
              <ul className="mt-3 space-y-2 text-xs leading-5">
                <li>· 첫 단계와 마지막 단계의 메시지, 중간 자료의 커밋먼트</li>
                <li>· 3라운드의 합 검사 증명</li>
                <li>· 한 점에서 구한 초기 자료와 참조 열, 최종 자료의 MLE 값</li>
                <li>· 선택한 CP의 평가 증명</li>
              </ul>
            </article>
            <article className="min-w-0 bg-background p-4">
              <p className="text-xs font-black text-amber-700 dark:text-amber-300">호출자가 따로 제공하는 자료</p>
              <ul className="mt-3 space-y-2 text-xs leading-5">
                <li>· 같은 증명 계획과 상수 매개변수</li>
                <li>· 참조 열의 커밋먼트와 표의 길이</li>
                <li>· 검증자의 공개 설정</li>
                <li>· 데이터 시점과 출처, 버전 정책</li>
              </ul>
            </article>
          </div>

          <p>
            Dory는 일반화한 내적을 짧은 증거로 확인하는 방법이다. 고정한 버전의 README에 나온 성능 그래프는 HyperKZG를 쓴다. 공통 인터페이스 아래에는 Dory, HyperKZG, 내적 방식과 시험용 단순 구현(naive)이 함께 있다. Proof of SQL을 쓰더라도 이 중 어떤 방식을 썼는지 살펴야 한다.
          </p>

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="QueryProof 필드 원문" onClick={() => openSource("posql-proof-shape")} />
            <CodeViewButton label="커밋먼트 공통 인터페이스" onClick={() => openSource("posql-commitment-trait")} />
          </div>
        </section>

        <section id="verify-path" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">08 · 검증자가 대조하는 자료</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">검증자는 결과와 합, 참조한 열을 차례로 대조한다</h2>
            <ShortExplainer spec={SECTION_9} />
            <AlgorithmBlock
            title="공식 QueryProof::verify의 확인 순서"
            input={["QueryProof<CP>", "반환한 결과 {410,4}", "같은 계획과 매개변수", "표 길이와 열별 커밋먼트, 검증 설정"]}
            steps={[
              { code: "T ← replay(setup, plan, result, lengths, commitments, round_messages)", note: "검증자가 얻은 질문값과 증명자가 쓴 질문값이 일치해야 한다." },
              { code: "subclaim ← sumcheck.verify_without_evaluation(T, vars=3, claimed_sum=0)", note: "각 라운드의 일관성을 살펴 마지막 점 r과 기대하는 평가값을 구한다." },
              { code: "plan_eval ← plan.verifier_evaluate(builder, column_evals, length_chi, params)", note: "같은 SQL 연산 트리를 r에서 다시 계산한다." },
              { code: "require plan_eval.columns = result.mle_evaluations(r)", note: "반환 표의 410과 4를 평가한 값이 계획의 계산 결과와 맞아야 한다." },
              { code: "require builder.sumcheck_evaluation = subclaim.expected_evaluation", note: "다시 구성한 ZeroSum 관계가 합 검사의 마지막 주장과 맞아야 한다." },
              { code: "CP.verify_batched_proof(commitments, evals, r)", note: "마지막으로 제출한 평가값이 실제 커밋먼트와 맞는지 확인한다." },
            ]}
            output="검증한 결과 표와 verification_hash"
          />

          <div className="not-prose flex flex-wrap gap-2">
            <CodeViewButton label="반환 결과와 합, 열기 결과 확인" onClick={() => openSource("posql-verifier-checks")} />
          </div>

          <p>
            마지막 오류 문구에는 “Inner product proof”라고 적혀 있다. 코드가 사용하는 <code>CP</code>에는 여러 구현이 올 수 있다. 오류 문구만으로 방식을 짐작하지 않으려면 사용한 자료형과 설정도 함께 기록해야 한다.
          </p>
        </section>

        <section id="failure-boundaries" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">09 · 실행한 시험과 남은 시험</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">CPU 시험 3개를 통과했지만 전체 SQL 통합 시험은 남았다</h2>
            <ShortExplainer spec={SECTION_10} />
            <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-1.5 sm:p-3">검증 항목</th><th className="p-1.5 sm:p-3">결과</th><th className="p-1.5 sm:p-3">말할 수 있는 범위</th></tr>
              </thead>
              <tbody>
                {[
                  ["공식 집계 예제 계산", "101+102+103+104=410, 행 수=4", "예시 계산이 기댓값과 일치"],
                  ["make_sumcheck_prover_state 시험", "통과", "공식 CPU 경로에서 합 검사에 필요한 상태 구성"],
                  ["단순 합 검사 시험", "통과", "공식 합 검사 증명 생성과 검증 경로 확인"],
                  ["단순 평가 증명, 길이 5", "통과", "5행을 한 점에서 평가하고 확인하는 시험 경로 점검"],
                  ["aggregate_exec 통합 시험", "로컬 미실행", "이 모듈에는 blitzar 기능이 필요"],
                  ["blitzar 기능 빌드", "Mac ARM에서 실패", "blitzar-sys가 리눅스만 지원해 중단"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="[overflow-wrap:anywhere] p-1.5 sm:p-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            원문에서는 고정한 소스의 공식 집계 시험과 하위 CPU 시험 세 개를 구분했다. 집계 시험은 소스를 읽었고 CPU 시험은 실행했다. 전체 SQL 통합 과정은 blitzar를 지원하는 리눅스 환경에서 다시 확인해야 한다.
          </p>
        </section>

        <section id="release" className="space-y-6 scroll-mt-20">
            <p className="text-sm font-semibold text-primary">10 · 운영 전 점검</p>
            <h2 className="mt-2 break-keep text-2xl font-bold">지원 문법과 데이터 버전을 정한 뒤 단계별 비용을 잰다</h2>
            <ShortExplainer spec={SECTION_11} />
            <div className="not-prose overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-xs sm:text-sm">
              <thead className="bg-muted/40">
                <tr><th className="p-1.5 sm:p-3">배포 전 확인</th><th className="p-1.5 sm:p-3">고정할 것</th><th className="p-1.5 sm:p-3">점검 사례</th></tr>
              </thead>
              <tbody>
                {[
                  ["쿼리의 뜻", "지원하는 연산자와 자료형, NULL, 범위 초과, 매개변수", "틀린 조건과 집계, 자료형, 지원하지 않는 문법"],
                  ["검증할 내용", "소스 SHA와 SETUP_HASH, 계획 직렬화, 결과 형식", "계획이나 결과, 길이 불일치"],
                  ["자료 식별", "표와 열의 커밋먼트, 행 범위, 최신성의 근거", "오래됐거나 일치하지 않는 커밋먼트"],
                  ["증명 설정", "CP 방식과 양측의 설정, 보안 매개변수", "잘못된 설정과 열기 결과, 형식이 잘못된 증명"],
                  ["비용", "자료 반입과 고정, 조회 실행, 합 검사, 열기와 검증, 증명 크기, RSS와 VRAM", "같은 작업과 하드웨어로 이전 설정과 비교"],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-border align-top">
                    {row.map((cell, index) => <td key={`${row[0]}-${index}`} className="[overflow-wrap:anywhere] p-1.5 sm:p-3">{cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p>
            이 글이 기준으로 삼은 커밋의 태그는 <code>v0.131.2</code>다. 해당 버전의 README는 개발과 보안 감사가 진행 중이라고 밝힌다. 최신 개발 버전의 성능이나 지원 문법이 배포본에서도 같다고 가정할 수 없다. 커밋과 Cargo.lock, 빌드 도구, 기능 선택, 설정과 직렬화 시험 자료를 함께 보관한다.
          </p>

          <div id="paper-proof-of-sql-source">
            <CitationBlock source="Space and Time · sxt-proof-of-sql commit f28544df" citeKey={1} type="code" href={SOURCE}>
              <p><strong>문제</strong>는 미리 정한 열에 대한 SQL 조회 결과를 짧은 증명으로 확인하는 일이다.</p>
              <p><strong>기준 버전</strong>은 한국 시각 2026-10-28의 커밋 <code>f28544df</code>이며 로컬 태그는 <code>v0.131.2</code>다.</p>
              <p><strong>직접 확인한 범위</strong>는 집계 예제, 양쪽의 검증 기록, 합과 결과 및 커밋먼트 열기 검사, 공통 인터페이스다. 원문은 CPU로 실행한 시험 세 개를 별도로 기록했다.</p>
              <p><strong>지원 문법</strong>은 <a href={SQL_SPEC}>해당 버전의 SQL 명세</a>에 나온 SELECT와 WHERE, 일부 집계와 조인, 명시한 자료형으로 한정한다.</p>
              <p><strong>한계</strong>가 있다. 모든 SQL, 자동 비밀 보장과 최신성, 데이터 가용성, 맥에서의 전체 집계 통합 시험이나 운영 보안 감사 완료를 확인한 자료로 볼 수 없다.</p>
            </CitationBlock>
          </div>

          <div id="paper-dory">
            <CitationBlock source="Lee · Dory" citeKey={2} href={DORY}>
              <p><strong>문제</strong>는 공개된 설정으로 구조가 있는 벡터의 관계를 짧은 증거로 확인하는 일이다.</p>
              <p><strong>기여</strong>는 페어링 기반 커밋먼트와 재귀적인 일반화 내적 논증을 제시한 점이다.</p>
              <p><strong>여기서의 역할</strong>은 Proof of SQL에서 열의 평가값을 확인하는 구현 중 하나의 배경을 설명하는 데 있다.</p>
              <p><strong>한계</strong>가 있다. Dory 자체가 SQL 의미와 데이터 최신성, 가용성 또는 자동 영지식을 보장하지는 않는다.</p>
            </CitationBlock>
          </div>
        </section>
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ "sxt-proof-of-sql": proofOfSqlTree }}
        projectMetas={{
          "sxt-proof-of-sql": {
            id: "sxt-proof-of-sql",
            label: "sxt-proof-of-sql · Rust · v0.131.2",
            badgeClass: "bg-emerald-500/10 border-emerald-500 text-emerald-700",
          },
        }}
      />
    </>
  );
}
