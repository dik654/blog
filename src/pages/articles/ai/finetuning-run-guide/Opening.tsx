import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FINETUNE_MEMORY_SHORT } from "./viz/memory.shorts";
import { FT_RUN_ESTIMATE_SHORT, FT_RUN_ORDER_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → estimate(2절) → order(3절). 숫자는 ../finetuning-run-guide.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 랭크를 4로 줄였는데도 메모리가 넘칠 때</h2>
        <ShortExplainer spec={FINETUNE_MEMORY_SHORT} />
        <div className={PROSE}>
<p className="text-lg leading-8">
24GiB 카드 한 장에 80억 매개변수 모델을 4비트로 올려 LoRA를 돌린다고 해 보자(설명용 가정이다). 첫 시도에서 메모리 부족 오류가 나면 손은 먼저 LoRA 랭크로 가지만, 16에서 4로 낮춰도 오류는 그대로다. 어댑터는 원래 작아서 줄여 봐야 0.5GiB도 덜지 못하고, 넘치는 몫은 다른 데 있기 때문이다.
</p>
<p className="leading-7">
그 다른 데가 어디인지는 계산으로 찾을 수 있다. 먼저 메모리를 항목별로 따지고, 그 숫자를 설정 파일 한 장에 옮긴 뒤, 돌아가는 곡선에서 무엇이 틀어졌는지 읽는 데까지 간다. 자료 파일의 모양과 손실이 걸리는 자리는 앞선 글에서, LoRA의 원리는 <Link to="/cs/ai/lora-finetuning">LoRA·QLoRA 글</Link>에서, 메모리 장부의 원리는 <Link to="/cs/ai/training-memory-budget">학습 메모리 글</Link>에서 다루니 여기서는 되풀이하지 않는다.
</p>
<p className="leading-7">
미리 밝혀 두면 작성 환경에는 GPU 학습 장비가 없다. 값은 모두 2026-12-25에 열어 본 문서와 설명용 가정으로 만든 것이라 실행해서 얻은 숫자는 하나도 없고, 출력 예시에는 전부 예상 형태라고 표시했다.
</p>
          </div>
        <div className={PROSE}>
<p className="leading-7">
LoRA의 메모리를 정하는 쪽은 학습하는 매개변수가 아니라 한 스텝에 올리는 토큰 수, 곧 배치와 길이다. 그 숫자가 어디서 나오는지는 항목별로 직접 계산해 보면 드러난다.
</p>
          </div>
        <ContentBoundary article="finetuning-run-guide" />
      </section>

      <section id="estimate" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 네 항목으로 나눠 계산하는 메모리</h2>
        <ShortExplainer spec={FT_RUN_ESTIMATE_SHORT} />
        <div className={PROSE}>
<p className="leading-7">
전체 미세조정이라면 매개변수마다 값, 기울기, 옵티마이저 상태를 들고 있어야 해서 80억 개 × 16바이트, 곧 128GB(119GiB)가 가중치 쪽에서만 나간다. 그 원리는 학습 메모리 글에 있으니 여기서는 LoRA 한 건에 대입해 본다.
</p>
<p className="leading-7">
  LoRA는 기반 가중치를 얼려 두어 기울기와 옵티마이저 상태가 어댑터에만 붙는다. 그래서 견적은 가중치, 어댑터, 활성값(스텝 중간에 층마다 남는 계산 결과), 로짓(마지막에 어휘 전체에 대해 내는 점수) 네 항목이면 된다.
</p>
          </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">항목</th>
                <th className="py-2 pr-3">계산식(가정 값)</th>
                <th className="py-2 pr-3">16비트 LoRA</th>
                <th className="py-2">4비트 LoRA</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">기반 가중치</td>
                <td className="py-2 pr-3">80억 × 2바이트 / 80억 × 약 4.1비트</td>
                <td className="py-2 pr-3">14.9GiB</td>
                <td className="py-2">3.8GiB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">어댑터와 옵티마이저</td>
                <td className="py-2 pr-3">4,194만 × 16바이트(값 4 + 기울기 4 + 상태 8)</td>
                <td className="py-2 pr-3">0.63GiB</td>
                <td className="py-2">0.63GiB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">활성값, 길이 2,048·4건</td>
                <td className="py-2 pr-3">체크포인트 32 × 64MiB + 한 층 재계산 1,312MiB</td>
                <td className="py-2 pr-3">3.3GiB</td>
                <td className="py-2">3.3GiB</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">로짓, 길이 2,048·4건</td>
                <td className="py-2 pr-3">4 × 2,048 × 128,000 × 4바이트</td>
                <td className="py-2 pr-3">3.9GiB</td>
                <td className="py-2">3.9GiB</td>
              </tr>
              <tr className="border-b font-bold">
                <td className="py-2 pr-3">합계</td>
                <td className="py-2 pr-3" />
                <td className="py-2 pr-3">22.7GiB</td>
                <td className="py-2">11.6GiB</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
<p className="leading-7">
어댑터 4,194만 개는 랭크 16으로 모든 선형층에 붙였을 때의 값이다. 층 하나에서 (4,096 + 4,096) + 2 × (4,096 + 1,024) + (4,096 + 4,096) + 3 × (4,096 + 14,336)에 랭크 16을 곱하면 131만 개이고, 32층이면 4,194만 개가 된다(은닉 4,096에 키·값은 1,024로 줄인 구조라는 가정).
</p>
<p className="leading-7">
활성값 텐서 하나는 4건 × 2,048토큰 × 은닉 4,096 × 2바이트로 64MiB다. 층마다 은닉 크기 텐서 10개와 MLP 중간 폭(14,336) 텐서 3개가 남는다고 가정하면 한 층이 1,312MiB인데, 체크포인팅을 켜면 층 입력 32개(2GiB)와 지금 재계산 중인 한 층만 남아 3.3GiB로 줄어든다.
</p>
<p className="leading-7">
로짓의 크기는 어휘가 정한다. 어휘가 12만 8천 칸이고 32비트로 올린다고 가정하면 4건 × 2,048토큰 × 128,000칸 × 4바이트로 4,000MiB(3.9GiB)다. 길이가 8,192로 늘면 이 값이 4배인 15.6GiB가 되니, 1절의 33.1GiB는 활성값과 로짓 두 항목에서 나온 셈이다.
</p>
<p className="leading-7">
다만 이 표는 견적일 뿐이다. 텐서가 몇 개 남는지, 로짓을 몇 비트로 올리는지는 구현마다 달라서 실제 최대 사용량은 한 스텝을 돌려 재야 한다. 4비트로 바꿔도 양자화에서 빠지는 임베딩과 출력층이 따로 남으므로 가중치 항목도 표보다 조금 크다.
</p>
          </div>
      </section>

      <section id="order" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 넘칠 때 먼저 줄일 것</h2>
        <ShortExplainer spec={FT_RUN_ORDER_SHORT} />
        <div className={PROSE}>
<p className="leading-7">
네 항목 중 활성값과 로짓이 길이와 배치에 비례하니 줄이는 순서도 거기서 정해진다. 효과가 큰 쪽부터 적으면 다음 표와 같다.
</p>
          </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">순서</th>
                <th className="py-2 pr-3">조치</th>
                <th className="py-2 pr-3">효과(1절 사례, 가정)</th>
                <th className="py-2">대가</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">1</td>
                <td className="py-2 pr-3">최대 길이를 자료의 95% 분위수에 맞춘다</td>
                <td className="py-2 pr-3">8,192 → 2,048이면 활성값·로짓이 4분의 1</td>
                <td className="py-2">긴 5%가 잘린다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">2</td>
                <td className="py-2 pr-3">장치당 배치를 줄이고 기울기 누적을 늘린다</td>
                <td className="py-2 pr-3">4 → 2이면 둘 다 절반</td>
                <td className="py-2">스텝이 느려진다, 실효 배치는 같다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">3</td>
                <td className="py-2 pr-3">기울기 체크포인팅(이미 켜져 있는지 확인)</td>
                <td className="py-2 pr-3">활성값 41GiB 안팎 → 3.3GiB</td>
                <td className="py-2">순전파를 한 번 더 계산해 느려진다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">4</td>
                <td className="py-2 pr-3">4비트 적재</td>
                <td className="py-2 pr-3">가중치 14.9 → 3.8GiB</td>
                <td className="py-2">양자화 오차, 병합 순서 주의</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">5</td>
                <td className="py-2 pr-3">랭크·대상 모듈 줄이기</td>
                <td className="py-2 pr-3">랭크 16 → 4이면 0.47GiB</td>
                <td className="py-2">표현력이 줄 수 있다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">6</td>
                <td className="py-2 pr-3">더 작은 모델</td>
                <td className="py-2 pr-3">가중치와 활성값이 함께 준다</td>
                <td className="py-2">능력의 천장이 낮아진다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
<p className="leading-7">
표의 활성값 41GiB 안팎은 체크포인팅을 껐을 때의 값으로, 앞 절의 텐서 개수 가정을 그대로 써서 층 1,312MiB × 32 = 41,984MiB다.
</p>
<p className="leading-7">
  TRL의 SFTConfig 문서(1.20.0)를 보면 gradient_checkpointing은 기본으로 켜져 있고(트레이너 기본 설정과 다른 값이다) max_length 기본값은 1,024다. TRL 기본값으로 시작하면 3번은 이미 되어 있는 셈이고, 오히려 자료가 1,024토큰보다 길 때 말없이 잘리는 쪽을 더 조심해야 한다.
</p>
<p className="leading-7">
배치를 2로 줄이고 기울기 누적을 8로 늘리면 실효 배치가 16 그대로라 학습 결과에는 거의 영향이 없고 메모리만 줄어든다. 메모리 문제를 학습 설정의 변화와 섞지 않으려고 이 순서를 권한다. 이렇게 정한 숫자는 설정 파일 한 장에 옮겨 적는다.
</p>
          </div>
      </section>
    </>
  );
}
