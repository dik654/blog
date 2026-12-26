import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS_HEAD_SHORT, PRACTICE_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "VGGT 논문(arXiv 2503.11651)", href: "https://arxiv.org/abs/2503.11651", note: "2026-12-24에 HTML 본문을 열어 번갈아 어텐션, 자세 정확도 표, 시간·메모리 표, 한계, 학습 규모, 깊이+카메라 대 점 헤드 확인" },
  { label: "VGGT 저장소 README", href: "https://github.com/facebookresearch/vggt", note: "2026-12-24 확인. 2025-07-29 상업 이용 가능 체크포인트(VGGT-1B-Commercial, 군사 제외), 원래 체크포인트는 비상업" },
  { label: "DUSt3R 논문 초록(arXiv 2312.14132)", href: "https://arxiv.org/abs/2312.14132", note: "2026-12-24 초록 확인. 점 지도 회귀, 둘 넘는 사진에는 전역 정렬" },
  { label: "π³, MapAnything, Depth Anything 3 초록", href: "https://arxiv.org/abs/2511.10647", note: "2026-12-24 세 초록 확인(arXiv 2507.13347, 2509.13414, 2511.10647). 수치는 저자 주장" },
  { label: "Depth Anything V2 논문 초록과 저장소 README", href: "https://github.com/DepthAnything/Depth-Anything-V2", note: "2026-12-24 확인. 세 실천, 모델 크기, 소형만 Apache-2.0" },
  { label: "pixelSplat 초록(arXiv 2312.12337)", href: "https://arxiv.org/abs/2312.12337", note: "2026-12-24 초록 확인. 확률 분포에서 평균 뽑기, 렌더 2.5자릿수" },
  { label: "SHARP 초록(arXiv 2512.10685)", href: "https://arxiv.org/abs/2512.10685", note: "2026-12-24 초록 확인. 한 장, 1초 미만, 미터 축척, LPIPS 25~34%·DISTS 21~43% 감소(저자 보고)" },
];

