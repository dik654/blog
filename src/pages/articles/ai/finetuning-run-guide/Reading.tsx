import { Link } from "react-router-dom";
import LossCurveViz from "./viz/LossCurveViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FT_RUN_LOG_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: log(8절) → failures(9절). 증상표의 원인 후보는 이 글의 정리이고, 옵션 이름과 기본값만 문서에서 확인한 것이다. */
export default function Reading() {
  return (
    <>
      <section id="log" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 로그에서 볼 일곱 항목</h2>
        <ShortExplainer spec={FT_RUN_LOG_SHORT} />
        <div className={PROSE}>
<p className="leading-7">
학습이 돌기 시작하면 숫자를 읽기 전에 확인할 것이 셋 있다. 어댑터가 실제로 붙었는지, 첫 손실이 말이 되는지, 정해 둔 질문에 모델이 어떻게 답하는지다. 로그에서는 이 셋을 포함해 다음 일곱 항목을 본다.
</p>
          </div>
        <ol className="my-4 list-decimal space-y-2 pl-6 text-base leading-7">
          <li>학습 가능한 매개변수의 수와 비율. 이 설정이면 4,194만 개 안팎이어야 하고, 0이면 어댑터가 붙지 않은 것이다. PEFT 모델의 print_trainable_parameters()로 찍는다(이 함수는 문서를 열어 확인하지 못했다).</li>
          <li>
            첫 손실. 어휘 12만 8천 칸에서 아무렇게나 고르면 손실이 ln(128,000) ≈ 11.8이므로, 첫 손실이 11 근처면 모델이 자료를 전혀 이해하지 못한다는 뜻이다. 템플릿이나 토큰 번호가 어긋났는지 본다. 정상일 때 첫 손실이 대개 1~3대라는 것은 경험칙이고 문서에서 확인한 값은 아니다.
          </li>
          <li>학습률 일정. 예열 구간에서 올라갔다가 코사인으로 내려가는 모양인지 본다.</li>
          <li>스텝당 시간과 최대 메모리. 2절의 견적과 비교해 크게 어긋나면 견적의 가정(텐서 개수, 로짓 정밀도)이 틀린 것이다.</li>
          <li>grad_norm. 문서에 따르면 기울기 노름은 상한 적용 전의 값으로 기록되므로 상한 1.0을 계속 넘는지 볼 수 있다.</li>
          <li>검증 손실. 15스텝마다 학습 손실과 같은 그림에 겹쳐 본다.</li>
          <li>정해 둔 질문 다섯 개의 생성 결과. 숫자가 이상을 보이기 전에 말이 먼저 이상해진다. 끝내지 않고 이어 쓰거나 사용자 차례까지 지어내면 종료 표지가 손실에서 빠진 것이다.</li>
        </ol>
        <div className={PROSE}>
<p className="leading-7">
체크포인트는 검증 주기와 같은 15스텝마다 저장해 두었다가 검증 손실 바닥 근처의 것을 고른다. 위 설정은 저장 개수를 제한하지 않는데, 어댑터 하나가 4,194만 × 4바이트 = 168MB 안팎(32비트 저장 가정)이면 15개에 약 2.5GB가 드는 셈이다. 중단 뒤 재개에 필요한 상태는 LoRA 학습·배포 글에서 다룬다.
</p>
          </div>
      </section>

      <section id="failures" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 곡선 모양으로 틀린 곳 짚기</h2>
        <LossCurveViz />
        <div className={PROSE}>
<p className="leading-7">
손실 곡선은 거의 네 모양으로 나뉜다. 정상 곡선을 기준으로 두고 나머지 셋이 어떤 원인을 가리키는지 장면별로 넘겨 보자. 곡선은 모양만 보이려고 수식으로 만든 가상 곡선이다.
</p>
          </div>
        <div className={PROSE}>
<p className="leading-7">
곡선 모양을 알았다면 원인 후보를 좁히는 순서가 있다. 비용이 싼 확인부터 하고, 자료와 템플릿보다 설정을 먼저 의심하는 순서로 증상별 표를 만들었다.
</p>
          </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[42rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">증상</th>
                <th className="py-2 pr-3">원인 후보(흔한 순)</th>
                <th className="py-2">확인과 조치</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">손실이 안 내려감</td>
                <td className="py-2 pr-3">학습률이 낮음(전체 미세조정 값을 어댑터에 씀), 어댑터가 안 붙음, 손실이 걸린 토큰이 거의 없음</td>
                <td className="py-2">학습 가능한 매개변수 수 출력, 학습률을 10배로, 손실이 걸린 위치의 글자를 찍어 보기</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">손실이 갑자기 오르거나 NaN</td>
                <td className="py-2 pr-3">학습률 과다, 16비트 수치 넘침, 예열 없음, 이상한 묶음</td>
                <td className="py-2">학습률 절반, grad_norm 로그 확인, 예열 늘리기</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">학습 손실만 내려가고 검증 손실이 오름</td>
                <td className="py-2 pr-3">외우기: 건수가 적거나 중복이 많거나 에폭이 많음</td>
                <td className="py-2">검증 바닥 근처의 체크포인트 사용, 에폭 줄이기, 학습·검증 사이 중복 점검</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">첫 손실이 11 근처</td>
                <td className="py-2 pr-3">템플릿이 어긋나 토큰이 엉뚱함, 라벨이 어긋남</td>
                <td className="py-2">자료 한 건을 문자열과 토큰 번호로 풀어 읽기</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">손실이 처음부터 0에 가까움</td>
                <td className="py-2 pr-3">라벨이 입력과 같아 베끼기 과제가 됨, 답변이 틀 문자열뿐</td>
                <td className="py-2">손실이 살아 있는 위치의 글자 찍기</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">답이 끝나지 않고 사용자 차례까지 지어냄</td>
                <td className="py-2 pr-3">종료 표지가 학습 문자열에 없거나 손실에서 빠짐</td>
                <td className="py-2">자료 한 건의 끝부분 확인. 템플릿이 assistant_only_loss를 지원하는지 확인</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">학습한 일은 잘하는데 다른 일을 못 함</td>
                <td className="py-2 pr-3">망각</td>
                <td className="py-2">학습률·에폭 줄이기, 일반 자료 섞기, 망각 묶음으로 확인(평가 글)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">서빙에서만 품질이 떨어짐</td>
                <td className="py-2 pr-3">서빙 쪽 템플릿 불일치, 양자화 오차, 병합 순서</td>
                <td className="py-2">같은 입력의 문자열과 토큰 번호를 학습 쪽과 대조</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
<p className="leading-7">
assistant_only_loss는 채팅 템플릿에 생성 구간 표지(generation, endgeneration)가 있어야 동작한다. TRL 문서에 따르면 알려진 모델 계열(예로 든 것이 Qwen3)이면 템플릿을 자동으로 고쳐 주고 그 밖의 모델은 직접 확인해야 한다. 표지가 없는 템플릿에 이 옵션을 켜면 손실이 걸릴 토큰이 비어 &quot;안 내려감&quot;이나 &quot;처음부터 0&quot;으로 나타날 수 있다.
</p>
<p className="leading-7">
곡선이 정상인데도 결과가 기대에 못 미치면 학습이 아니라 평가를 의심할 차례다. 손실은 다음 토큰을 맞히는 정도일 뿐 합격 기준이 아니므로, 이 모델을 기준선과 나란히 놓고 합격시키는 일은 <Link to="/cs/ai/finetune-evaluation-and-acceptance">평가 글</Link>로 이어진다.
</p>
          </div>
      </section>
    </>
  );
}
