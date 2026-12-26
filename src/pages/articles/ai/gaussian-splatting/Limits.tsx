import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GAUSSIAN_LICENSE_SHORT } from "./viz/license.shorts";
import { GAUSSIAN_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "3D Gaussian Splatting 논문(원 저자 그룹, 2023)",
    href: "https://arxiv.org/abs/2308.04079",
    note: "2026-12-24에 초록과 HTML 본문을 열어 표 1(Mip-NeRF 360), 밀도 조절 설정, 한계 절, 타일 정렬 서술을 확인",
  },
  {
    label: "원 구현 저장소 LICENSE.md",
    href: "https://github.com/graphdeco-inria/gaussian-splatting/blob/main/LICENSE.md",
    note: "2026-12-24에 열어 확인. 비상업 연구·평가용이며 상업 이용은 사전 동의가 필요하다는 조항",
  },
  {
    label: "gsplat 저장소 LICENSE",
    href: "https://github.com/nerfstudio-project/gsplat/blob/main/LICENSE",
    note: "2026-12-24에 열어 확인. Apache License 2.0",
  },
];

/** 본문 대응: limits(실패 모습) → license → sources → prediction-questions. 숫자는 ../gaussian-splatting.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 어디서 깨질까: 덜 본 곳, 튀는 조각, 흐릿한 기하</h2>
        <ShortExplainer spec={GAUSSIAN_LIMITS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가장 잘 보이는 실패는 덜 찍힌 곳이다. 사진이 닿지 않은 구석에는 길쭉하거나 얼룩덜룩한 큰 조각이 생기고, 큰 조각은 시점이 바뀔 때 앞뒤 순서가 뒤집히며 톡 튀는 모습으로 나타난다. 카메라 앞에 떠다니는 조각도 NeRF와 같은 병이다.
          </p>
          <p className="leading-7">
            표면이 한 겹이 아니라 반투명한 조각 여럿의 겹침이라 기하도 흐릿하다. 깊이를 읽으면 울퉁불퉁하고 메시로 뽑으면 거칠며, 조명이 조각 색에 구워져서 불을 바꿔도 장면이 따라 바뀌지 않는다. 사진 같은 화질이 정확한 형태를 보장하지 않는다는 구체적 증거이고, 이 문제와 해법은 이 글 밖의 후속 주제다.
          </p>
          <p className="leading-7">
            입력도 까다롭다. 사진마다의 카메라 위치와 초기 점을 SfM이 줘야 하므로 SfM이 실패하면 학습도 실패한다. 메모리도 크다. 학습 중 최대 20GB 넘게 쓸 수 있다고 논문이 적었고, 렌더에는 모델 수백 MB가 GPU에 올라가야 한다.
          </p>
        </div>
      </section>

      <section id="license" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 원 구현은 비상업이라 코드를 싣지 않았다</h2>
        <ShortExplainer spec={GAUSSIAN_LICENSE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            원 구현 저장소의 라이선스(2026-12-24 확인)는 연구와 평가에는 자유롭지만 상업 이용에는 저작권자의 사전 동의를 요구한다. 그래서 그 코드는 복사하지 않았고 학습된 장면 파일도 싣지 않았다. 3D 그림은 손으로 값을 정한 조각 수십 개다.
          </p>
          <p className="leading-7">
            같은 계산의 재구현 가운데에는 Apache 2.0으로 공개된 gsplat처럼 허용 라이선스인 것이 있다(2026-12-24에 LICENSE 파일을 열어 확인). 코드를 읽을 때는 이런 재구현을 보고, 제품에 쓸 때는 모델과 코드의 라이선스를 각각 확인해야 한다. gsplat의 코드도 옮겨 싣지 않았다.
          </p>
          <p className="leading-7">
            이 방식 자체의 특허나 상업 이용 가능성은 이 글이 확인하지 못한 부분이다. 라이선스가 코드에 걸리는 것과 방법에 걸리는 것은 다른 문제다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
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
        <div className={PROSE}>
          <p className="leading-7">
            조각 300만 개, 평균 4칸, 벽의 크기, 초점 거리 1000px와 원반의 퍼짐은 설명을 위해 정한 가정이고 측정한 값이 아니다. 논문 표의 수치는 저자들이 보고한 값이다.
          </p>
          <p className="leading-7">
            확인하지 못한 것이 있다. 공식 저장소가 권하는 24GB VRAM은 이번에 다시 열지 못했고, 표의 SSIM과 LPIPS 값도 읽지 않았다. 정렬의 근사와 popping의 관계는 논문이 직접 연결하지 않은 이 글의 해석이다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="표면 정확도, 줌 아웃 문제, 파일 압축, 도시 규모, 움직이는 장면은 이 글의 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              납작한 원반으로 표면을 정확히 잡는 방식, 학습 때와 다른 거리로 볼 때의 부풀음과 깎임, 700MB를 줄이는 압축, 구역을 나눠 학습하는 도시 규모, 시간에 따라 움직이는 장면은 다루지 않았다. 사진 몇 장에서 최적화 없이 조각을 바로 내는 방식은 <Link to="/cs/ai/feedforward-3d-reconstruction">피드포워드 복원 글</Link>이 이어서 다룬다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            원반을 5m에서 20m로 멀리 보내면 화면 타원은 몇 px가 될까? (답: 1000 × 0.30 / 20 = 15px와 5px, 4절)
          </p>
          <p className="leading-7">
            α가 0.5, 0.6, 0.9인 세 조각의 순서를 파랑, 빨강, 초록으로 바꾸면 픽셀 색은 어떻게 될까? (답: (0.05, 0.03, 0.90), 5절)
          </p>
          <p className="leading-7">
            조각이 400만 개로 늘면 대략 몇 MB일까? (답: 236 × 4,000,000 = 944,000,000바이트, 약 940MB, 2절)
          </p>
          <p className="leading-7">
            1920×1080에서 조각이 평균 6칸에 닿으면 정렬할 키는 몇 개일까? 조각 수는 300만 개로 둔다. (답: 3,000,000 × 6 = 18,000,000, 6절)
          </p>
          <p className="leading-7">
            학습 중 3000스텝마다 불투명도를 0 근처로 내리면 어떤 조각이 사라질까? (답: 그 뒤에도 다시 불투명해지지 않은, 사진 재현에 쓰이지 않는 조각, 7절)
          </p>
        </div>
      </section>
    </>
  );
}
