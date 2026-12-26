import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROSE, RefTable } from "./ui";
import { GQ_READ_SHORT } from "./viz/sections.shorts";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "TRL 문서 v1.20.0, SFT Trainer",
    href: "https://huggingface.co/docs/trl/sft_trainer",
    note: "대화형 messages 형식, assistant_only_loss(기본 꺼짐, 템플릿에 생성 구간 표지 필요), max_length 기본 1024와 keep_start 잘림, 어댑터 학습률 1e-4 안팎, SFTConfig 기본값(gradient_checkpointing 켜짐), quantization_config·peft_config 인자",
  },
  {
    label: "PEFT 문서 v0.22.0, LoRA",
    href: "https://huggingface.co/docs/peft/v0.22.0/en/package_reference/lora",
    note: "LoraConfig 기본값 r=8·lora_alpha=8·lora_dropout=0.0, target_modules의 all-linear(출력층 제외), 배율 lora_alpha/r과 use_rslora",
  },
  {
    label: "Transformers 문서, Bitsandbytes",
    href: "https://huggingface.co/docs/transformers/main/en/quantization/bitsandbytes",
    note: "BitsAndBytesConfig의 load_in_4bit·bnb_4bit_quant_type=nf4·bnb_4bit_use_double_quant·bnb_4bit_compute_dtype, 중첩 양자화로 매개변수당 약 0.4비트 절약",
  },
];

/** 본문 대응: 5(read) → 7(sources) → review. 숫자는 ../grounded-qa-lora-walkthrough.tsx 머리 주석의 공유 숫자(모두 가정). */
export default function Review() {
  return (
    <>
      <section id="read" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 틀린 것 읽기, 그리고 자료로 돌아가기</h2>
        <ShortExplainer spec={GQ_READ_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            앞 절의 가상 결과에서 뺀 법 D의 답 가능 문항 중 틀린 것은 13건이다. 다음 행동을 정하는 것은 점수가 아니라 이 13건을 하나씩 읽고 원인별 칸에 넣어 세는 일이고, 아래는 연습용으로 가정한 분류다.
          </p>
        </div>
        <RefTable
          head={["틀린 모양(13건, 가정)", "건수", "의심하는 원인", "확인하는 법"]}
          rows={[
            ["정답이 아닌 이웃 조를 인용", "8", "정답 위치나 조 번호를 외움", "gold_pos별 정답률, 이웃 조를 인용한 비율"],
            ["인용을 빠뜨림", "3", "구어체 질문에서 형식이 약함", "문어·구어별 인용률"],
            ["조 번호 형식이 깨짐", "2", "인용 형식 변형이 자료에 적음", "학습 자료의 인용 형식 분포"],
          ]}
          min="40rem"
        />
        <div className={PROSE}>
          <p className="leading-7">
            가장 큰 덩어리는 이웃 조를 인용한 8건이다. 학습한 법은 잘 맞히는데 뺀 법에서는 이웃 조를 대니, 근거를 읽는 것이 아니라 법별 조문을 외웠다는 신호다. 조각 하나를 평균 6.5번 보는 설정이라면 충분히 나올 만한 결과다.</p>
          <p className="leading-7">
            고치는 길은 에폭을 줄여 검증 손실이 가장 낮은 체크포인트를 고르거나, 조각 하나에 붙는 질문 수를 줄이는 대신 학습 법률을 늘리거나, 근거 셋의 순서를 섞어 위치를 외우지 못하게 하는 것이다. 다만 한 번에 하나만 바꿔 같은 시험으로 다시 재야 어느 쪽이 먹혔는지 알 수 있다.
          </p>
          <p className="leading-7">
            구어체에서 인용이 빠진다면 질문 말투가 쏠린 탓이다. 큰 모델이 쓴 합성 질문은 대체로 단정한 문어체이니, 구어체 비율을 올려 다시 만들거나 사람이 쓴 구어체 질문을 조금 섞는다.
          </p>
          <p className="leading-7">
            합격하면 내보낸다. 어댑터를 기반 모델에 얹은 채 서빙해도 되고 16비트 원본에 병합한 뒤 필요하면 다시 양자화해도 되는데, 4비트로 학습한 어댑터를 4비트 기반에 바로 합칠 수 없다는 점과 병합 뒤에 같은 시험을 서빙 경로로 다시 돌려야 한다는 점은 <Link to="/cs/ai/lora-training-and-release#practice">LoRA 학습·배포</Link>에 정리되어 있다.
          </p>
          <p className="leading-7">
            다시 한다면 실제 사용자 질문 기록이 있을 때 합성 질문 대신 그것을 씨앗으로 쓰고, 답 불가 비율 16%가 운영 비율과 맞는지부터 확인할 것이다. 가상 과제에서는 둘 다 확인할 수 없는 값이라 비워 둔다. 이 글이 만든 것은 파일 한 줄의 모양과 학습 설정, 판정 기준과 읽는 법이고, 학습 결과는 직접 돌려 얻은 표로 독자가 채워야 한다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것, 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            설정 이름과 기본값은 아래 문서를 2026-12-25에 직접 열어 확인했다. 반면 건수나 토큰 길이, 구조 값, 시간, 메모리, 점수 표는 설명하려고 구성한 가정이어서 측정한 값이 아니다.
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
        <div className={PROSE}>
          <p className="leading-7">
            열어 보지 못한 것도 있다. 법령 본문의 이용 조건은 국가법령정보센터에서 조문을 열려 했지만 본문을 받지 못해 쓰지 않았고, 이 글의 조문은 모두 가상이다. TRL이 대화형 자료의 추가 열을 어떻게 다루는지, 어느 모델 계열의 채팅 템플릿에 생성 구간 표지가 있는지, 4비트 기반 위 LoRA의 실제 학습 속도도 읽지 못했다. 모델 이름은 일부러 쓰지 않았고, 이 글은 법률 조언이 아니다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 곳"
          preview="검색기 자체의 평가, 선호 학습으로 거절을 더 다듬는 일, 서빙 엔진별 병합 명령은 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              검색이 정답 조각을 상위 셋에 넣는 비율은 주어진 값으로 두었고, 검색 평가나 선호 쌍으로 거절을 다듬는 일, 서빙 엔진별 병합 명령은 각각 다른 글의 몫이다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과는 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            학습 자료 1,300건, 실효 배치 16, 3에폭이면 몇 스텝일까? (답: 81.25를 올려 에폭당 82스텝, 82 × 3 = 246, 6절)
          </p>
          <p className="leading-7">
            max_length를 95% 분위수 1,100으로 두면 어떤 줄에서 무엇이 사라질까? (답: 1,100보다 긴 약 5%의 줄에서 답과 끝 표지가 잘려 끝맺음을 못 배운다, 5절)
          </p>
          <p className="leading-7">
            168문항에서 152건이 맞으면 인용 일치는 몇 %이고 왜 경계일 수 있을까? (답: 90.5%이고 95% 반폭이 약 4.5점이라 하한이 90%를 밑돈다, 7절)
          </p>
          <p className="leading-7">
            뺀 법 87%, 학습한 법 98.5%이면 전체가 91.7%여도 불합격인 이유는? (답: 격차 11.5점이 기준 5점을 넘어 암기의 신호이기 때문이다, 7절)
          </p>
          <p className="leading-7">
            답 불가 비율을 16%에서 40%로 올려 학습하면 무엇이 나빠질까? (답: 답할 수 있는 문항을 거절하는 비율 ⓒ이 올라간다, 3절)
          </p>
        </div>
      </section>
    </>
  );
}
