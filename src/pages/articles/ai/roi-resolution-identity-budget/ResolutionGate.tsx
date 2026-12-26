import ShortExplainer from "@/components/viz/ShortExplainer";
import { ROI_GATE } from "./viz/sections.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { label: "Rombach 등, High-Resolution Image Synthesis with Latent Diffusion Models", href: "https://arxiv.org/abs/2112.10752", note: "초록 확인. 잠재 공간에서 학습해 복잡도와 세부 보존의 균형을 잡는다." },
  { label: "Peebles·Xie, Scalable Diffusion Models with Transformers", href: "https://arxiv.org/abs/2212.09748", note: "초록 확인. 입력 토큰이 늘어 연산량이 커지면 FID가 일관되게 낮아진다." },
  { label: "Meng 등, SDEdit", href: "https://arxiv.org/abs/2108.01073", note: "초록 확인. 노이즈를 더한 뒤 되돌려 충실도와 사실감의 균형을 잡는다." },
  { label: "Podell 등, SDXL", href: "https://arxiv.org/abs/2307.01952", note: "초록 확인. 여러 종횡비 학습과 후처리 refinement 모델. 입력 크기를 어떻게 처리하는지의 세부는 본문을 읽지 못했다." },
  { label: "Blau·Michaeli, The Perception-Distortion Tradeoff", href: "https://arxiv.org/abs/1711.06077", note: "초록 확인. 왜곡과 지각 품질이 서로 상충함을 증명한다." },
];

export default function ResolutionGate() {
  return (
    <section id="resolution-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">편집을 걸기 전에 대상이 몇 픽셀인지부터 본다</h2>
        <ShortExplainer spec={ROI_GATE} />
      <div className={PROSE}>
        <p className="text-lg leading-8">
          이 글의 결론은 한 문장이다. 편집의 성패를 가르는 단위는 프레임 해상도가 아니라 대상 해상도다. 그래서 설정을 조정하기 전에 대상이 몇 픽셀인지부터 본다.
        </p>
        <p className="leading-7">
          확인은 네 단계로 한다. 대상이 잠재 공간에서 토큰을 충분히 받는지, 모델에 맞는 노이즈 비율 구간 안인지, 크롭이 모델의 픽셀 예산 안인지, 마스크가 그 동작에 맞는 크기인지를 차례로 본다. 네 가지 모두 모델을 바꾸지 않고 답할 수 있는 질문이다.
        </p>
        <p className="leading-7">
          항목마다의 기준값은 이 글에 없다. 앞 절의 실험 설계대로 내 모델에서 재어 얻어야 하며, 모델이나 편집 동작, 판정 임계값이 바뀌면 다시 재야 한다.
        </p>
        <p className="leading-7">
          다음 글은 정체성 쪽이다. 참조 이미지로 인물을 고정하면서 포즈는 따로 통제하는 방법을 다룬다. 동작별 모델 선택은{" "}
          <Link to="/cs/ai/masked-edit-verb-routing">편집 동작과 모델 라우팅</Link>에서 다룬다.
        </p>
      </div>

      <h3 className="mt-10 mb-3 text-xl font-semibold">확인한 것과 확인하지 못한 것</h3>
      <div className={PROSE}>
        <p className="leading-7">
          아래 논문은 2026-12-24에 초록 페이지를 직접 열어 확인했다. 본문에 쓴 숫자(축소 배율 8, 패치 2, 토큰 36개와 400개, 예산 100만 픽셀, 노이즈 비율 0.25와 0.40)는 모두 설명하려고 놓은 가정이지 측정값이 아니다.
        </p>
      </div>
      <ul className="my-4 space-y-2 pl-5 text-base leading-7">
        {SOURCES.map((s) => (
          <li key={s.href} className="list-disc">
            <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
            <span className="text-muted-foreground"> — {s.note}</span>
          </li>
        ))}
      </ul>
      <div className={PROSE}>
        <p className="leading-7">
          확인하지 못한 것도 있다. 논문은 초록만 읽은 터라 본문의 실험 수치는 인용하지 않았다. 지시 편집 모델에서 부분 노이즈가 변환을 막는지, 어느 얼굴 크기부터 정체성이 무너지는지, 마스크 폭과 확대 방법별 순위는 공개 자료로 확인하지 못했으므로 주장에서 빼고 측정 방법으로 바꿔 적었다. 엣지 에너지 비율은 이 글에서 정의한 것이며 출처가 있는 지표가 아니다.
        </p>
      </div>
    </section>
  );
}
