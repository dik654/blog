import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FloaterScene } from "./viz/NerfScenes";
import { FAILURES_HEAD_SHORT, LEGACY_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  {
    label: "NeRF 논문 (arXiv 2003.08934)",
    href: "https://arxiv.org/abs/2003.08934",
    note: "HTML 판을 열어 망 구조, 위치 인코딩 L, 광선 4096개, 표본 64+128, 학습 시간, 렌더 시간, 5MB, Table 1과 제거 실험, 합성식, 한계 문장을 확인",
  },
  {
    label: "Google Research · Reconstructing indoor spaces with NeRF (2023-06-14)",
    href: "https://research.google/blog/reconstructing-indoor-spaces-with-nerf/",
    note: "mip-NeRF 360 기반, DSLR 약 한 시간 촬영, 사진 묶음을 SfM으로 처리해 카메라 값을 구하고 360도 영상으로 미리 렌더해 서빙한다는 서술을 열어 확인(공급자의 서술)",
  },
];

/** 본문 대응: failures → legacy → sources → prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="failures" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 실패는 느림과 장면 하나에 묶임과 떠다니는 조각으로 나타난다</h2>
        <ShortExplainer spec={FAILURES_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            논문이 스스로 적은 한계는 셋이다. 최적화와 렌더링의 효율이 더 필요하고, 장면이 가중치 안에 들어 있어 렌더링 품질과 실패의 이유를 분석하기 어렵고, 장면마다 망을 따로 학습해야 한다.
          </p>
          <p className="leading-7">
            이 방식을 쓰는 사람들이 흔히 만나는 증상도 있으나 이 글에서 원문으로 확인하지는 못했다. 일부 시점에서만 본 영역에 반투명 덩어리가 공중에 생기는 떠다니는 조각이 대표적이다. 학습 사진에서는 벽 위의 얼룩처럼 사진과 맞지만 돌려 보면 유령처럼 뜬다.
          </p>
          <p className="leading-7">
            떠다니는 조각은 가로로 돌려 봐야 보인다. 아래 3D 그림은 설명용 장면이고, 학습 카메라 셋의 시선과 옆에서 본 시선을 바꿔 가며 한 덩어리가 왜 사진과는 맞고 공간에서는 틀리는지 보여 준다.
          </p>
        </div>
        <FloaterScene />
        <div className={PROSE}>
          <p className="leading-7">
            같은 계열로 흔히 지적되는 증상이 둘 더 있다. 촬영 당시의 그림자와 하이라이트가 색에 박혀 조명을 바꿀 수 없다는 점, 입력의 포즈가 어긋나면 결과 전체가 흐려진다는 점이다. 포즈는 NeRF가 만드는 것이 아니라 받는 입력이라는 점이 둘째의 원인이다.
          </p>
          <p className="leading-7">
            제품으로 가는 길도 하나 확인했다. 한 지도 서비스의 실내 둘러보기는 NeRF 계열(mip-NeRF 360 기반)로 장소마다 망을 학습하되, 실시간 렌더 대신 미리 360도 영상으로 구워 영상 전달 구조로 내보낸다고 2023-06에 밝혔다(공급자의 서술). 지금도 같은 구성인지는 확인하지 못했다.
          </p>
        </div>
      </section>

      <section id="legacy" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 무엇이 남았나: 합성식과 렌더해서 비교한다는 학습 방식</h2>
        <ShortExplainer spec={LEGACY_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 방식이 이후 글에 남기는 것은 둘이다. 하나는 앞 절의 합성식이고, 다른 하나는 렌더한 그림과 사진을 비교해 장면 표현을 경사 하강으로 고친다는 학습 방식이다. 장면을 담는 그릇이 망이든 다른 것이든 이 둘은 그대로 쓰인다.
          </p>
          <p className="leading-7">
            다음 글에서는 장면을 망 대신 반투명한 조각들의 목록으로 저장해 같은 학습을 하되, 광선으로 더듬지 않고 조각을 화면에 던져 붙이는 방식을 다룬다. 카메라와 포즈의 기본은 <Link to="/cs/ai/camera-geometry-triangulation">카메라 글</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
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
            확인하지 못한 것이 있다. 밀도를 위치만의 함수로 두는 이유 문장은 원문에서 다시 찾지 않았고 이 글의 설명이다. 떠다니는 조각, 구워진 조명, 포즈 오차의 영향은 널리 알려진 증상이나 이 글을 쓰며 원문으로 확인하지 않았다.
          </p>
          <p className="leading-7">
            논문의 합성 장면 해상도와 학습·시험 사진 수, 렌더 30초의 해상도 기준, 포즈를 구한 도구도 이 글에서 확인하지 않아 쓰지 않았다. 표본 4개의 값은 설명용 가정이고 논문의 값이 아니다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            셋째 표본(빨간 벽)의 밀도를 0에서 시작해 점점 올리면 넷째 표본의 가중치는 어떻게 될까? (답: 도달 비율 T가 줄어 가중치도 줄고, 뒤의 초록이 점점 가려진다, 3절)
          </p>
          <p className="leading-7">
            망에 보는 방향을 넣지 않으면 무엇이 안 담길까? (답: 광택과 반사처럼 방향에 따라 달라지는 색이다. 논문 제거 실험에서 PSNR이 31.01에서 27.66으로 떨어졌다, 2절과 6절)
          </p>
          <p className="leading-7">
            광선당 표본을 고르게 256곳 쓰는 대신 64 + 192곳을 쓰면 무엇이 좋아질까? (답: 가중치가 높은 표면 근처에 질의가 몰려 세부가 선명해진다, 7절)
          </p>
          <p className="leading-7">
            새 방을 찍었을 때 이미 학습한 망을 그대로 쓸 수 있을까? (답: 쓸 수 없다. 망이 한 장면의 사진으로만 학습되어 그 장면만 알기 때문이다, 5절)
          </p>
        </div>
      </section>
    </>
  );
}
