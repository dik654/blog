import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TRIAGE_LIMITS_SHORT } from "./viz/limits.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: limits. 두 논문은 모두 학습 작업 기준이다. 추론 서비스에 맞는 복구는 요청 쪽 장애 흡수와 함께 읽어야 한다. */
export default function Limits() {
  return (
    <section id="limits" data-teach-level="E" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">5. 추론에도 그대로 쓸 수 있을까, 그리고 이 글이 확인하지 못한 것</h2>
      <ShortExplainer spec={TRIAGE_LIMITS_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          두 근거 모두 큰 작업 하나가 노드 수백, 수천 대에 걸쳐 같이 도는 학습이다. 한 곳이 죽으면 전체가 멈추므로 빠른 격리와 체크포인트 복구가 핵심인데, 이 구조는 추론 서비스에 그대로 맞지 않는다.
        </p>
        <p className="leading-7">
          복제본이 독립적인 서비스는 한 GPU가 죽어도 나머지가 요청을 계속 받으므로, 복구란 죽은 복제본을 빼고 요청을 다른 복제본으로 돌리는 일이다. 이 부분은 <Link to="/cs/ai/inference-failure-absorption">추론 장애 흡수</Link>에서 다룬다. 여러 노드에 걸친 분리형 서빙이나 전문가 병렬에는 학습 쪽 논리가 다시 필요하다.
        </p>
        <p className="leading-7">
          한계가 둘 더 있다. 과잉 축출은 예비가 넉넉할 때만 이득이고, 스택 묶음은 다수가 정상일 때만 통한다. 또 ETTR이 재는 것은 진도가 나간 시간이지 맞는 진도가 나간 시간이 아니어서, 조용히 값이 틀리는 고장은 ETTR을 올려 놓은 채 결과를 망칠 수 있다.
        </p>
      </div>
      <ProgressiveDetail title="확인하지 못한 것" preview="논문 본문에서 직접 확인하지 못한 세부와 쓰지 않은 값을 적었다.">
        <div className={PROSE}>
          <p className="leading-7">
            직접 열어 확인한 것은 세 가지다. Meta 분석의 초록과 본문 일부(ETTR 정의, MTTF 반비례, 7.9·1.8·0.23시간, 문제 노드 40대와 14%→4%, goodput 16%)가 첫째이고, ByteDance 논문의 본문 일부(과잉 축출, 스택 묶음, 해결 비율 넷, 예비 노드, 10.87배·11.04배, 0.9% 미만)가 둘째이며, NVIDIA 노드 분류 문서의 Xid 표가 셋째다.
          </p>
          <p className="leading-7">
            확인하지 못한 것은 ETTR의 정확한 식 전체(글의 식은 단순화), 문제 노드를 찾는 구체적 신호와 문턱값, 노드 1,000대당 하루 2.5건~17.5건이라는 고장률 변동폭, 9,600 GPU 작업 19개를 분모로 한 해결 비율의 범위, 두 번 묶는 재현 시험의 정확한 묶음 규칙이다. 이 값들은 글에서 단정하지 않았다.
          </p>
          <p className="leading-7">
            NVIDIA 문서의 흐름도 그림은 이미지라 읽지 못하고 표만 읽었다. 6.5건/1,000대·일은 논문이 적은 외삽 결과에서 거꾸로 맞춘 값이다. 추론 서비스의 GPU 고장률이나 복구 시간을 잰 공개 자료는 이번에 찾지 못했다.
          </p>
        </div>
      </ProgressiveDetail>
    </section>
  );
}
