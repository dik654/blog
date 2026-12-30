import ExplainedFormula from "@/components/ui/explained-formula";
import ArchitectureViz from "./viz/ArchitectureViz";
import AttentionScoreAreaViz from "./viz/AttentionScoreAreaViz";

export default function Architecture() {
  return (
    <section id="architecture" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">세 가지 분기</h2>
      <div className="not-prose my-8"><ArchitectureViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          기본 ViT의 patch sequence를 만들어도 문제 셋이 남는다. supervised data가 많이 필요하고, 고해상도에서는 global attention의 비교 쌍이 빠르게 늘며, label 없는 image는 학습에 쓰기 어렵다. DeiT·Swin·MAE는 이 세 병목 가운데 저마다 하나씩을 바꾼다.
        </p>
      </div>
      <ExplainedFormula
        question="DeiT의 distillation token은 teacher signal을 어디에 넣을까?"
        idea={<>Student는 class token head로 정답 label을 배우면서 별도의 distillation token head로 teacher prediction도 배운다. data efficiency를 해석하려면 두 loss의 결합 비율과 teacher가 쓴 training data를 함께 봐야 한다.</>}
        formula={String.raw`\begin{aligned}
\mathcal L_{\mathrm{cls}}&=\operatorname{CE}(y,p_{\mathrm{cls}}),\\
\mathcal L_{\mathrm{dist}}&=\operatorname{CE}(y_T,p_{\mathrm{dist}}),\\
\mathcal L&=(1-\lambda)\mathcal L_{\mathrm{cls}}+\lambda\mathcal L_{\mathrm{dist}}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\mathcal L_{\mathrm{cls}}&=\underbrace{\operatorname{CE}(y,p_{\mathrm{cls}})}_{\text{정답 label 손실}},\\
\mathcal L_{\mathrm{dist}}&=\underbrace{\operatorname{CE}(y_T,p_{\mathrm{dist}})}_{\text{teacher 모방 손실}},\\
\mathcal L&=\underbrace{(1-\lambda)\mathcal L_{\mathrm{cls}}}_{\text{정답 몫}}+\underbrace{\lambda\mathcal L_{\mathrm{dist}}}_{\text{teacher 몫}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\mathcal L_{\mathrm{cls}}=\underbrace{\operatorname{CE}(y,p_{\mathrm{cls}})}_{\text{정답 label 손실}},\\[9pt]\mathcal L_{\mathrm{dist}}=\underbrace{\operatorname{CE}(y_T,p_{\mathrm{dist}})}_{\text{teacher 모방 손실}},\\[9pt]\mathcal L=\underbrace{(1-\lambda)\mathcal L_{\mathrm{cls}}}_{\text{정답 몫}}\\[8pt]{}+\underbrace{\lambda\mathcal L_{\mathrm{dist}}}_{\text{teacher 몫}}.\end{gathered}`}
        operations={[
          { expression: String.raw`\operatorname{CE}(y,p_{\mathrm{cls}})`, annotation: ["class token head의 예측 p_cls를", "정답 label y와 cross-entropy로 비교"] },
          { expression: String.raw`\operatorname{CE}(y_T,p_{\mathrm{dist}})`, annotation: ["별도 distillation token head의 예측을", "teacher 출력 y_T와 cross-entropy로 비교", "y_T는 hard class 또는 soft 분포"] },
          { expression: String.raw`(1-\lambda)\mathcal L_{\mathrm{cls}}+\lambda\mathcal L_{\mathrm{dist}}`, annotation: ["lambda가 두 supervision의 비중을 정함", "0이면 정답만, 1이면 teacher만 따른다", "teacher가 틀린 slice는 그대로 전수"] },
        ]}
        terms={[
          { symbol: "p_cls", name: "class-token prediction", description: "Ground-truth class label을 읽는 student의 일반 classification head output." },
          { symbol: "p_dist", name: "distillation-token prediction", description: "Teacher target을 읽도록 별도 token에서 만든 student output." },
          { symbol: "y_T", name: "teacher target", description: "Teacher model이 image에 대해 만든 hard class 또는 soft distribution." },
          { symbol: "λ", name: "distillation weight", description: "정답 supervision과 teacher supervision이 loss에 기여하는 몫을 조절한다." },
        ]}
        assumptions={["설명을 위한 공통 loss 형태다. DeiT의 hard/soft distillation과 inference head 결합의 세부 설정은 따로 구분한다.", "Teacher의 architecture·checkpoint·training data와 augmentation은 전체 recipe의 일부다.", "Teacher가 틀리는 slice에서는 student도 같은 오류를 물려받을 수 있다."]}
        interpretation="Distillation token은 attention 연산 자체를 바꾼 것이 아니다. 출처가 다른 supervision을 token과 head로 갈라 놓은 interface다."
      />
      <AttentionScoreAreaViz />
      <ExplainedFormula
        question="Swin의 window attention은 global attention의 pair 수를 얼마나 줄일까?"
        idea={<>N개 token을 모두 서로 비교하면 score가 N²개 필요하다. window마다 token이 M²개이고 window 수가 N/M²라면 score 수는 window당 M⁴, 전체로는 N·M²에 비례한다.</>}
        formula={String.raw`\begin{aligned}
C_{\mathrm{global}}&\propto N^2,\\
C_{\mathrm{window}}&\propto \frac{N}{M^2}(M^2)^2=N M^2.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
C_{\mathrm{global}}&\propto N^2,\\
C_{\mathrm{window}}&\propto \underbrace{\frac{N}{M^2}}_{\text{window 수}}\underbrace{(M^2)^2}_{\text{window당 score}}=\underbrace{N M^2}_{\text{N에 선형}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}C_{\mathrm{global}}\propto N^2,\\[9pt]C_{\mathrm{window}}\propto \underbrace{\frac{N}{M^2}}_{\text{window 수}}\underbrace{(M^2)^2}_{\text{window당 score}}\\[8pt]=\underbrace{N M^2}_{\text{N에 선형}}.\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{N}{M^2}`, annotation: ["token N개를 M²개씩 묶으면", "window는 N/M²개"] },
          { expression: String.raw`(M^2)^2`, annotation: ["한 window 안 M² token끼리 전부 비교", "window당 M⁴ score"] },
          { expression: String.raw`N M^2`, annotation: ["global N² 대신 N·M²", "M은 고정이라 N에 선형으로 늘어남"] },
        ]}
        terms={[
          { symbol: "N", name: "total tokens", description: "한 stage의 전체 spatial token 개수." },
          { symbol: "M", name: "window side length", description: "local attention window의 token-grid 한 변. window 하나에는 M² token이 있다." },
        ]}
        assumptions={["모든 window의 크기가 같다고 두고, padding·projection·MLP cost를 뺀 attention-score의 지배항이다.", "Shifted window는 다음 block에서 window partition을 옮겨 이전 경계 사이의 정보가 오갈 길을 만든다.", "한 block의 local attention만으로 모든 token이 직접 이어지지는 않는다."]}
        interpretation="Window attention의 장점은 score 수를 줄이는 데 있고, global information propagation은 shifted partition과 여러 block이 보완한다."
      />
      <ExplainedFormula
        question="MAE가 75% mask ratio에서도 encoder pretraining compute를 줄일 수 있는 이유는 무엇일까?"
        idea={<>Mask token은 encoder 앞에서 넣지 않고 visible token만 encoder로 보낸다. Visible fraction이 v=1−ρ라면 encoder sequence는 vN, global attention score 항은 (vN)²가 된다.</>}
        formula={String.raw`\begin{aligned}
N_{\mathrm{vis}}&=(1-\rho)N=vN,\\
\frac{C_{\mathrm{attn,vis}}}{C_{\mathrm{attn,all}}}&\approx\frac{(vN)^2}{N^2}=v^2.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
N_{\mathrm{vis}}&=\underbrace{(1-\rho)N}_{\text{안 가린 patch 수}}=vN,\\
\frac{C_{\mathrm{attn,vis}}}{C_{\mathrm{attn,all}}}&\approx\underbrace{\frac{(vN)^2}{N^2}}_{\text{score 수 비율}}=\underbrace{v^2}_{\text{mask 75\%면 1/16}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}N_{\mathrm{vis}}=\underbrace{(1-\rho)N}_{\text{안 가린 patch 수}}=vN,\\[9pt]\frac{C_{\mathrm{attn,vis}}}{C_{\mathrm{attn,all}}}\approx\underbrace{\frac{(vN)^2}{N^2}}_{\text{score 수 비율}}\\[8pt]=\underbrace{v^2}_{\text{mask 75\%면 1/16}}.\end{gathered}`}
        operations={[
          { expression: String.raw`(1-\rho)N`, annotation: ["mask ratio rho만큼 뺀 visible patch만", "encoder sequence에 넣는다", "rho=.75이면 N의 25%"] },
          { expression: String.raw`\frac{(vN)^2}{N^2}`, annotation: ["visible token끼리의 pairwise score를", "전체 N² score와 비교한 비율"] },
          { expression: String.raw`v^2`, annotation: ["v=.25이면 1/16", "attention-score 항만 본 근사", "decoder·MLP 비용은 별도"] },
        ]}
        terms={[
          { symbol: "ρ,v", name: "mask and visible fractions", description: "v=1−ρ로, 가린 patch 비율 ρ와 encoder가 실제로 읽는 patch 비율 v의 관계다." },
          { symbol: "N_vis", name: "visible-token count", description: "MAE encoder에 전달되는 원본 patch token 수." },
          { symbol: "C_attn", name: "attention-score cost proxy", description: "Encoder global attention의 pairwise score 항만 비교한 근사 비용." },
        ]}
        assumptions={["원 논문처럼 asymmetric encoder는 visible token만 처리하고 가벼운 decoder가 mask token을 나중에 받는다.", "전체 training cost에는 patch projection·MLP·decoder·memory overhead도 들어간다.", "높은 mask ratio가 모든 modality와 objective에서 최적이라는 보장은 없다."]}
        interpretation="ρ=.75면 v=.25이고 attention-score 항은 단순 근사로 1/16이다. 덕분에 encoder를 키울 compute 여유가 생기지만, 전체 wall-time이 그만큼 빨라지는 것은 아니다."
      />
      <div id="paper-deit" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"><p className="text-xs font-bold text-primary">논문 읽기 · DeiT</p><p className="mt-2 text-sm leading-6 text-muted-foreground">
            Touvron 등은 ImageNet-1K 중심의 강한 recipe와 convolutional teacher의 distillation token을 써서, external pretraining data 없이도 경쟁력 있게 ViT를 학습할 수 있음을 보였다. data efficiency를 따지려면 teacher가 쓴 학습과 recipe cost까지 함께 세야 하며, student의 label 수만으로 주장할 문제는 아니다.
          </p><a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://proceedings.mlr.press/v139/touvron21a.html" target="_blank" rel="noreferrer">Distillation token과 recipe ablation 보기</a></div>
      <div id="paper-swin" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"><p className="text-xs font-bold text-primary">논문 읽기 · Swin Transformer</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Liu 등은 non-overlapping local windows, shifted partition, hierarchical patch merging으로 classification뿐 아니라 detection·segmentation backbone까지 구성했다. 다만 window complexity 식만으로 모든 hardware에서 latency가 빨라진다고 보장할 수는 없다.</p><a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://openaccess.thecvf.com/content/ICCV2021/html/Liu_Swin_Transformer_Hierarchical_Vision_Transformer_Using_Shifted_Windows_ICCV_2021_paper.html" target="_blank" rel="noreferrer">Shifted window와 hierarchy 실험 보기</a></div>
      <div id="paper-mae" className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"><p className="text-xs font-bold text-primary">논문 읽기 · Masked Autoencoder</p><p className="mt-2 text-sm leading-6 text-muted-foreground">
            He 등은 patch를 높은 비율로 무작위로 가리고 visible patch만 큰 encoder에 넣은 뒤, 작은 decoder가 pixel을 복원하는 asymmetric design을 제안했다. 여기서 나온 ImageNet-1K pretraining과 downstream transfer 결과는 딱 그 범위의 것이며, 모든 reconstruction target의 semantic quality를 보장한다고 넓히지는 않는다.
          </p><a className="mt-3 inline-block text-sm font-medium text-primary hover:underline" href="https://openaccess.thecvf.com/content/CVPR2022/html/He_Masked_Autoencoders_Are_Scalable_Vision_Learners_CVPR_2022_paper.html" target="_blank" rel="noreferrer">Visible-only encoder와 mask-ratio ablation 보기</a></div>
    </section>
  );
}
