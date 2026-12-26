import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { LEARNED_SPARSE_CLAIMS_SHORT, LEARNED_SPARSE_LIMITS_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "DeepSeek-V3.2 기술 보고서 (arXiv 2512.02556)",
    href: "https://arxiv.org/html/2512.02556v1",
    note: "2.1·2.3절을 읽음. 인덱서 식(ReLU, 헤드별 가중치), FP8 구현 가능, k = 2,048, 잠재 압축 어텐션을 MQA 형태로 사용, L²에서 L·k, 두 학습 구간의 학습률·스텝·토큰 수",
  },
  {
    label: "DeepSeek-V3.2 config.json (Hugging Face)",
    href: "https://huggingface.co/deepseek-ai/DeepSeek-V3.2/raw/main/config.json",
    note: "61층, 잠재 512, 위치 64, 인덱서 헤드 64, 인덱서 차원 128, k 2,048",
  },
  {
    label: "DeepSeek-V4 기술 보고서 (arXiv 2606.19348)",
    href: "https://arxiv.org/html/2606.19348v1",
    note: "CSA·HCA 설명과 4.2.1절 설정(압축 4와 128, k 512·1,024, 창 128, 인덱서 헤드 64, 층 구성), 1M 맥락에서 V3.2 대비 FLOPs·KV 비율(그림 1의 추정치), 인덱서 FP4와 하드웨어 한계. 전체 중 앞 20만 자를 읽고 결론·한계 절은 읽지 못함",
  },
  {
    label: "IndexCache (arXiv 2603.12201)",
    href: "https://arxiv.org/html/2603.12201",
    note: "Full·Shared 층, 인접 층 70~100% 겹침, 탐욕 탐색, 균등·탐색·원래 방식 점수표, 1.82배·1.48배의 조건, GLM-5 예비 결과",
  },
  {
    label: "GLM-5.1 config.json·README (Hugging Face)",
    href: "https://huggingface.co/zai-org/GLM-5.1/raw/main/config.json",
    note: "78층, 인덱서 헤드 32, 차원 128, k 2,048은 확인. 어느 층이 인덱서를 공유하는지는 설정에 필드가 없어 확인하지 못함",
  },
];

