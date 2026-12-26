import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FRAG_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: limits. 이 글은 공식 문서 두 쪽의 설정과 순서를 손계산으로 풀었고 실제 클러스터를 돌려 보지 않았다. */
export default function Limits() {
  return (
    <section id="limits" data-teach-level="E" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">5. 이 방법이 해결하지 못하는 것</h2>
      <ShortExplainer spec={FRAG_LIMITS_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          꽉 채우기는 앞으로 올 파드를 모으는 방법이라 이미 흩어진 배치는 고치지 못한다. 이미 조각난 노드를 비우려면 파드를 옮기거나 다시 만들어야 하는데 이 글은 그 방법을 다루지 않았고, 파드는 한 번 놓이면 스케줄러가 다시 보지 않는다.
        </p>
        <p className="leading-7">
          요청 크기가 몇 가지로 정해져 있으면 조각을 막기 쉽고, 가장 어려운 환경은 1, 2, 4, 8장짜리가 섞이고 8장짜리가 드물게 오는 경우다. 8장 요청이 자주 오면 아예 노드 집단을 나누는 편이 단순하고, 드물면 이 글의 설정이 낫다.
        </p>
        <p className="leading-7">
          GPU 요청이 여러 파드가 함께 시작해야 하는 작업이라면 이 글의 점수 설정만으로는 부족하다. 일부만 먼저 자리를 잡고 나머지를 기다리다 교착이 생기기 때문이다. 이 문제에는 함께 스케줄하는 방식이 따로 필요하며 Kubernetes와 Slurm 글에서 다룬다.
        </p>
      </div>
      <ProgressiveDetail title="확인하지 못한 것" preview="실제로 돌려 보지 않은 것과 문서에 없는 부분을 적었다.">
        <div className={PROSE}>
          <p className="leading-7">
            직접 열어 확인한 것은 쿠버네티스 Resource Bin Packing 문서의 두 전략·설정 필드·점수 예, ReplicaSet 문서의 삭제 순서 네 규칙과 삭제 비용 주석이다. 스케줄러 설정 문서에서는 LeastAllocated가 기본이라는 문장을 확인했다.
          </p>
          <p className="leading-7">
            확인하지 못한 것은 GPU 확장 자원에 적용한 실제 점수 결과(문서 예시는 다른 확장 자원 이름)와 점수의 반올림 규칙이다. 실제 클러스터에서 이 설정으로 조각이 얼마나 줄어드는지, 이미 조각난 배치를 다시 모으는 방법도 확인하지 못했다. 손계산은 모두 이 글의 가정 위에 있다.
          </p>
        </div>
      </ProgressiveDetail>
    </section>
  );
}
