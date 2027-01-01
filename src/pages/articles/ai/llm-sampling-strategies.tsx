import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import LlmSamplingStrategiesViz from "./llm-sampling-strategies/viz/LlmSamplingStrategiesViz";
import TopKVersusTopPViz from "./llm-sampling-strategies/viz/TopKVersusTopPViz";
import { TEMPERATURE_SHORT } from "./llm-sampling-strategies/viz/temperature.shorts";
import { TESTTIME_SHORT } from "./llm-sampling-strategies/viz/testtime.shorts";
import { TOPK_SHORT } from "./llm-sampling-strategies/viz/topk.shorts";
import { LlmArchitectureLocator, LlmArchitectureMapReturn } from "./shared/LlmArchitectureLocator";

/**
 * Sampling 전략은 temperature로 분포를 바꾸고 top-k·top-p로 자른다
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 * 글 머리 큰 그림: src/content/book-toc/flow/ai/articles/llm-sampling-strategies.shorts.ts (장면 하나 = 절 하나).
 * 절 머리 그림: problem=LlmSamplingStrategiesViz, temperature=TEMPERATURE_SHORT, top-k=TOPK_SHORT, top-p=TopKVersusTopPViz, test-time-compute=TESTTIME_SHORT.
 */
export default function LlmSamplingStrategiesArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmArchitectureLocator
        current="sampling"
        question="같은 점수에서 어떤 토큰을 후보로 남기고 다음 출력으로 고를까?"
        fixture="토큰 다섯 개의 원래 분포에 온도, top-k, top-p를 각각 적용해 본다. 마지막에는 온도를 바꾼 뒤 top-p를 적용하면 몇 개가 남는지 비교한다."
        parentHref="/cs/ai/transformer-architecture#output-head"
        parentLabel="트랜스포머가 다음 토큰의 점수를 구하는 출력층"
      />
      <section id="problem" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 토큰 다섯 개에서 top-k는 2개, top-p는 3개를 남긴다
        </h2>
        <LlmSamplingStrategiesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Temperature T=1일 때 다음 token 분포가 [0.50, 0.20, 0.15, 0.10, 0.05]라고 하자. Temperature
            0.5는 이를 [0.769, 0.123, 0.069, 0.031, 0.008]로 더 뾰족하게 만든다.
            자르는 예는 이 결과가 아니라 T=1인 원본에서 다시 시작한다. Top-k=2를 적용하면
            A·B만, top-p=0.8을 적용하면 누적 0.85가 되는
            A·B·C까지 남는다.
          </p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>T=0.5를 적용하면 1등 token A의 확률이 0.50보다 커질까?</li>
            <li>Top-k=2는 분포 모양과 상관없이 정확히 A·B 두 개만 남길까?</li>
            <li>Top-p=0.8은 누적 확률이 0.70인 A·B에서 멈출까?</li>
          </ol>
          <p>
            순서대로 <strong>예, 예, 아니요</strong>가 답이다. Top-p는 누적 확률이 기준 이상이
            될 때까지 확률이 큰 순서로 더하므로 C까지 포함해 0.85를 만든 뒤 재정규화한다.
          </p>
        </div>
        <ContentBoundary article="llm-sampling-strategies" />
        <AlgorithmBlock
          title="한 decode step: logits → temperature → truncation → renormalize → sample"
          input={["logits z (vocab 크기)", "temperature T (T>0)", "truncation 방식과 파라미터(k 또는 p)"]}
          steps={[
            { code: "z' ← z / T", note: "Temperature로 logit 간격을 좁히거나 넓힌다. T<1이면 상위 token에 더 몰리고, T>1이면 평평해진다." },
            { code: "p ← softmax(z')", note: "조절된 logit을 softmax에 넣어 확률 분포로 바꾼다." },
            { code: "V ← truncate(p, method, param)", note: "Top-k는 확률 상위 k개를, top-p는 확률이 큰 순서로 더한 합이 처음 param 이상이 되는 순위까지 남긴다." },
            { code: "p' ← renormalize(p, V)", note: "V 안의 확률만 합이 1이 되도록 다시 나눈다. V 밖은 0이다." },
            { code: "token ← sample(p')", note: "재정규화된 분포 p'에서 하나를 뽑아 다음 step의 조건에 더한다." },
          ]}
          output="선택된 token 하나 (다음 step 의 prefix 에 추가)"
        />
        <TermBreakdown
          title="결정 축의 두 갈래"
          description="같은 분포를 두고 그대로 최댓값을 고르느냐, 자르고 다시 표본을 뽑느냐에서 길이 갈린다."
          items={[
            { term: "결정적 tie-break", description: "Greedy는 매 step 확률이 가장 높은 token을 그대로 고르고, beam search는 누적 score 상위 몇 개의 경로를 끝까지 유지한다.", example: "Beam width 4 면 후보 경로 4개를 끝까지 유지", boundary: "같은 입력에 항상 같은 출력을 내지만 반복되거나 짧고 일반적인 문장에 수렴하기 쉽다." },
            { term: "확률적 규칙", description: "분포를 temperature로 바꾸고 top-k나 top-p로 자른 뒤, 재정규화된 분포에서 표본을 뽑는다.", example: "T=0.7, top-p=0.9 조합이 흔한 기본값", boundary: "표본추출이라 같은 prefix에서도 매번 다른 token이 나올 수 있다." },
          ]}
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            확률적 decode step은 logit을 temperature로 조절하고, top-k나 top-p로
            후보를 자른 뒤, 남은 확률을 다시 1로 만들어 표본을 뽑는다. 이 결정은{" "}
            <Link to="/cs/ai/seq2seq#decoder">autoregressive decoding</Link>의 매 step에서
            반복되고, 입력 분포는 <Link to="/cs/ai/softmax#overview">softmax</Link>가 만든다.
          </p>
        </div>
      </section>

      <section id="temperature" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          온도는 후보를 자르기 전에 확률이 얼마나 쏠리는지 바꾼다
        </h2>
        <ShortExplainer spec={TEMPERATURE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Temperature는 logit을 0보다 큰 T로 나눈 뒤 softmax에 넣는 변환이다. T&lt;1이면 상위 token에
            확률이 더 몰리고 T&gt;1이면 token 사이 확률 차이가 줄어 분포가 평평해진다. 변환 자체는{" "}
            <Link to="/cs/ai/softmax#temperature">기존 글</Link>이 정의했으므로, 여기서는 그 결과가
            top-k·top-p의 입력으로 들어가는 모습만 따라간다.
          </p>
          <p>
            5개 token 분포 [0.50, 0.20, 0.15, 0.10, 0.05]에 T=0.5를 적용하면 [0.769, 0.123, 0.069, 0.031, 0.008]로 1등
            token에 더 몰리고, T=2를 적용하면 [0.340, 0.215, 0.186, 0.152, 0.107]로 다섯 token의 확률이 서로 가까워진다.
          </p>
          <p>
            Logit을 T로 나눈 뒤 다시 softmax하는 이 변환은 원래 확률 p_i를 p_i^(1/T)로 올리고
            다시 정규화한 것과 같은 결과를 낸다. T=0.5이면 다섯 확률을 각각 제곱한 값의 합이
            0.325이므로 A의 확률은 0.25 ÷ 0.325 ≈ 0.769다. 생성할 때는 이 분포를
            top-k나 top-p로 자를 수 있다. 다음 top-k 절의 계산은 T=1인 원본 분포에서 다시 시작하고, 온도를
            먼저 바꾼 분포는 top-p 절의 그림에서 비교한다.
          </p>
        </div>
      </section>

      <section id="top-k" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Top-k는 확률이 높은 순서로 k개만 남긴다
        </h2>
        <ShortExplainer spec={TOPK_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Top-k sampling은 확률이 큰 순서로 k개 token만 남기고 나머지는 0으로 만든 뒤, 남은 k개의 합이 1이 되도록 다시 정규화하는 방법이다. k는 분포
            모양과 무관한 고정 값이라 아주 평평한 분포에서도 정확히 k개만 남는다.
          </p>
          <p>
            T=1인 원본 분포 [0.50, 0.20, 0.15, 0.10, 0.05]에 k=2를 적용하면 A, B만 남고 나머지 세 token은 확률 0이 된다. 남은 합 0.7로
            나누면 A=0.714, B=0.286이 되는데, C의 0.15가 B의 0.2와 크게 다르지 않아도 그대로 버려진다.
          </p>
        </div>
        <ExplainedFormula
          question="Top-k truncation은 분포를 어떻게 자르고 다시 정규화할까?"
          idea="확률이 큰 순서로 k개까지만 남기고 나머지를 0으로 만든 뒤, 남은 k개의 합이 1이 되도록 나눈다."
          formula={String.raw`V^{(k)}=\operatorname{top\text{-}k}_i(p_i),\qquad p'_i=\frac{p_i\,[i\in V^{(k)}]}{\sum_{j\in V^{(k)}}p_j}`}
          annotatedFormula={String.raw`V^{(k)}=\underbrace{\operatorname{top\text{-}k}_i(p_i)}_{\text{확률 상위 }k\text{개 index}},\qquad p'_i=\frac{\overbrace{p_i\,[i\in V^{(k)}]}^{\text{집합 밖은 0}}}{\underbrace{\sum_{j\in V^{(k)}}p_j}_{\text{남은 확률의 합으로 나눔}}}`}
          mobileFormula={String.raw`\begin{gathered}V^{(k)}=\underbrace{\operatorname{top\text{-}k}_i(p_i)}_{\text{확률 상위 }k\text{개 번호}}\\[17pt]p'_i=\frac{\overbrace{p_i\,[i\in V^{(k)}]}^{\text{집합 밖은 0}}}{\underbrace{\sum_{j\in V^{(k)}}p_j}_{\text{남긴 확률의 합}}}\end{gathered}`}
          operations={[
            { expression: String.raw`V^{(k)}=\operatorname{top\text{-}k}_i(p_i)`, annotation: ["확률이 큰 순서로 정렬해", "상위 k개 token의 index 집합을 고른다"] },
            { expression: String.raw`p_i\,[i\in V^{(k)}]`, annotation: ["집합 안의 token은 원래 확률을 두고", "집합 밖은 0으로 만든다"] },
            { expression: String.raw`\sum_{j\in V^{(k)}}p_j`, annotation: ["남은 k개 확률의 합을 구해", "그 합으로 나눠 다시 1로 만든다"] },
          ]}
          terms={[
            { symbol: "k", name: "Truncation 크기", description: "매 step 고정된 값으로, 분포 모양과 무관하게 정확히 k개를 남긴다." },
            { symbol: "p_i", name: "자르기 전 확률", description: "점수를 온도 T(T>0)로 나누고 softmax를 적용해 얻은 확률이다. 아래 풀이는 T=1일 때의 원래 분포로 시작한다." },
            { symbol: String.raw`V^{(k)}`, name: "남기는 index 집합", description: "확률 상위 k개의 index로, 크기가 항상 k로 고정된다." },
          ]}
          assumptions={["Tie가 있으면 구현마다 처리 규칙(정렬 안정성 등)이 다르다.", "k는 분포 모양과 무관한 고정 값이라 아주 평평한 분포에서도 k개만 남는다."]}
          interpretation="분포 [0.5, 0.2, 0.15, 0.1, 0.05]에 k=2를 적용하면 남는 것은 A, B뿐이고 합 0.7로 나눠 0.714, 0.286이 된다. C의 0.15는 B의 0.2와 큰 차이가 없어도 버려진다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Fan 외(2018)는 이야기 생성에서 k=10을 썼다. Beam search는 흔한 구절만 반복해 짧고 일반적인 문장을 만들고, 순수 표본추출은 학습 때 보지
            못한 낮은 확률 단어를 가끔 뽑아 생성을 망가뜨린다. k로 그 위험만 잘라내면서 다양성은 남긴다는 것이 근거였다.
          </p>
        </div>
        <div id="paper-top-k-sampling" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Fan, Lewis, Dauphin · Hierarchical Neural Story Generation"
            citeKey={1}
            href="https://arxiv.org/abs/1805.04833"
          >
            2018년 논문은 조건부 이야기 생성에서 beam search가 흔한 구절을 반복해 짧고 일반적인
            문장을 만드는 문제와, 순수 표본추출이 학습 때 보지 못한 낮은 확률 단어를 뽑아 생성을
            망가뜨리는 문제를 함께 지적하고, 확률 상위 k=10개 token만 남겨 표본을 뽑는 top-k
            sampling을 채택했다. 사람 평가자가 2:1 비율로 비계층적 baseline보다 선호한
            결과는 저자 자기보고이며 story generation task에 한정된다.
          </CitationBlock>
        </div>
      </section>

      <section id="top-p" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Top-p는 누적 확률에 따라 남길 후보 수를 매번 정한다
        </h2>
        <TopKVersusTopPViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Top-p sampling은 확률을 큰 순서로 누적하다가 그 합이 처음 p 이상이 되는 token까지만
            남기고 재정규화하는 방법이다. 분포가 뾰족하면 적은 수만, 평평하면 많은 수를 남기므로
            top-k처럼 개수를 고정하지 않는다.
          </p>
          <p>
            T=1인 원본 분포 [0.50, 0.20, 0.15, 0.10, 0.05]에 p=0.8을 적용하면 A+B=0.70으로 아직 부족해 C까지 더한 0.85에서 넘는다. 남는 것은
            A, B, C 세 개이고 0.588, 0.235, 0.176으로 재정규화되므로, 같은 분포에 top-k=2를 적용했을 때보다 하나 더 남는다. 세 값은 소수 셋째 자리까지
            반올림한 것이라 더하면 0.999로 보이지만, 반올림하기 전의 합은 1이다.
          </p>
        </div>
        <ExplainedFormula
          question="Top-p(nucleus) truncation은 남길 token 수를 어떻게 정할까?"
          idea="확률을 큰 순서로 누적하다가 합이 처음 p 이상이 되는 token까지만 남기므로, 분포가 뾰족하면 적게, 평평하면 많이 남는다."
          formula={String.raw`\begin{gathered}p_{(1)}\ge p_{(2)}\ge\cdots,\qquad m=\min\Big\{r:\sum_{j=1}^{r}p_{(j)}\ge p\Big\}\\[10pt]V^{(p)}=\{(1),\ldots,(m)\},\qquad p'_i=\frac{p_i\,[i\in V^{(p)}]}{\sum_{j\in V^{(p)}}p_j}\end{gathered}`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{p_{(1)}\ge p_{(2)}\ge\cdots}_{\text{확률이 큰 순서}},\qquad m=\underbrace{\min\Big\{r:\sum_{j=1}^{r}p_{(j)}\ge p\Big\}}_{\text{합이 처음 }p\text{ 이상이 되는 순위}}\\[17pt]V^{(p)}=\underbrace{\{(1),\ldots,(m)\}}_{\text{1위부터 }m\text{위까지}},\qquad p'_i=\frac{\overbrace{p_i\,[i\in V^{(p)}]}^{\text{집합 밖은 0}}}{\underbrace{\sum_{j\in V^{(p)}}p_j}_{\text{남은 확률의 합으로 나눔}}}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}p_{(1)}\ge p_{(2)}\ge\cdots\\[12pt]m\\[2pt]=\underbrace{\min\Big\{r:\sum_{j=1}^{r}p_{(j)}\ge p\Big\}}_{\substack{\text{합이 처음 }p\text{ 이상이}\\\text{되는 순위}}}\\[17pt]V^{(p)}=\underbrace{\{(1),\ldots,(m)\}}_{\text{1위부터 }m\text{위까지}}\\[17pt]p'_i=\frac{\overbrace{p_i\,[i\in V^{(p)}]}^{\text{집합 밖은 0}}}{\underbrace{\sum_{j\in V^{(p)}}p_j}_{\text{남긴 확률의 합}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\sum_{j=1}^{r}p_{(j)}\ge p`, annotation: ["확률이 큰 순서로 r개를 더해", "합이 처음 p 이상이 되는 순위 m을 찾는다"] },
            { expression: String.raw`V^{(p)}=\{(1),\ldots,(m)\}`, annotation: ["1위부터 m위까지의 token만 모아", "V^(p)로 둔다(m은 매 step 다르다)"] },
            { expression: String.raw`\sum_{j\in V^{(p)}}p_j`, annotation: ["남은 token 확률의 합으로 나눠", "다시 1이 되도록 재정규화한다"] },
          ]}
          terms={[
            { symbol: "p", name: "누적 확률 threshold", description: "0과 1 사이의 값으로, 논문은 실험적으로 0.95를 쓴다." },
            { symbol: String.raw`p_{(r)}`, name: "순위 r의 확률", description: "r번째로 큰 확률이다. 아래 첨자의 괄호는 token 번호가 아니라 순위를 뜻한다." },
            { symbol: "m", name: "남기는 개수", description: "1위부터 더한 합이 처음 p 이상이 되는 순위다. 원본 분포에서 p=0.8이면 m=3이다." },
            { symbol: String.raw`V^{(p)}`, name: "남기는 index 집합", description: "1위부터 m위까지의 token으로, 크기 m이 매 step 달라진다." },
            { symbol: "p_i", name: "자르기 전 확률", description: "점수를 온도 T(T>0)로 나누고 softmax를 적용해 얻은 확률이다. 아래 풀이는 T=1일 때의 원래 분포로 시작한다." },
          ]}
          assumptions={["항상 확률 내림차순으로 누적하며, 동률인 token의 순서는 top-k처럼 구현의 정렬 규칙이 정한다. 누적합이 p와 같아도 멈추므로 p=0.7이면 A+B=0.70에서 A·B만 남는다.", "Threshold p를 정하는 이론적 규칙은 없고 논문은 실험으로 0.95를 골랐다."]}
          interpretation="T=1인 원본 분포 [0.50, 0.20, 0.15, 0.10, 0.05]에 p=0.8을 적용하면 A+B=0.70으로는 부족하고 C까지 더한 0.85에서 처음 기준 이상이 되므로 m=3이다. A·B·D의 합도 0.80이지만 3위 C를 건너뛴 묶음이라 고르지 않는다. 남은 A, B, C는 0.588, 0.235, 0.176으로 재정규화된다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Greedy나 top-k=40 같은 좁은 truncation은 반복(degeneration)을 만든다. 한 번
            반복된 구절은 다음 step에서 확률이 더 올라가는 positive feedback이 있어, 결정적
            규칙일수록 그 구절을 계속 고르게 된다.
          </p>
          <div className="not-prose my-6 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="py-2 pr-4 font-semibold">방법</th>
                  <th className="py-2 pr-4 font-semibold">Perplexity</th>
                  <th className="py-2 pr-4 font-semibold">Self-BLEU</th>
                  <th className="py-2 font-semibold">반복률</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b border-border/60">
                  <td className="py-2 pr-4 text-foreground">사람 텍스트</td>
                  <td className="py-2 pr-4">12.38</td>
                  <td className="py-2 pr-4">0.31</td>
                  <td className="py-2">0.28%</td>
                </tr>
                <tr className="border-b border-border/60">
                  <td className="py-2 pr-4 text-foreground">Nucleus p=0.95</td>
                  <td className="py-2 pr-4">13.13</td>
                  <td className="py-2 pr-4">0.32</td>
                  <td className="py-2">0.36%</td>
                </tr>
                <tr className="border-b border-border/60">
                  <td className="py-2 pr-4 text-foreground">Top-k=40</td>
                  <td className="py-2 pr-4">6.88</td>
                  <td className="py-2 pr-4">0.39</td>
                  <td className="py-2">0.78%</td>
                </tr>
                <tr>
                  <td className="py-2 pr-4 text-foreground">순수 표본추출</td>
                  <td className="py-2 pr-4">22.73</td>
                  <td className="py-2 pr-4">0.28</td>
                  <td className="py-2">0.22%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            사람 텍스트와의 차이를 열마다 계산하면 Nucleus p=0.95는 perplexity가 0.75, self-BLEU가
            0.01로 표의 세 방법 가운데 가장 작다. 반복률만은 순수 표본추출이 0.06%p 차이로, 0.08%p
            차이인 Nucleus보다 사람에 조금 더 가깝다. Top-k=40은
            반복률이 사람의 세 배 가까이 높고, 순수 표본추출은 perplexity가 사람보다 훨씬 높아
            문장이 덜 일관된다. Holtzman 외(2020)가 GPT-2 large로 측정한 수치이다.
          </p>
        </div>
        <div id="paper-nucleus-sampling" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Holtzman, Buys, Du, Forbes, Choi · The Curious Case of Neural Text Degeneration"
            citeKey={2}
            href="https://arxiv.org/abs/1904.09751"
          >
            2020년 ICLR 논문은 우도가 높은 디코딩(greedy·beam search)이 오히려 반복적이고 이상한
            텍스트를 만드는 neural text degeneration을 지적하고, 누적 확률이 threshold p 이상이 되는
            가장 짧은 상위 구간에서만 표본을 뽑는 nucleus sampling을 제시했다. GPT-2 large로
            측정한 perplexity·self-BLEU·반복률 표는 저자 자기보고이며 p=0.95는 실험으로 고른
            값이다.
          </CitationBlock>
        </div>
        <TermBreakdown
          title="Top-k와 top-p의 차이"
          description="둘 다 분포를 자르고 재정규화하지만, 무엇을 고정하는지가 다르다."
          items={[
            { term: "Top-k", description: "항상 k개를 남겨 계산이 예측 가능하지만, 분포가 평평하면 너무 많이 자르고 뾰족하면 너무 적게 자를 수 있다.", example: "원본 분포에서 k=2 는 항상 정확히 2개", boundary: "고정 k가 모든 step의 분포 모양에 맞지 않을 수 있다." },
            { term: "Top-p", description: "누적 확률 기준으로 남는 개수가 매 step 달라져 분포 모양에 스스로 맞춰진다.", example: "T=2로 평평해진 분포에서 p=0.8은 4개까지 남김", boundary: "Threshold p 자체는 실험으로 고르는 값이라 최적값의 이론적 근거는 없다." },
          ]}
        />
      </section>

      <section id="test-time-compute" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          추론할 때 계산을 더 하면 답이 얼마나 나아질까?
        </h2>
        <ShortExplainer spec={TESTTIME_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Test-time compute는 model parameter를 고정한 채 추론 시점에 더 많은 연산(여러 후보
            생성, 더 긴 reasoning, 탐색)을 써서 답의 품질을 올리는 축이다. 지금까지 다룬
            temperature·top-k·top-p가 한 step의 분포를 다루는 것과 달리, 이 축은 여러 step이나
            여러 후보에 걸친 연산 배분을 다룬다.
          </p>
          <p>
            이 연산을 문제 난이도에 맞게 배분하는 것이 compute-optimal scaling이다. 쉬운
            문제에 배분을 몰아 쓰면 낭비이고, 어려운 문제에 너무 적게 쓰면 애초에 답이 나오지
            않는다.
          </p>
          <p>
            Snell 외(2024)는 문제 난이도에 test-time compute를 적응적으로 배분하는
            compute-optimal 전략이 고정 배분보다 최대 4배 효율적이고, 쉽거나 중간 난이도인
            문제에서는 test-time compute만으로 14배 더 큰 model과 동등한 정확도를 낼 수 있다고
            보고했다. 어려운 문제에서는 여전히 pretraining 쪽 투자가 유리했다.
          </p>
          <p>
            여러 답 후보를 만들어 고르는 방법(best-of-N), 후보를 트리로 넓히고 가지를 치는 방법(tree search),
            틀린 답을 스스로 고치는 방법(self-correction)은 모두 추론 시점에 계산을 더 쓴다.
            세 방법은 <Link to="/cs/ai/search-based-reasoning-and-test-time-compute">여러 답 후보를 비교하고 고르는 글</Link>에서 다룬다.
          </p>
        </div>
        <div id="paper-test-time-compute-scaling" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Snell, Lee, Xu, Kumar · Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters"
            citeKey={3}
            href="https://arxiv.org/abs/2408.03314"
          >
            2024년 논문은 test-time compute를 문제 난이도에 맞춰 배분하는 compute-optimal
            전략이 고정 전략 대비 최대 4배 효율적이고, PRM 기반 탐색과 순차 revision을 난이도별로
            섞으면 쉽거나 중간 난이도 문제에서 test-time compute만으로 14배 큰 model과 동등한
            정확도를 낼 수 있다고 보고했다. PaLM 2-S 계열과 MATH benchmark 기준이며 어려운
            문제에서는 pretraining이 여전히 유리했다.
          </CitationBlock>
        </div>
        <ProgressiveDetail
          title="실무에서는 어떤 조합을 기본값으로 쓸까?"
          preview="Sampling을 쓰는 대화·생성형 서비스는 T=0.7~1.0에 top-p=0.9 안팎을 기본으로 두고 top-k는 극단적인 낮은 확률 token을 막는 안전망으로만 남겨 둔다. 평가나 재현성이 중요하면 greedy로 고정하고, 정확도가 더 필요하면 test-time compute를 늘린다."
        >
          <p>
            온도 T, top-k, top-p 세 값은 서로 다른 실패를 막는다. T가 너무 낮으면 반복이, 너무 높으면 문법이 깨지는 표본이 늘고, top-k가 너무 작으면 다양성이 죽고 top-p가 너무 크면
            저확률 token이 다시 섞인다. 자기 workload의 반복률과 문법 오류율을 재는 것이 기본값을 정하는 유일한 방법이다.
          </p>
          <p>
            Test-time compute는 이 세 값과 독립적으로 조절할 수 있는 네 번째 축이다. 같은
            top-p=0.9 설정으로 후보를 하나만 뽑을 수도, 여러 개 뽑아 그중 하나를 고를 수도
            있다. 한 단계에서 토큰을 고르는 일과 여러 단계에 걸쳐 답 후보를 고르는 일을 구분하자.
          </p>
        </ProgressiveDetail>
      </section>
      <LlmArchitectureMapReturn
        title="샘플링은 모델이 낸 점수를 온도로 조절해 확률로 바꾸고, 남길 후보를 추려 다음 토큰 하나를 고른다."
        detail="책의 다음 장에서는 Word2Vec이 단어 번호로 벡터를 읽는 과정을 살펴본다. 긴 입력에서 학습 범위를 넘어선 위치를 해석하는 방법은 YaRN 글에서 볼 수 있다."
        nextHref="/cs/ai/yarn-rope-extension"
        nextLabel="관련 글 · YaRN과 위치 확장"
      />
    </div>
  );
}
