import ShortExplainer from "@/components/viz/ShortExplainer";
import { CF_MISTAKE_SHORT, CF_LOSS_SHORT, CF_TURN_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-6 overflow-x-auto rounded-md border bg-muted/40 p-4 text-sm leading-6";

/**
 * 본문 대응: 5(mistakes) → 6(loss) → 7(multi-turn). 옵션 이름과 기본값은 TRL v1.20.0 문서(2026-12-25 확인).
 * 숫자(가정): 학습 예 하나 = 시스템 40 + 사용자 120 + 응답 60 = 220토큰. 학습 파일 길이 p95 720, 최대 1,450, TRL 기본 max_length 1,024.
 */
export default function Practice() {
  return (
    <>
      <section id="mistakes" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 실수 여섯 가지: 증상에서 원인으로</h2>
        <ShortExplainer spec={CF_MISTAKE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            템플릿 문제는 대개 학습이 끝난 뒤에야 증상으로 드러나므로, 증상에서 거꾸로 원인을 짚는 표가 쓸모 있다. 가장 흔한 첫 줄부터 보면, 답이 끝나지 않는 이유는 학습 문자열에 끝 표지가 없거나, 있어도 뒤가 잘렸거나, 그 위치의 손실이 꺼진 경우로 갈린다.
          </p>
          <p className="leading-7">
            잘림은 기본값이 만든다. TRL의 max_length 기본값은 1,024이고 넘는 예는 앞쪽만 남기고 뒤를 자른다(truncation_mode의 기본이자 유일하게 지원되는 값이 keep_start). 우리 가상 파일은 길이 최대가 1,450토큰이라 1,024를 넘는 예의 뒤 426토큰은 끝 표지와 함께 사라진다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">증상</th>
                <th className="py-2 pr-3">원인</th>
                <th className="py-2">확인하는 법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">답이 안 끝나고 사용자 차례까지 지어낸다</td>
                <td className="py-2 pr-3">끝 표지가 없거나, max_length에서 잘렸거나, 그 위치의 라벨이 −100이다</td>
                <td className="py-2">예 하나를 토큰으로 바꿔 끝 표지의 위치와 라벨을 찍는다. 길이 최대가 max_length보다 큰지 센다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">학습 손실은 낮은데 서빙에서만 엉뚱하다</td>
                <td className="py-2 pr-3">서빙 엔진의 템플릿이 학습 때와 다르다</td>
                <td className="py-2">같은 대화를 두 곳에서 각각 문자열로 뽑아 글자 단위로 비교한다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">시작 토큰이 두 번 들어간다</td>
                <td className="py-2 pr-3">템플릿이 이미 넣었는데 토큰화에서 특수 토큰을 또 더했다</td>
                <td className="py-2">문자열로 만든 뒤 토큰화할 때 add_special_tokens=False를 줬는지, 토큰 번호 앞 세 개를 본다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">학습 문자열 끝에 비어 있는 assistant 머리말이 붙는다</td>
                <td className="py-2 pr-3">추론용 옵션인 생성 시작 머리말을 학습에도 켰다</td>
                <td className="py-2">학습 문자열의 마지막 20자를 본다. 학습용은 add_generation_prompt=False</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">시스템 프롬프트를 바꾸면 답이 무너진다</td>
                <td className="py-2 pr-3">학습 예 전부가 같은 시스템 프롬프트였다</td>
                <td className="py-2">학습 파일의 시스템 프롬프트 종류 수를 센다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">생각 과정 표지가 답에 섞여 나온다</td>
                <td className="py-2 pr-3">추론형 모델의 템플릿이 별도 필드의 생각 구간을 다루는데 학습 자료와 서빙 설정이 어긋났다</td>
                <td className="py-2">모델의 템플릿에서 생각 구간 변수를 찾아 학습 파일과 서빙 설정을 맞춘다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 두 번째 줄이 가장 비싼 실수다. 학습 코드가 TRL이 대화형 자료에 자동으로 적용한 템플릿을 쓰고 서빙은 다른 엔진이 자기 기본 템플릿을 쓰면 모델은 학습 때 보지 않은 문자열을 받게 되는데, 이런 불일치는 손실로 드러나지 않고 서빙 품질로만 드러난다. TRL 문서도 학습이 끝난 모델의 응답이 제대로 끝나도록 템플릿의 차례 끝 토큰을 생성 설정의 종료 토큰에 넣는다고 적어 두었으니, 서빙 설정도 같은 토큰을 보는지 열어 봐야 한다.
          </p>
          <p className="leading-7">
            패딩도 의심해 볼 만하다. TRL 문서에 따르면 패딩 토큰이 없는 모델은 eos 토큰을 패딩으로 쓰고 패딩 위치는 손실에서 −100으로 가려지는데, 끝 표지와 패딩이 같은 토큰일 때 이 판이 끝 표지 위치의 라벨까지 가리는지는 소스를 열어 확인하지 못했다. 결국 라벨은 직접 찍어 볼 일이다.
          </p>
        </div>
      </section>

      <section id="loss" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 손실은 어느 자리에 걸어야 할까</h2>
        <ShortExplainer spec={CF_LOSS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            학습 예 하나가 시스템 40, 사용자 120, 응답 60토큰, 합쳐서 220토큰이라고 하자(가정). 220개 위치 전부에 다음 토큰 손실을 걸면 모델은 질문을 베껴 쓰는 법까지 배우고, 160개 위치(73퍼센트)가 그 연습에 쓰인다. 응답에만 걸면 평균을 내는 위치가 60개로 줄어 질문을 쓰는 법은 배우지 않는다.
          </p>
          <p className="leading-7">
            TRL에서는 자료의 모양이 이 선택을 정한다. 아래 표는 SFTTrainer 문서에서 옮긴 기본값이며, 손실을 어디에 걸지가 기본으로 꺼져 있는 모양도 있으니 설정을 명시하고 앞 절의 방법으로 라벨을 찍어 확인해야 한다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[38rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">자료 모양</th>
                <th className="py-2 pr-3">손실이 걸리는 곳(기본)</th>
                <th className="py-2">바꾸는 설정</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">text 줄글</td>
                <td className="py-2 pr-3">문장 전체</td>
                <td className="py-2">없음. 줄글에는 나눌 경계가 없다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">messages 대화</td>
                <td className="py-2 pr-3">전체(assistant_only_loss의 기본이 False)</td>
                <td className="py-2">assistant_only_loss=True</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">prompt와 completion</td>
                <td className="py-2 pr-3">완성 쪽만(completion_only_loss가 None이면 이렇게 동작)</td>
                <td className="py-2">completion_only_loss=False이면 전체</td>
              </tr>
            </tbody>
          </table>
        </div>
        <pre className={PRE}>{`from trl import SFTConfig

args = SFTConfig(
    assistant_only_loss=True,   # messages 대화에서 assistant 응답에만 손실
    max_length=2048,            # 기본 1024. 학습 파일 길이 최대(가정 1,450)보다 크게
)`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            assistant_only_loss에는 조건이 하나 붙는데, 문서에 따르면 채팅 템플릿에 generation과 endgeneration 키워드가 있어야 어디가 assistant 응답인지 표시된다. Qwen3처럼 알려진 모델 계열은 TRL이 템플릿을 자동으로 고쳐 주지만 그 밖의 모델은 직접 확인해야 한다. 키워드를 어디에 넣는지는 문서가 SmolLM3의 템플릿 파일을 예로 가리키지만 그 파일은 열어 보지 못했다.
          </p>
          <p className="leading-7">
            응답에만 거는 쪽이 늘 낫다고 단정할 수는 없다. 지시에도 손실을 거는 방법을 다룬 연구의 초록(2026-12-25 확인)은 지시가 길고 출력이 짧은 자료나 학습 예가 적은 경우에 그쪽이 과적합을 줄여 도움이 됐다고 보고한다. 우리 자료는 근거 문단이 길고 답이 짧아 그 조건과 정확히 겹치니, 응답만과 전체 두 설정으로 학습해 같은 검증 묶음에서 점수를 견주어 볼 만하다. 다만 이 비교는 아직 해 보지 않았다.
          </p>
          <p className="leading-7">
            정리하면 기본은 응답만이며, 응답이 아주 짧거나 자료가 적어 과적합이 보일 때만 전체 손실과 견줘 본다. 응답 손실의 정의와 위치별 가중치는 <Link to="/cs/ai/supervised-fine-tuning#response-loss">지도 미세조정</Link>에 있다.
          </p>
        </div>
      </section>

      <section id="multi-turn" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 여러 차례 대화와 시스템 프롬프트</h2>
        <ShortExplainer spec={CF_TURN_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            대화가 여러 차례 오가는 줄에서는 어느 assistant 차례에 손실을 걸지 정해야 한다. 문서 설명대로라면 assistant_only_loss는 목록 안의 assistant 응답 전부에 손실을 걸기 때문에, 앞쪽 차례의 답이 품질이 낮은 자료에서는 그 답까지 정답으로 배우게 된다.
          </p>
          <p className="leading-7">
            마지막 답에만 걸고 싶다면 prompt에 앞 차례를 전부 넣고 completion에는 마지막 답만 두는 대화형 prompt-completion 모양으로 줄을 바꾸면 된다. 이 형식은 완성 쪽에만 손실이 걸리는 것이 기본이라 설정을 따로 만질 필요가 없다.
          </p>
        </div>
        <pre className={PRE}>{`{"prompt":[{"role":"system","content":"근거 문단 밖의 내용은 답하지 않는다."},
           {"role":"user","content":"근거: [1] 환불은 구매 후 7일 이내 신청. 질문: 환불 기한은?"},
           {"role":"assistant","content":"구매 후 7일 이내입니다 [1]."},
           {"role":"user","content":"신청은 어디서 하나요?"}],
 "completion":[{"role":"assistant","content":"근거에 신청 방법이 없어 답할 수 없습니다."}]}`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            시스템 프롬프트는 다른 이유로 신경 써야 한다. 학습 예 전부에 같은 시스템 프롬프트가 붙어 있으면 모델이 그 한 문장에 맞춰지고, 운영에서 문구를 조금만 바꿔도 행동이 흔들릴 수 있다. 이것은 이 글이 측정한 것이 아니라 흔히 겪는다고 알려진 관행이므로 자기 자료에서 확인할 일이다.
          </p>
          <p className="leading-7">
            대처는 단순해서, 운영에서 쓸 문구는 글자까지 같게 쓰되 일부 예에는 몇 가지 변형과 시스템 프롬프트가 없는 경우를 섞으면 된다. 먼저 학습 파일에 시스템 프롬프트가 몇 종류인지 세어 보고, 하나뿐이라면 변형을 만들어 섞을지 정할 때다.
          </p>
        </div>
      </section>
    </>
  );
}
