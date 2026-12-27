import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCALE_SHORT } from "./viz/scale.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

/** 본문 대응: overview. 숫자는 ../lora-variants-and-settings.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 랭크를 8에서 64로 올렸더니 오히려 굼떠졌다면</h2>
        <ShortExplainer spec={SCALE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            랭크 8, 알파 16으로 돌린 어댑터가 쓸 만해서 용량을 늘려 보려고 랭크만 64로 바꿨다고 하자. 학습률도 스텝 수도 그대로인데 손실이 예전만큼 빨리 내려가지 않는다. 설정 파일에 틀린 줄은 없다. 어댑터 출력에 곱해지는 배율이 알파 ÷ 랭크라서, 랭크를 바꾸는 순간 배율까지 같이 바뀌어 버린 것이다.
          </p>
          <p className="leading-7">
            LoRA의 원리와 알파의 뜻은 <Link to="/cs/ai/lora-finetuning#lora">LoRA 미세조정</Link>에, 설정을 잡아 한 번 돌려 보는 절차는 <Link to="/cs/ai/finetuning-run-guide">파인튜닝 실행 안내</Link>에 있다. 여기서는 그 설정을 바꿀 때 만지는 손잡이를 세 갈래로 나눠 본다. 배율을 어떻게 맞출지, 가중치의 크기와 방향을 따로 배우게 할지, 어댑터를 어디서 출발시킬지다.
          </p>
          <p className="leading-7">
            손잡이마다 무엇을 신호로 받아 무엇을 조절하고 어디서 깨지는지를 본 다음, 마지막에 어느 것부터 만질지 순서를 정한다. 논문마다 가장 좋은 결과를 낸 설정이 다른 데다 모델과 과제도 제각각이라, 숫자에는 모두 "누가 어떤 조건에서 보고했는지"를 붙여 읽는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            배율은 라이브러리 소스의 한 줄에서 정해진다. PEFT(0.22.0 배포, 2026-12-25에 main 소스로 확인)는 어댑터를 만들 때 아래처럼 배율을 계산해 두는데, LoraConfig의 기본값은 랭크 8, 알파 8, 드롭아웃 0이다.
          </p>
        </div>
        <pre className={PRE}>{`# peft/tuners/lora/layer.py (main, 2026-12-25 확인)
if use_rslora:
    self.scaling[adapter_name] = lora_alpha / math.sqrt(r)
else:
    self.scaling[adapter_name] = lora_alpha / r`}</pre>
        <CalculationWalkthrough
          title="손으로 따라가는 배율"
          question="알파를 그대로 두고 랭크만 8에서 64로 올리면 배율은 어떻게 되나"
          scope="알파 16은 설명용 (가정)이다. 배율이 클수록 어댑터 출력이 기반 출력에 크게 더해진다."
          steps={[
            { label: "랭크 8", expression: "16 ÷ 8", result: "배율 2", reason: "처음 잡은 설정이다." },
            { label: "랭크 64", expression: "16 ÷ 64", result: "배율 0.25", reason: "알파를 두고 랭크만 올린 설정." },
            { label: "배율의 비", expression: "2 ÷ 0.25", result: "8배 작아짐", reason: "랭크가 8배가 된 만큼 배율이 줄었다." },
            { label: "알파를 같이 올리면", expression: "128 ÷ 64", result: "배율 2", reason: "알파를 랭크의 2배로 두면 랭크를 바꿔도 배율이 늘 2다." },
          ]}
          conclusion="랭크를 바꾸는 실험은 배율이 같은 쌍(랭크 8·알파 16 대 랭크 64·알파 128)으로 해야 랭크의 효과만 남는다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            배율이 8분의 1이 되었다고 첫 갱신까지 8분의 1이 되지는 않는다. Adam 계열 옵티마이저는 기울기의 크기를 지우고 B의 각 칸을 학습률만큼씩 움직이는데, 랭크가 커지면 더해지는 항이 늘어 일부가 상쇄되기 때문이다. 2절의 장난감 실험에서 첫 스텝의 변화량은 랭크가 4배가 될 때마다 약 절반으로 줄었다.
          </p>
          <p className="leading-7">
            그러니 "랭크를 올렸더니 나빠졌다"는 말을 들으면 랭크 탓으로 돌리기 전에 배율이 같았는지부터 확인한다. 물론 자료와 채팅 틀의 문제를 먼저 지운 뒤에 배율을 보는 것이 순서인데, 이 순서는 6절에서 다시 정리한다.
          </p>
        </div>
        <ContentBoundary article="lora-variants-and-settings" />
      </section>
    </>
  );
}