/** 본문 대응: limits(한계) → practice(실무 조합과 라이선스) → sources → prediction-questions. 숫자는 ../feedforward-3d-reconstruction.tsx 머리 주석. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 어디서 깨지나: 본 것만 있고, 추정은 측정이 아니다</h2>
        <ShortExplainer spec={LIMITS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            VGGT 논문이 적은 한계는 어안과 파노라마 이미지를 지원하지 않고, 입력이 극단적으로 회전돼 있으면 성능이 떨어지며, 크게 변형되는 비강체 움직임에서 실패한다는 것이다. 저자들은 목적에 맞는 데이터로 미세 조정하면 구조 변경 없이 다룰 수 있다고 덧붙인다.
          </p>
          <p className="leading-7">
            계열 전체에 걸친 한계도 있다. 모델이 내는 것은 학습한 데이터에서 배운 통계에 따른 추정이라 틀려도 그럴듯하다. 픽셀 이하의 정밀도가 필요한 측량에는 고전 삼각측량과 조정이 여전히 필요하고, 그래서 앞 절의 표처럼 두 방법이 합쳐진다.
          </p>
          <p className="leading-7">
            가우시안을 바로 내는 계열은 본 것만 놓는다. 사진에 가려진 뒤편은 구멍으로 남고, 여러 장이 겹쳐 본 곳은 중복이 쌓이며, 해상도와 장수에 메모리가 묶인다. 화질이 장면별 최적화에 미치지 못하는 일이 흔해서 아래의 조합이 나온다.
          </p>
        </div>
      </section>

      <section id="practice" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 실무에서는 순전파로 초깃값, 최적화로 마무리하는 조합이 된다</h2>
        <ShortExplainer spec={PRACTICE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            순전파의 속도와 최적화의 정밀도는 서로 다른 약점을 덮는다. 표가 보인 VGGT + 번들 조정이 그 한 예이고, 같은 모양으로 순전파가 낸 가우시안을 초깃값으로 짧게 최적화하는 조합을 생각할 수 있다. 후자는 이 글이 직접 확인한 사례가 아니라 같은 원리를 가우시안에 적용한 설명이다.
          </p>
          <p className="leading-7">
            쓰기 전에 라이선스를 확인해야 한다. VGGT 저장소는 2025-07-29에 상업 이용을 허용하는 새 체크포인트(VGGT-1B-Commercial, 군사 용도 제외)를 냈고 원래 체크포인트는 비상업으로 남았다(2026-12-24 확인). Depth Anything V2는 가장 작은 모델만 Apache-2.0이다.
          </p>
          <p className="leading-7">
            이 글은 어떤 모델의 코드나 가중치도 싣지 않았고 3D 그림의 점도 손으로 정한 값이다. 제품에 쓰려면 모델마다 코드와 체크포인트의 라이선스를 따로 열어 봐야 하며, 이 글의 확인 날짜는 2026-12-24이다.
          </p>
          <p className="leading-7">
            장면 하나를 오래 두고 보는 뷰어가 목적이면 앞 글의 <Link to="/cs/ai/gaussian-splatting">가우시안 스플래팅</Link>이 다음 읽을거리다. 학습된 모델의 순전파 결과를 거기에 넣는 흐름을 상상해 보면 이 두 글이 어떻게 이어지는지 보인다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="10" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 확인한 것과 확인하지 못한 것</h2>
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
            점 지도 한 칸의 값, 두 카메라의 상대 위치, 픽셀 수와 사진 8장 512×512, 패치 크기 14는 설명을 위해 정한 가정이다. 논문 표의 수치는 저자들이 보고한 값이고 이 글이 측정한 것이 아니다.
          </p>
          <p className="leading-7">
            확인하지 못한 것이 있다. DUSt3R에서 둘째 사진의 점 지도가 첫째 사진 기준이라는 점, 신뢰도 손실의 식, 쌍 하나의 처리 시간, MASt3R의 매칭 출력과 코드 라이선스는 초록 밖의 내용이라 직접 확인하지 못했다. pixelSplat이 확률을 불투명도와 연결하는 세부와 사진 한 장 모델의 사용 한계도 본문을 열지 못한 부분이다.
          </p>
          <p className="leading-7">
            긴 영상을 다루는 후속 연구와 4D(움직이는 장면) 방법은 요약만 보았을 뿐 비교한 독립 평가를 찾지 못해 다루지 않았다. 이 분야는 날짜가 빨리 낡으므로 2026-12 기준의 서술로 읽어 주기 바란다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="찍지 않은 곳을 지어내는 생성형 3D, 움직이면서 만드는 SLAM, 평가 지표는 다른 글의 범위다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              확산 모델로 보이지 않는 곳까지 만드는 방법, 카메라가 움직이며 실시간으로 지도를 만드는 SLAM, 새 시점 합성의 평가 지표와 그 맹점은 이 글에서 다루지 않았다. 복원한 것과 생성한 것을 가르는 일이 실무 문제가 되었다는 점만 짚어 둔다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            사진이 20장이면 DUSt3R 식의 쌍은 몇 개일까? (답: 20 × 19 / 2 = 190쌍, 3절)
          </p>
          <p className="leading-7">
            A 기준 점이 (0.5, −0.2, 5.0)이고 B 카메라에서 같은 점이 픽셀 (840, 320)에 찍히며 f=1000이면 B 기준 가로 좌표와 B의 위치는 어떨까? (답: X_B = (840 − 640) × 5 / 1000 = 1.0이고 A 기준은 0.5이므로 B가 A의 왼쪽으로 0.5, 2절)
          </p>
          <p className="leading-7">
            50장을 넣으면 사진당 토큰이 888일 때 전체 어텐션의 문맥은 몇 토큰일까? (답: 50 × 888 = 44,400, 6절)
          </p>
          <p className="leading-7">
            번들 조정을 얹으면 RealEstate10K 정확도가 몇 점 오르고 시간은 몇 배 늘까? (답: 85.3에서 93.5로 8.2점, 0.2초에서 1.8초로 9배, 5절)
          </p>
          <p className="leading-7">
            사진 4장 256×256이면 픽셀당 가우시안 하나일 때 총 개수는 얼마일까? (답: 4 × 65,536 = 262,144, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
