const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: effort-knob(4절) → providers(5절) → loop-cache(6절). 모든 항목은 2026-12-25에 공식 문서를 열어 확인한 것입니다. */
export default function Knob() {
  return (
    <>
      <section id="effort-knob" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 손잡이는 상한이 아니라 성향이다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            생각의 양을 다루는 방법은 세 번 바뀌었습니다. 처음에는 생각에 쓸 토큰 수의 상한을 사람이 직접 정했고, 다음에는 낮음·중간·높음 같은 노력 단계를 골랐으며, 지금은 모델이 요청의 난도를 보고 생각할지 말지와 얼마나 할지를 스스로 정하고 사람은 단계로 그 성향만 밀어 줍니다.
          </p>
          <p className="leading-7">
            Anthropic 문서는 이 단계를 "엄격한 토큰 예산이 아니라 행동 신호"라고 부릅니다. 단계가 낮아도 충분히 어려운 문제에서는 여전히 생각하고, 다만 높은 단계보다 덜 합니다. 적응형 사고는 아예 토큰 상한(budget_tokens)을 받지 않고, 상한을 직접 주는 방식은 이전 모델 일부에만 남아 있습니다.
          </p>
          <p className="leading-7">
            단계가 바꾸는 것은 생각만이 아닙니다. 같은 문서는 노력이 답 글과 도구 호출의 수와 길이에까지 걸린다고 적습니다. 낮은 단계는 도구 호출을 합치고 서문 없이 곧바로 행동하며, 높은 단계는 호출을 늘리고 계획을 먼저 설명합니다.
          </p>
          <p className="leading-7">
            그래서 단계를 올릴 때 얻는 것과 치르는 것이 같은 방향으로 움직이지 않습니다. 같은 문서의 추천은 대부분의 능력 이득이 이미 high에서 나오고 그 위는 과제에 따라 들쭉날쭉하며, max는 xhigh보다 느리고 비싼데 이득은 작은 경우가 많다는 것입니다.
          </p>
        </div>
      </section>

      <section id="providers" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 세 공급자의 손잡이와 과금 문장 (2026-12-25 확인)</h2>
        <div className={PROSE}>
          <p className="leading-7">
            세 곳 모두 단계 이름은 비슷하지만 어떤 단계가 있는지와 기본값은 모델마다 다르고, 문서가 모델별 표로 적습니다. 모델 이름은 빨리 바뀌므로 표에는 적지 않고, 쓰기 전에 문서의 모델별 표를 다시 보라는 뜻으로 읽어 주세요.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">공급자</th>
                <th className="py-2 pr-3">손잡이와 값</th>
                <th className="py-2 pr-3">기본값</th>
                <th className="py-2 pr-3">과금 문장</th>
                <th className="py-2">사용량에서 찾는 칸</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">Anthropic</td>
                <td className="py-2 pr-3">output_config.effort: low, medium, high, xhigh, max (최신 모델은 다섯 단계 모두)</td>
                <td className="py-2 pr-3">모델마다 medium 또는 high</td>
                <td className="py-2 pr-3">생각은 출력 토큰으로 청구, 표시 여부와 무관. 맥락에 남은 이전 턴 생각은 입력으로 청구</td>
                <td className="py-2">usage.output_tokens_details.thinking_tokens</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">OpenAI</td>
                <td className="py-2 pr-3">reasoning.effort: none, minimal, low, medium, high, xhigh, max 중 모델이 받는 값</td>
                <td className="py-2 pr-3">문서의 표에 적힌 모델은 medium</td>
                <td className="py-2 pr-3">추론 토큰은 보이지 않아도 맥락 창을 차지하고 출력 토큰으로 청구</td>
                <td className="py-2">usage.output_tokens_details.reasoning_tokens</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">Google</td>
                <td className="py-2 pr-3">thinking_level: minimal, low, medium, high, xhigh 중 모델이 받는 값</td>
                <td className="py-2 pr-3">대부분 켜짐, 모델마다 minimal·medium·high</td>
                <td className="py-2 pr-3">API가 요약만 돌려줘도 만든 생각 토큰 전체로 청구. 답 토큰과 생각 토큰의 합이 응답 가격</td>
                <td className="py-2">usage의 total_thought_tokens</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표에서 읽을 것은 이름보다 출력 상한입니다. 세 곳 모두 출력 상한(max_tokens, max_output_tokens)에 생각이 포함되므로 상한이 작으면 생각하다가 끊겨 빈 답이 나오는데, 그때도 만든 생각 토큰은 청구됩니다.
          </p>
          <p className="leading-7">
            Google 문서는 비용이나 지연을 줄이려면 출력 상한을 작게 잡지 말고 단계를 낮추라고 안내하고, OpenAI는 처음 실험할 때 생각과 출력을 합쳐 최소 25,000토큰을 비워 두라고 권합니다. 줄이는 손잡이는 단계이고, 상한은 사고를 막는 안전 장치로만 쓰라는 뜻으로 읽힙니다.
          </p>
          <p className="leading-7">
            생각을 아예 끄는 방법은 모델마다 갈립니다. Anthropic의 최신 모델 일부는 끄는 값을 보내면 400 오류를 돌려주고, OpenAI도 모델에 따라 none을 받지 않습니다. 끌 수 있다고 가정한 코드는 모델을 바꿀 때 가장 먼저 깨집니다.
          </p>
        </div>
      </section>

      <section id="loop-cache" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 도구 루프와 캐시에서는 어떻게 되나</h2>
        <div className={PROSE}>
          <p className="leading-7">
            도구를 쓰는 루프에서는 호출 하나마다 생각을 새로 정합니다. Anthropic 문서에 따르면 도구 결과만 처리하는 후속 요청은 어떤 단계에서도 생각을 건너뛸 수 있고, 도구 호출을 강제하면 응답이 곧바로 호출로 시작해서 생각이 없습니다. 그래서 응답에 생각 블록이 있을 때와 없을 때를 코드가 모두 받아야 합니다.
          </p>
          <p className="leading-7">
            대화 중간에 단계를 바꾸는 일은 캐시와 부딪힙니다. 요청 전체에 걸리는 단계 값은 렌더된 프롬프트에 영향을 주어 앞부분의 캐시를 깰 수 있어서, 같은 문서는 캐시를 쓰는 긴 세션이라면 시작할 때 정한 단계를 유지하라고 합니다. 메시지 단위로 바꾸는 별도 경로를 지원하는 모델에서는 캐시가 유지됩니다.
          </p>
          <p className="leading-7">
            에이전트 루프 전체에 토큰 예산을 주는 방법은 이 글의 범위 밖이어서 3권의 에이전트 추론과 도구 글에서 따로 다룹니다. 이 글에서는 한 호출의 생각 길이를 정하는 손잡이와 그 값을 청구서에서 읽는 법까지만 확인합니다.
          </p>
        </div>
      </section>
    </>
  );
}