/** 본문 대응: 9(claims) → 10(limits) → 11(sources) → 12(prediction-questions). 숫자는 ../learned-sparse-attention.tsx 머리 주석의 공유 숫자. */
export default function Limits() {
  return (
    <>
      <section id="claims" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 공급자가 내놓은 숫자는 어떤 조건에서 나왔나</h2>
        <ShortExplainer spec={LEARNED_SPARSE_CLAIMS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            속도와 비용의 배수는 전부 만든 쪽이 자기 모델에서 잰 값이다. 숫자만 옮기면 서로 다른 맥락 길이와 비교 대상이 섞이므로, 조건을 붙여 표로 둔다.
          </p>
        </div>
        <div className="my-6">
          <table className="w-full border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">누가 주장</th>
                <th className="py-2 pr-3">주장</th>
                <th className="py-2">조건</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">V4 보고서(Pro)</td>
                <td className="py-2 pr-3">토큰 하나의 FLOPs가 V3.2의 27%, KV가 10%</td>
                <td className="py-2">1M 맥락, FP8 환산 FLOPs, 그림 1의 추정치</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">V4 보고서(Flash)</td>
                <td className="py-2 pr-3">FLOPs 10%, KV 7%</td>
                <td className="py-2">같은 조건(1M 맥락, 추정치)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">V3.2 보고서</td>
                <td className="py-2 pr-3">긴 맥락에서 종단 속도 향상이 큼</td>
                <td className="py-2">H800, GPU 시간당 2달러 가정의 비용 곡선이고 본문에 배수는 없음</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">IndexCache 저자</td>
                <td className="py-2 pr-3">prefill 최대 1.82배, decode 1.48배</td>
                <td className="py-2">30B 모델, 200K 맥락, H100 한 구성, SGLang</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 "27%와 10%"는 계산량과 캐시 크기가 각각 줄었다는 말이고, 압축(7절)과 고르기, 8비트·FP4 저장 등이 한꺼번에 바뀐 결과라서 고르기만의 몫은 떼어낼 수 없다. 이 글의 4.46배는 고르기 하나가 읽는 바이트라는 다른 질문에 대한 설명용 계산이므로 서로 비교하면 안 된다.
          </p>
        </div>
      </section>

      <section id="limits" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 어디서 깨지나</h2>
        <ShortExplainer spec={LEARNED_SPARSE_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째는 짧은 맥락이다. 6절 계산처럼 인덱서의 읽기가 아끼는 양을 넘는 길이가 있고, 맥락이 k보다 짧으면 고를 것이 없어 전부 읽으면서 인덱서 비용만 더해진다. V3.2 보고서도 짧은 시퀀스의 prefill에는 마스크를 씌운 밀집 어텐션으로 흉내 내는 모드를 따로 둔다고 적었다.
          </p>
          <p className="leading-7">
            둘째는 선택 오류다. 점수기가 필요한 칸을 상위에 올리지 못하면 그 칸은 이 층에서 조용히 사라진다. 최근 칸이나 문서 첫머리처럼 늘 필요한 위치를 별도 갈래로 두는 구성(V4의 창 128)이 있지만, 그것이 선택 오류를 얼마나 막는지와 실제 오류율을 밝힌 자료는 이 글이 연 범위에서 찾지 못했다.
          </p>
          <p className="leading-7">
            셋째는 저장이 줄지 않는다는 점이다. 고르기만 쓰면 모든 칸을 보관해야 하니 긴 맥락에서 동시에 받을 수 있는 요청 수는 그대로다. 저장을 줄이는 것은 압축과 양자화의 몫이고, 둘이 함께 들어가기 때문에 모델 카드의 "KV 10%"를 고르기의 효과로 읽으면 안 된다.
          </p>
          <p className="leading-7">
            넷째는 학습이 필요하다는 점이고, 마지막은 검증 부족이다. 제3자가 같은 이득을 재현했다는 자료는 확인하지 못했고, 위 표의 값은 모두 만든 쪽의 평가다. 규칙형 희소(<Link to="/cs/ai/sparse-windowed-attention-patterns">앞 글</Link>)는 설계가 단순하고 점수기를 틀릴 일이 없다는 점에서 여전히 합리적인 선택으로 남는다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 직접 열어 확인한 것이다. 8칸 점수표, 바이트 계산에 쓴 칸당 576바이트와 128바이트, 4층에 1번이라는 공유 비율은 설명을 위해 구성한 가정이다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="한 모델의 78층 중 21층 공유, KV까지 재사용하는 층 배정, 잠재 압축의 품질 손실 논문, 어느 체크포인트에서 시작했는지는 열어서 확인하지 못했다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              78층 가운데 21층만 인덱서를 직접 돌린다는 서술은 공개 설정 파일에 층별 필드가 없어 확인하지 못했다. 디코더 층 일부가 KV까지 재사용한다는 한 모델의 구성도 원문을 열지 못해 쓰지 않았다.
            </p>
            <p className="leading-7">
              잠재 압축 어텐션이 캐시를 줄이는 대신 품질 손실이 있다는 후속 연구와, 어떤 주력 모델이 전역 층을 그 방식에서 희소 어텐션으로 바꿨다는 이야기는 초록과 설정 요약 수준이라 본문에 싣지 않았다. V3.2의 희소 학습이 어느 체크포인트에서 이어졌는지와 V4 보고서의 결론·한계 절은 읽지 못했고, 그룹 어텐션 안에서 그룹마다 따로 고르는 변형도 초록만 보아 다루지 않았다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            k를 2,048에서 1,024로 줄이면 6절의 합계는 얼마가 될까? (답: 본 어텐션 1,024 × 576 = 0.5625 MiB이니 128 + 0.5625 = 128.6 MiB, 4.48배로 거의 그대로다. 인덱서가 지배하기 때문이다.)
          </p>
          <p className="leading-7">
            맥락이 8,192칸이면 전부 읽기와 고르기는 각각 몇 바이트이고 어느 쪽이 쌀까? (답: 8,192 × 576 = 4,718,592 B 대 8,192 × 128 + 1,179,648 = 2,228,224 B, 고르기가 2.1배 싸다.)
          </p>
          <p className="leading-7">
            압축 4와 인덱서 공유 1/4을 함께 쓰면 층 평균 읽는 양은 얼마일까? (답: 인덱서 항은 128 MiB를 압축으로 4분의 1, 공유로 다시 4분의 1 해서 8 MiB이고, 합은 8 + 1.125 = 9.125 MiB여서 576 MiB가 약 63분의 1로 줄어든다. 항목 크기를 같다고 둔 모델이다.)
          </p>
          <p className="leading-7">
            고르기가 저장 공간을 줄이지 못하는 이유는 무엇일까? (답: 다음 토큰이 어느 칸을 고를지 모르므로 어떤 칸도 지울 수 없다. 6절 그림의 마지막 장면.)
          </p>
        </div>
      </section>
    </>
  );
}
