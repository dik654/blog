import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import StackTable from "@/components/articles/stack-table";
import { TOTAL_ACTIVE_POOL_SHORT } from "./viz/pool.shorts";
import { TVA_HAND_SHORT, TVA_REAL_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → hand(2절) → real(3절). 숫자는 ../total-vs-active-parameters.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 671B 모델이 37B 모델만큼 빠르다는 말</h2>
        <ShortExplainer spec={TOTAL_ACTIVE_POOL_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            모델 카드에 "총 671B, 활성 37B"라고 적혀 있으면 질문이 둘 생긴다. 이 모델을 올리려면 메모리가 얼마나 필요하고, 토큰 하나를 만드는 데는 얼마나 걸릴까. 앞의 질문은 671B가, 뒤의 질문은 37B가 답하니 두 숫자는 서로 다른 것을 세고 있다.
          </p>
          <p className="leading-7">
            이 차이를 만드는 장치가 전문가 혼합(MoE)이고, 라우터와 부하 균형은 <Link to="/cs/ai/mixture-of-experts">MoE 글</Link>에서 다뤘다. 여기서는 "총량을 키우되 토큰마다 켜지는 양은 묶는다"는 목표를 세 가지 길로 나눠 보고, 길마다 실제 설정 파일의 숫자로 계산해 본다.
          </p>
          <p className="leading-7">
            첫째는 전문가 풀을 키우는 길, 둘째는 행렬 곱 없이 조회만 하는 표를 가속기 밖에 두는 길, 셋째는 입력을 읽을 때와 답을 쓸 때 켜지는 양을 다르게 두는 길이다. 마지막에는 "총량이 커지면 능력도 커지나"를 공급자가 낸 표로 확인한다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림에서 먼저 볼 것은 장부가 둘이라는 점이다. 메모리는 전문가 전부를, 계산은 고른 전문가만 센다. 그리고 고르지 않아도 항상 쓰는 몫이 따로 남는다는 것이 4절 이후 이야기의 출발점이다.
          </p>
        </div>
        <ContentBoundary article="total-vs-active-parameters" />
      </section>

      <section id="hand" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 64개 중 8개를 쓰면 메모리와 계산은 어떻게 갈릴까</h2>
        <ShortExplainer spec={TVA_HAND_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            작은 숫자로 시작하자. (가정) 은닉 차원이 2,048이고 전문가 하나가 게이트·업·다운 세 행렬로 이뤄진 피드포워드이며 중간 폭이 1,024다. 은닉 2,048과 중간 폭 1,024를 곱한 행렬이 세 개라 전문가 하나의 파라미터는 6,291,456개다.
          </p>
          <p className="leading-7">
            한 층에 이런 전문가가 64개면 402,653,184개를 올려 두어야 하고, 토큰 하나가 거치는 것은 8개 곧 50,331,648개로 12.5%다. 곱셈 수가 대략 파라미터 수와 같으니 이 층의 계산은 밀집 64개분의 8분의 1이다.
          </p>
          <p className="leading-7">
            그래서 "메모리는 64개분, 계산은 8개분"이라는 한 줄이 MoE의 전부다. 메모리가 계산보다 8배 크게 잡히는 쪽이 불편한 점이지만, 토큰 하나에 읽는 가중치는 8개분이라 배치가 작은 서비스에서는 읽는 양이 줄어드는 이점이 있다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            실제 모델에는 이 층 하나 말고도 어텐션, 처음 몇 층의 밀집 피드포워드, 입력·출력 표, 항상 켜지는 공유 전문가가 있다. 이것들은 "고르지 않는" 몫이어서 총량과 활성량 양쪽에 같은 크기로 들어간다. 3절에서 한 모델로 이를 직접 더해 본다.
          </p>
        </div>
      </section>

      <section id="real" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 실제 설정 파일로 671B와 37B를 다시 세어 보면</h2>
        <ShortExplainer spec={TVA_REAL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            DeepSeek-V3의 설정(2026-12-25 확인)은 은닉 7,168, 전문가 중간 2,048, 라우팅 전문가 256개에 공유 1개, 토큰당 라우팅 8개, 61층 가운데 처음 3층이 밀집(중간 18,432), 어휘 129,280이다. 어텐션은 잠재 압축(MLA)이라 질의·키·값 투영의 모양을 설정의 이름(q_lora_rank 1,536, kv_lora_rank 512 등)에서 읽어 곱했다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 설정 파일에서 총량과 활성량 복원"
          question="DeepSeek-V3의 설정만으로 카드의 총 671B와 활성 37B가 나올까?"
          scope="2026-12-25에 연 config.json과 카드의 값이다. 정규화·편향·라우터 가중치는 무시했고, 카드의 671B에는 다음 토큰 예측(MTP) 모듈 14B가 들어 있지 않다. 어텐션 투영의 모양은 설정 이름에서 읽은 가정이다."
          steps={[
            { label: "전문가 하나", expression: "3 × 7,168 × 2,048", result: "44,040,192", reason: "게이트·업·다운 세 행렬이 모두 은닉 × 중간 폭이다." },
            { label: "한 층의 풀", expression: "44,040,192 × 257", result: "11,318,329,344", reason: "라우팅 256개에 공유 1개를 더한 257개가 올라가 있어야 한다." },
            { label: "풀 전체", expression: "11,318,329,344 × 58", result: "656,463,101,952", reason: "61층 가운데 처음 3층이 밀집이라 MoE 층은 58개다." },
            { label: "어텐션", expression: "187,105,280 × 61", result: "11,413,422,080", reason: "질의 투영 둘, 키·값 압축과 복원, 출력 투영 다섯 행렬을 곱한 값이 층당 187,105,280이다." },
            { label: "밀집 3층과 입·출력 표", expression: "1,189,085,184 + 1,853,358,080", result: "3,042,443,264", reason: "밀집 피드포워드 3 × 7,168 × 18,432를 3층, 어휘 129,280 × 7,168을 입력용·출력용 두 벌 더한다." },
            { label: "총량", expression: "656.46B + 11.41B + 3.04B", result: "670.9B", reason: "카드의 총 671B와 맞는다." },
            { label: "활성량", expression: "(9 × 44,040,192 × 58 = 22.99B) + 11.41B + 1.19B + 0.93B", result: "36.5B", reason: "토큰이 거치는 전문가는 라우팅 8 + 공유 1이고, 입력 표는 조회뿐이라 출력 표만 곱셈에 든다. 카드는 37B다." },
          ]}
          conclusion="설정의 숫자만으로 총량 670.9B, 활성량 36.5B가 나오고, 활성량 가운데 약 13.5B(37%)는 어텐션·밀집 층·출력 표처럼 전문가가 아닌 몫이다."
          caveats={["어텐션 투영의 모양은 설정 이름에서 읽은 가정이고, 합이 카드와 0.01% 안에서 맞는다는 사실이 그 가정을 뒷받침한다.", "카드가 반올림한 값(671B, 37B)과의 차이는 무시한 정규화·편향·반올림 몫이다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            같은 계산이 다른 모델에서도 맞을까? 모두 설정의 값으로 위 방식을 되풀이했고, 어텐션은 질의·키·값·출력 네 행렬(Kimi K2는 위와 같은 잠재 압축)로 놓았다.
          </p>
        </div>
        <StackTable
          columns={["모델(카드 표기)", "총량 재계산", "활성량 재계산", "카드의 총 / 활성"]}
          rows={[
            ["DeepSeek-V3", "670.9B", "36.5B", "671B / 37B"],
            ["Qwen3-235B-A22B", "235.0B", "21.5B", "235B / 22B"],
            ["Kimi K2", "1,026B", "31.5B", "1T / 32B"],
            ["MiniCPM5-15B-A2.5B", "14.8B", "2.3B", "15B / 2.5B"],
          ]}
          caption="총량·활성량 재계산은 필자가 설정 파일의 값으로 계산한 것이다. MiniCPM5는 어텐션에 게이트가 붙어(use_gated_attention) 그 행렬을 세지 않아 활성량이 카드보다 조금 작게 나왔다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            네 모델 모두 총량은 반올림 안에서 맞고 활성량은 0.5B 안팎의 차이다. 그러니 "총 N, 활성 M"이라는 표기는 전문가 풀과 항상 쓰는 몫을 나눠 센 값이고, 설정 파일이 있으면 직접 검산할 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
