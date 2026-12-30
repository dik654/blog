import type { FlowScene } from "./types.ts";

/**
 * 글 머리 "이 글의 큰 그림" 원장(AI 책). 키는 글 slug(카테고리 없이)이다.
 * 글 하나에 spec 하나를 두고, spec 파일은 `ai/articles/<slug>.shorts.ts`에 둔다.
 * 장면 i는 spec.scenes[i]이고 target은 그 글의 본문 절 `<section id>`이다(도입·정리 장면은 null, 맨 앞·맨 뒤만).
 * spec은 글별로 동적 import되므로(article-flow-loader.ts) 글 번들에 섞이지 않는다.
 * 항목 예:
 *   "tokenizer": {
 *     load: () => import("./ai/articles/tokenizer.shorts.ts"),
 *     scenes: [{ target: "overview" }, { target: "bpe" }],
 *   },
 * `load`를 생략하면 article-flow-loader가 같은 규칙의 경로로 찾는다. 감사: npm run audit:article-head -- --strict
 */
export interface ArticleFlowEntry {
  load?: () => Promise<Record<string, unknown>>;
  scenes: readonly FlowScene[];
}

export const AI_ARTICLE_FLOW: Readonly<Record<string, ArticleFlowEntry>> = {
  "word2vec": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "picture" },
      { target: "why" },
      { target: "names" },
      { target: "lookup" },
      { target: "dual-tables" },
      { target: "pair-trace" },
      { target: "window" },
      { target: "paper-word2vec-original" },
      { target: "pytorch-lookup" },
      { target: "source-sentence" },
      { target: "source-pair" },
      { target: "random-boundary" },
      { target: "pairs" },
      { target: "release-check" },
      { target: "limits" },
      { target: "review" },
    ],
  },
  "distributional-semantics": {
    scenes: [{ target: "overview" }, { target: "distributional" }, { target: "dimensionality" }, { target: "neural-approach" }],
  },
  "llm-token-big-picture": {
    scenes: [{ target: "overview" }, { target: "stopwatch" }, { target: "token-ids" }, { target: "layers" }, { target: "inside-layer" }, { target: "previous-tokens" }, { target: "kv-cache" }, { target: "kv-size" }, { target: "batch" }, { target: "moe" }, { target: "moe-batch" }, { target: "limits" }],
  },
  "tokenizer": {
    scenes: [{ target: "overview" }, { target: "bpe" }, { target: "wordpiece" }, { target: "sentencepiece" }, { target: "comparison" }],
  },
  "llm-sampling-strategies": {
    scenes: [{ target: "problem" }, { target: "temperature" }, { target: "top-k" }, { target: "top-p" }, { target: "test-time-compute" }],
  },
  "deep-learning-overview": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "shape" },
      { target: "why-parts" },
      { target: "names" },
      { target: "trace" },
      { target: "source-xor" },
      { target: "depth" },
      { target: "boundaries" },
    ],
  },
  "supervised-learning-loop": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "parts" },
      { target: "why-parts" },
      { target: "names" },
      { target: "tensor-batch" },
      { target: "training-step" },
      { target: "source-update" },
      { target: "inference" },
      { target: "limits" },
    ],
  },
  "train-validation-test": {
    scenes: [
      { target: "overview" },
      { target: "black-box" },
      { target: "case" },
      { target: "parts" },
      { target: "why-holdout" },
      { target: "names" },
      { target: "selection-feedback" },
      { target: "source-choice" },
      { target: "source-preprocessing" },
      { target: "generalization" },
    ],
  },
  "math-vectors-inner-products": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "vectors" }, { target: "norm" }, { target: "dot-product" }, { target: "projection" }, { target: "cauchy-schwarz" }, { target: "source" }, { target: "applications" }, { target: "boundaries" }],
  },
  "math-matrices-svd": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "matrix-map" }, { target: "multiplication" }, { target: "rank-basis" }, { target: "svd" }, { target: "svd-shapes" }, { target: "low-rank" }, { target: "source-paper" }, { target: "source-code" }, { target: "applications" }, { target: "boundaries" }],
  },
  "math-functions-composition": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "shape" }, { target: "composition" }, { target: "source" }, { target: "boundaries" }],
  },
  "math-functions-derivatives-gradients": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "derivative" }, { target: "local-linearity" }, { target: "chain-rule" }, { target: "source" }, { target: "nonsmooth" }],
  },
  "math-gradients-jacobians": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "partials" }, { target: "gradient-direction" }, { target: "jacobian" }, { target: "source" }, { target: "boundaries" }],
  },
  "math-exponents-logarithms": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "exponents" }, { target: "logarithms" }, { target: "log-identities" }, { target: "log-bases" }, { target: "applications" }, { target: "source" }, { target: "numerical" }, { target: "boundaries" }],
  },
  "math-probability-expectation-variance": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "outcomes" }, { target: "conditional-probability" }, { target: "chain-rule" }, { target: "source-formulas" }, { target: "independence-boundary" }, { target: "conditional-independence" }, { target: "limits" }, { target: "review" }],
  },
  "math-random-variables-expectation": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "mapping" }, { target: "distribution" }, { target: "expectation" }, { target: "source-formulas" }, { target: "transform-boundary" }, { target: "product-boundary" }, { target: "square-boundary" }, { target: "limits" }, { target: "review" }],
  },
  "math-variance-sampling": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "variance" }, { target: "sample-estimation" }, { target: "sample-correction" }, { target: "mean-noise" }, { target: "law-of-large-numbers" }, { target: "gradient-estimator" }, { target: "paper-variance-sampling" }, { target: "library-normalization" }, { target: "paper-robbins-monro" }, { target: "boundaries" }, { target: "sampling-weights" }, { target: "limits" }, { target: "review" }],
  },
  "perceptron": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "names" }, { target: "trace" }, { target: "logic-gates" }, { target: "convergence" }, { target: "limitation" }, { target: "multilayer" }],
  },
  "neural-network": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "names" }, { target: "activation" }, { target: "forward" }, { target: "output-layer" }, { target: "mnist" }, { target: "real-code" }],
  },
  "activation-functions": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-curve" }, { target: "names" }, { target: "trace" }, { target: "step-function" }, { target: "sigmoid" }, { target: "tanh" }, { target: "comparison" }],
  },
  "softmax": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-exponential" }, { target: "names" }, { target: "trace" }, { target: "source-normalization" }, { target: "temperature" }, { target: "output-boundary" }],
  },
  "cross-entropy": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "log-cost" }, { target: "expectation" }, { target: "entropy" }, { target: "cross-entropy" }, { target: "kl-divergence" }, { target: "softmax-ce-gradient" }, { target: "paper-shannon" }, { target: "implementation" }, { target: "stable-log-softmax" }, { target: "reduction" }, { target: "ce-vs-mse" }, { target: "support" }, { target: "limits" }, { target: "review" }],
  },
  "reverse-mode-autodiff": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-reuse" }, { target: "names" }, { target: "tape" }, { target: "trace" }, { target: "reverse-mode" }, { target: "source-forward" }, { target: "source-backward" }, { target: "save-recompute" }, { target: "boundaries" }],
  },
  "backprop-optimization": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-reuse" }, { target: "names" }, { target: "loss-function" }, { target: "trace" }, { target: "tensor-backward" }, { target: "source-paper" }, { target: "source-code" }, { target: "boundaries" }],
  },
  "optimizers": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-step-size" }, { target: "names" }, { target: "gradient-estimate" }, { target: "trace" }, { target: "update-contract" }, { target: "effective-batch" }, { target: "release-boundary" }],
  },
  "momentum-optimizer": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-memory" }, { target: "names" }, { target: "ema" }, { target: "trace" }, { target: "velocity" }, { target: "nesterov" }, { target: "damping-boundary" }],
  },
  "adam-optimizer": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-two-records" }, { target: "names" }, { target: "moments" }, { target: "bias-correction" }, { target: "trace" }, { target: "source-moments" }, { target: "preconditioning" }, { target: "release-boundary" }],
  },
  "training-memory-budget": {
    scenes: [{ target: "overview" }, { target: "tiny-ledger" }, { target: "why-five" }, { target: "activation-shape" }, { target: "checkpointing" }, { target: "scale-out" }, { target: "real-code" }, { target: "decision" }],
  },
  "grammar-constrained-generation": {
    scenes: [{ target: "overview" }, { target: "string-language" }, { target: "derivation" }, { target: "grammar-constrained-decoding" }, { target: "structured-decoding-taxonomy" }, { target: "xgrammar" }, { target: "next" }],
  },
  "grammar-tokenizer-decoding": {
    scenes: [{ target: "overview" }, { target: "tokenizer-compilation" }, { target: "token-mask" }, { target: "matcher-boundary" }],
  },
  "structured-generation-serving": {
    scenes: [{ target: "overview" }, { target: "dynamic-schema-cache" }, { target: "sequence-state" }, { target: "semantic-policy" }],
  },
  "rnn": {
    scenes: [{ target: "overview" }, { target: "state-step" }, { target: "architecture" }],
  },
  "bptt": {
    scenes: [{ target: "overview" }, { target: "bptt" }, { target: "state-gradient" }, { target: "jacobian-product" }, { target: "clipping" }, { target: "truncate" }],
  },
  "lstm": {
    scenes: [{ target: "overview" }, { target: "gates" }, { target: "cell-state" }],
  },
  "seq2seq": {
    scenes: [{ target: "overview" }, { target: "encoder" }, { target: "decoder" }, { target: "training" }, { target: "limitations" }],
  },
  "attention-theory": {
    scenes: [{ target: "overview" }, { target: "additive" }, { target: "multiplicative" }, { target: "self-attention" }],
  },
  "transformer-architecture": {
    scenes: [{ target: "overview" }, { target: "input-contract" }, { target: "position-information" }, { target: "attention-boundary" }, { target: "transformer-block" }, { target: "output-head" }, { target: "training" }, { target: "scaling-laws" }, { target: "next-reading" }],
  },
  "gated-activations": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-two-paths" }, { target: "names" }, { target: "trace" }, { target: "gelu-silu" }, { target: "gated-ffn" }, { target: "parameter-budget" }, { target: "comparison" }],
  },
  "hyper-connections-residual-streams": {
    scenes: [{ target: "problem" }, { target: "streams" }, { target: "mixing" }, { target: "stability" }, { target: "boundary" }],
  },
  "yarn-rope-extension": {
    scenes: [{ target: "overview" }, { target: "rope-foundation" }, { target: "long-context-scope" }, { target: "extension-attempts" }, { target: "yarn-method" }, { target: "implementation" }, { target: "paper-reading-notes" }],
  },
  "bert-input-packing": {
    scenes: [{ target: "overview" }, { target: "special-tokens" }, { target: "aligned-tensors" }, { target: "boundary" }],
  },
  "bert-mlm-corruption": {
    scenes: [{ target: "overview" }, { target: "corruption" }, { target: "objective" }, { target: "boundary" }],
  },
  "bert": {
    scenes: [{ target: "overview" }, { target: "visibility" }, { target: "encoder-boundary" }, { target: "paper-bert" }],
  },
  "llm-training-stages": {
    scenes: [{ target: "problem" }, { target: "pretraining" }, { target: "post-training" }, { target: "agentic-training" }, { target: "limits" }],
  },
  "supervised-fine-tuning": {
    scenes: [{ target: "overview" }, { target: "data-contract" }, { target: "response-loss" }, { target: "teacher-forcing" }, { target: "packing" }, { target: "evaluation" }],
  },
  "dpo": {
    scenes: [{ target: "overview" }, { target: "pair-contract" }, { target: "dpo" }, { target: "evaluation" }],
  },
  "rlhf": {
    scenes: [{ target: "overview" }, { target: "reward-model" }, { target: "ppo" }],
  },
  "linear-attention-and-state-space-models": {
    scenes: [{ target: "problem" }, { target: "kernel-trick" }, { target: "recurrent-state" }, { target: "ssm" }, { target: "tradeoff" }, { target: "hybrid" }],
  },
  "sparse-windowed-attention-patterns": {
    scenes: [{ target: "problem" }, { target: "window" }, { target: "sparse-global" }, { target: "hybrid" }, { target: "boundary" }],
  },
  "mixture-of-experts": {
    scenes: [{ target: "overview" }, { target: "routing" }, { target: "load-balancing" }, { target: "system-cost" }, { target: "evolution" }],
  },
  "cost-per-solved-task": {
    scenes: [{ target: "overview" }, { target: "formula" }, { target: "hand-calc" }, { target: "success" }, { target: "latency" }, { target: "tail" }, { target: "many-tries" }, { target: "price-trend" }],
  },
  "llm-efficiency-map": {
    scenes: [{ target: "overview" }, { target: "three-numbers" }, { target: "four-places" }, { target: "hand-calc" }, { target: "combine" }, { target: "filter" }],
  },
  "thinking-tokens-and-effort": {
    scenes: [{ target: "overview" }, { target: "billing" }, { target: "hand-calc" }, { target: "effort-knob" }, { target: "providers" }, { target: "loop-cache" }, { target: "when-not" }],
  },
  "small-language-model-design": {
    scenes: [{ target: "overview" }, { target: "budget" }, { target: "depth-width" }, { target: "vocab" }, { target: "per-layer" }, { target: "kv" }, { target: "tokens" }, { target: "density" }],
  },
  "kimi-k3-architecture": {
    scenes: [{ target: "overview" }, { target: "axes" }, { target: "configuration" }, { target: "serving" }, { target: "evidence" }],
  },
  "motif-3-architecture": {
    scenes: [{ target: "overview" }, { target: "gdla" }, { target: "mhc" }, { target: "polynorm" }, { target: "post-training" }, { target: "evidence" }],
  },
  "autoencoder": {
    scenes: [{ target: "overview" }, { target: "bottleneck" }, { target: "reconstruction" }, { target: "evaluation" }],
  },
  "denoising-masked-autoencoders": {
    scenes: [{ target: "overview" }, { target: "denoising" }, { target: "masking" }, { target: "choice" }],
  },
  "linear-autoencoder-pca": {
    scenes: [{ target: "overview" }, { target: "rank-k" }, { target: "theorem" }, { target: "boundary" }],
  },
  "sparse-autoencoder": {
    scenes: [{ target: "overview" }, { target: "residual-stream" }, { target: "polysemanticity" }, { target: "sae-architecture" }, { target: "feature-steering" }, { target: "limitations" }, { target: "paper-reading-notes" }],
  },
  "fft": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "fourier" }, { target: "phase" }, { target: "nyquist-boundary" }, { target: "window" }, { target: "algorithm" }, { target: "paper-cooley-tukey" }, { target: "complexity" }, { target: "implementation" }, { target: "implementation-boundary" }, { target: "convolution" }, { target: "ai-usage" }, { target: "paper-whisper-frontend" }, { target: "paper-fnet" }, { target: "paper-hyena" }, { target: "limits" }, { target: "review" }],
  },
  "math-complex-numbers-oscillations": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "radians" }, { target: "unit-circle" }, { target: "complex-plane" }, { target: "series" }, { target: "euler-formula" }, { target: "roots-of-unity" }, { target: "source" }, { target: "applications" }, { target: "limits" }],
  },
  "math-differential-equations-numerical-solvers": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "initial-value" }, { target: "euler-method" }, { target: "error" }, { target: "stability" }, { target: "heun-runge-kutta" }, { target: "source" }, { target: "adaptive" }, { target: "ode-sde-boundary" }, { target: "noise-variance" }, { target: "applications" }, { target: "predict" }],
  },
  "autoregressive-generative-models": {
    scenes: [{ target: "overview" }, { target: "factorization" }, { target: "train-sample" }, { target: "boundary" }],
  },
  "generative-theory": {
    scenes: [{ target: "overview" }, { target: "tractability" }, { target: "evaluation" }, { target: "family-map" }],
  },
  "latent-variable-generative-models": {
    scenes: [{ target: "overview" }, { target: "marginalization" }, { target: "elbo" }, { target: "paper-aevb" }],
  },
  "vae": {
    scenes: [{ target: "overview" }, { target: "ae-vs-vae" }, { target: "reparam-trick" }, { target: "vae-loss" }, { target: "training" }, { target: "applications" }],
  },
  "gan-training-dynamics": {
    scenes: [{ target: "alternating" }, { target: "gradient-path" }, { target: "game-dynamics" }, { target: "mode-collapse" }],
  },
  "gan": {
    scenes: [{ target: "distribution" }, { target: "discriminator" }, { target: "objective" }, { target: "boundary" }],
  },
  "diffusion-continuous-time": {
    scenes: [{ target: "reverse-sde" }, { target: "probability-flow" }, { target: "flow-matching" }, { target: "solver-budget" }],
  },
  "diffusion-models": {
    scenes: [{ target: "corruption" }, { target: "schedule" }, { target: "target" }, { target: "loss-derivation" }, { target: "score" }],
  },
  "diffusion-transformer-architecture": {
    scenes: [{ target: "latent-patches" }, { target: "conditioned-block" }, { target: "multimodal-streams" }, { target: "runtime-boundary" }],
  },
  "latent-diffusion-guidance": {
    scenes: [{ target: "compression" }, { target: "pipeline" }, { target: "guidance" }, { target: "evaluation" }],
  },
  "modern-image-model-stack": {
    scenes: [{ target: "system-map" }, { target: "component-contract" }, { target: "training-stack" }, { target: "world-model-boundary" }],
  },
  "image-video-lora-architecture": {
    scenes: [{ target: "overview" }, { target: "image-scope" }, { target: "video-scope" }, { target: "training-evaluation" }],
  },
  "in-context-lora": {
    scenes: [{ target: "overview" }, { target: "training" }, { target: "applications" }],
  },
  "multi-component-finetuning-vram": {
    scenes: [{ target: "overview" }, { target: "residency-set" }, { target: "component-budget" }, { target: "adapter-scope" }, { target: "precompute-offload" }, { target: "budget-gate" }],
  },
  "cnn-receptive-fields": {
    scenes: [{ target: "overview" }, { target: "theoretical" }, { target: "effective" }, { target: "dilation" }],
  },
  "cnn": {
    scenes: [{ target: "overview" }, { target: "local-operator" }, { target: "shared-kernel" }, { target: "output-geometry" }],
  },
  "resnet": {
    scenes: [{ target: "overview" }, { target: "skip-connection" }, { target: "architecture" }, { target: "impact" }],
  },
  "vision-language-model-architecture": {
    scenes: [{ target: "overview" }, { target: "trace" }, { target: "projector" }, { target: "connectors" }, { target: "boundary" }],
  },
  "vision-task-spatial-contracts": {
    scenes: [{ target: "overview" }, { target: "output-shapes" }, { target: "preservation" }, { target: "release" }],
  },
  "camera-geometry-triangulation": {
    scenes: [{ target: "overview" }, { target: "pinhole" }, { target: "same-ray" }, { target: "intrinsics" }, { target: "parallax" }, { target: "error" }, { target: "epipolar" }, { target: "scale" }, { target: "rotation" }],
  },
  "feedforward-3d-reconstruction": {
    scenes: [{ target: "overview" }, { target: "pointmap" }, { target: "pairs" }, { target: "alternating" }, { target: "refine" }, { target: "scaling" }, { target: "variants" }, { target: "mono-depth" }, { target: "gaussians" }, { target: "limits" }, { target: "practice" }],
  },
  "gaussian-splatting": {
    scenes: [{ target: "overview" }, { target: "piece" }, { target: "shape" }, { target: "project" }, { target: "composite" }, { target: "tiles" }, { target: "density" }, { target: "numbers" }, { target: "limits" }, { target: "license" }],
  },
  "nerf-volume-rendering": {
    scenes: [{ target: "overview" }, { target: "question" }, { target: "one-ray" }, { target: "depth-read" }, { target: "training" }, { target: "encoding" }, { target: "hierarchical" }, { target: "numbers" }, { target: "failures" }, { target: "legacy" }],
  },
  "scene-3d-big-picture": {
    scenes: [{ target: "overview" }, { target: "lost-depth" }, { target: "four-moves" }, { target: "six-forms" }, { target: "four-generations" }, { target: "invent-vs-record" }, { target: "chapter-map" }],
  },
  "interactive-video-world-models": {
    scenes: [{ target: "overview" }, { target: "video-latent" }, { target: "next-frame" }, { target: "drift" }, { target: "latent-action" }, { target: "forcing" }, { target: "game-engine" }, { target: "events" }, { target: "conditions" }, { target: "next" }],
  },
  "jepa-action-conditioned-planning": {
    scenes: [{ target: "overview" }, { target: "two-stages" }, { target: "input-sequence" }, { target: "losses" }, { target: "code-check" }, { target: "planning" }, { target: "results" }, { target: "cost" }, { target: "limits" }],
  },
  "jepa-collapse-and-regularizers": {
    scenes: [{ target: "overview" }, { target: "collapse-table" }, { target: "ema-teacher" }, { target: "vicreg" }, { target: "sigreg" }, { target: "frozen-encoder" }, { target: "compare" }, { target: "theory-status" }],
  },
  "jepa-followups-and-open-questions": {
    scenes: [{ target: "overview" }, { target: "visible-loss" }, { target: "visible-result" }, { target: "frozen-features" }, { target: "end-to-end" }, { target: "horizon" }, { target: "detour" }, { target: "ledger" }, { target: "claims" }],
  },
  "jepa-predict-representations": {
    scenes: [{ target: "overview" }, { target: "blur" }, { target: "four-boxes" }, { target: "masks" }, { target: "video-masks" }, { target: "no-action" }, { target: "compare" }, { target: "limits" }],
  },
  "model-based-rl-imagination": {
    scenes: [{ target: "overview" }, { target: "not-state" }, { target: "transition" }, { target: "explosion" }, { target: "short-imagine" }, { target: "compounding" }, { target: "latent-why" }, { target: "three-parts" }, { target: "two-paths" }, { target: "actor-critic" }, { target: "tokens-diffusion" }],
  },
  "world-model-five-meanings": {
    scenes: [{ target: "overview" }, { target: "common-form" }, { target: "output-place" }, { target: "action-input" }, { target: "who-fixes" }, { target: "five-map" }, { target: "frames-vs-3d" }, { target: "three-questions" }],
  },
  "world-model-latent-planning": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "robot-action-representations": {
    scenes: [{ target: "overview" }, { target: "continuous-vs-discrete" }, { target: "pose-and-text-actions" }, { target: "action-chunking" }, { target: "diffusion-and-flow-heads" }, { target: "comparison-and-boundary" }],
  },
  "vla-embodiment-gap": {
    scenes: [{ target: "overview" }, { target: "action-interface" }, { target: "embodiment-alignment" }, { target: "system-boundary" }, { target: "pixel-to-3d" }, { target: "closed-loop-release" }],
  },
  "arima": {
    scenes: [{ target: "overview" }, { target: "components" }, { target: "modeling" }, { target: "applications" }],
  },
  "lstm-timeseries": {
    scenes: [{ target: "overview" }, { target: "cell-architecture" }, { target: "training" }, { target: "applications" }],
  },
  "inference-optimization-layers": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "layers" }, { target: "amdahl" }, { target: "interactions" }, { target: "overlap" }, { target: "work-and-cost" }, { target: "capacity" }, { target: "roi" }, { target: "source-amdahl" }, { target: "source-profile" }, { target: "source-config" }, { target: "source-metrics" }, { target: "source-cost" }, { target: "regression-gate" }, { target: "limits" }, { target: "decision" }, { target: "review" }],
  },
  "kv-cache-fundamentals": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-cache" }, { target: "why-cache" }, { target: "kv-shape" }, { target: "request-trace" }, { target: "attention-read" }, { target: "kv-shape-sharing" }, { target: "shape-layout" }, { target: "source-repeat-kv" }, { target: "source-cache-update" }, { target: "paper-mqa" }, { target: "paper-gqa" }, { target: "kv-shape-formula" }, { target: "model-configs" }, { target: "kv-shape-runtime" }, { target: "cache-representation-design" }, { target: "mla-vs-gqa" }, { target: "position-key" }, { target: "parallel-budget" }, { target: "capacity-bandwidth" }, { target: "boundary" }],
  },
  "llm-serving-capacity": {
    scenes: [{ target: "overview" }, { target: "log-judge" }, { target: "capacity" }],
  },
  "model-vram-budgeting": {
    scenes: [{ target: "overview" }, { target: "weight-residency" }, { target: "quantization-vram-tradeoff" }, { target: "runtime-state" }, { target: "vram-budgeting-components" }, { target: "multi-gpu-vram-strategies" }, { target: "moe-serving-boundary" }, { target: "moe-vram-serving-tradeoff" }, { target: "admission-logs" }],
  },
  "serving-latency-metrics-and-slo": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-measurement" }, { target: "why-observations" }, { target: "latency-terms" }, { target: "metrics" }, { target: "throughput" }, { target: "distribution" }, { target: "source-client-events" }, { target: "paper-vllm-bench" }, { target: "slo" }, { target: "slo-procedure" }, { target: "boundary" }],
  },
  "vllm-serving": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-engine" }, { target: "why-engine" }, { target: "engine-loop" }, { target: "request-trace" }, { target: "scheduler-source" }, { target: "latency-accounting" }, { target: "serving-architecture" }, { target: "serving-limits" }],
  },
  "continuous-batching-step-anatomy": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-step" }, { target: "why-two-limits" }, { target: "step-unit" }, { target: "token-budget" }, { target: "batch-shape" }, { target: "source-running" }, { target: "source-admission" }, { target: "source-output" }, { target: "progress-and-result" }, { target: "sequence-accounting" }, { target: "paper-orca-iteration" }, { target: "paper-sarathi-serve" }, { target: "boundary" }],
  },
  "prefill-decode-phase-dynamics": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-step" }, { target: "why-two-resources" }, { target: "phase-terms" }, { target: "request-trace" }, { target: "mixed-model" }, { target: "arithmetic-intensity" }, { target: "bound-not-measurement" }, { target: "paper-roofline" }, { target: "source-progress" }, { target: "source-priority" }, { target: "source-admission" }, { target: "paper-sarathi" }, { target: "large-case" }, { target: "chunk-attention" }, { target: "chunk-size" }, { target: "long-context" }, { target: "prefix-rereads" }, { target: "paper-distserve" }, { target: "prefill-optimization" }, { target: "boundary" }],
  },
  "vllm-scheduler": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-scheduler" }, { target: "why-scheduler" }, { target: "queue-batching" }, { target: "schedule-method" }, { target: "scheduler-source" }, { target: "prefill-decode" }, { target: "priority-order" }, { target: "scheduler-fairness" }, { target: "preemption" }, { target: "scheduler-overhead" }, { target: "scheduler-limits" }],
  },
  "kv-cache-tiering-offload-vs-recompute": {
    scenes: [{ target: "overview" }, { target: "tiers" }, { target: "hit-rate" }, { target: "break-even" }, { target: "piece-size" }, { target: "compression" }, { target: "connector" }, { target: "network" }, { target: "limits" }],
  },
  "prefix-caching-radix-attention": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-tree" }, { target: "why-split" }, { target: "names" }, { target: "request-trace" }, { target: "radix-source" }, { target: "matching" }, { target: "block-hash" }, { target: "full-hit-boundary" }, { target: "cache-accounting" }, { target: "eviction" }, { target: "free-queue" }, { target: "scheduling" }, { target: "schedule-source" }, { target: "paper-sglang-radixattention" }, { target: "attention-metadata" }, { target: "kernel-and-hybrid" }, { target: "fairness" }, { target: "cache-pricing" }, { target: "boundary" }],
  },
  "serving-memory-admission-and-preemption": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-admission" }, { target: "why-headroom" }, { target: "memory-terms" }, { target: "watermark-admission" }, { target: "growth-pressure" }, { target: "resume-trace" }, { target: "footprint" }, { target: "source-v0-admission" }, { target: "pool-budget" }, { target: "source-v1-admission" }, { target: "preemption-modes" }, { target: "source-v1-preemption" }, { target: "source-v0-swap" }, { target: "recovery-cost" }, { target: "hybrid-fixed-state" }, { target: "paper-vllm" }, { target: "engine-settings" }, { target: "engine-pool-sizing" }, { target: "long-context-isolation" }, { target: "boundary" }],
  },
  "vllm-paged-attention": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-blocks" }, { target: "why-blocks" }, { target: "block-names" }, { target: "logical-physical-address" }, { target: "fragmentation-kinds" }, { target: "block-pool" }, { target: "sequence-forking" }, { target: "kv-cache-manager" }, { target: "hybrid-cache-groups" }, { target: "prefix-caching" }, { target: "prefix-sharing" }, { target: "cache-locality" }, { target: "paper-pagedattention" }, { target: "memory-kernel-boundary" }],
  },
  "flash-attention-io-aware-kernel": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "inference-runtime-anatomy": {
    scenes: [{ target: "process-anatomy" }, { target: "loading" }, { target: "memory-plan" }, { target: "startup-procedure" }, { target: "warmup" }, { target: "backend" }],
  },
  "launch-overhead-and-cpu-gpu-synchronization": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "async-trace" }, { target: "waiting-trace" }, { target: "graph-comparison" }, { target: "finite-and-steady" }, { target: "measurement" }, { target: "source-item" }, { target: "source-scope" }, { target: "source-events" }, { target: "source-numpy" }, { target: "copy-overlap" }, { target: "source-observation" }, { target: "queue-capacity" }, { target: "eos" }, { target: "replay-diagnosis" }, { target: "limits" }, { target: "review" }],
  },
  "parallelism-strategy-and-placement": {
    scenes: [{ target: "strategy" }, { target: "fabric-tiers" }, { target: "placement" }, { target: "scaling" }, { target: "overlap-bottleneck" }, { target: "procedure" }],
  },
  "tensor-and-pipeline-parallel-inference": {
    scenes: [{ target: "axes" }, { target: "tensor-parallel" }, { target: "collectives" }, { target: "pipeline-parallel" }, { target: "data-parallel" }, { target: "sequence-context-parallel" }, { target: "decode-impact" }],
  },
  "batch-inference-lane-and-shared-pool": {
    scenes: [{ target: "overview" }, { target: "contract" }, { target: "lane-math" }, { target: "deadline" }, { target: "shared-pool" }, { target: "preempt-cost" }, { target: "limits" }],
  },
  "inference-cost-and-capacity-planning": {
    scenes: [{ target: "problem" }, { target: "cost" }, { target: "efficiency" }, { target: "capacity" }, { target: "tier-mix" }, { target: "scaling" }],
  },
  "inference-failure-absorption": {
    scenes: [{ target: "overview" }, { target: "time-constants" }, { target: "fleet-size" }, { target: "saturation" }, { target: "state-authority" }, { target: "boundary" }, { target: "unverified" }],
  },
  "llm-serving-ops": {
    scenes: [{ target: "overview" }, { target: "litellm-gateway" }, { target: "k8s-gpu-fleet" }, { target: "serving-deployment" }, { target: "observability-aiops" }],
  },
  "model-sleep-wake-and-load-time": {
    scenes: [{ target: "overview" }, { target: "path" }, { target: "format" }, { target: "sleep" }, { target: "wake-time" }, { target: "migrate" }, { target: "scheduler" }, { target: "limits" }],
  },
  "serving-benchmark-methodology": {
    scenes: [{ target: "problem" }, { target: "taxonomy" }, { target: "protocol" }, { target: "load" }, { target: "reproducibility" }],
  },
  "inference-engine-design-axes": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "kv-unit" }, { target: "reservation" }, { target: "names" }, { target: "reuse" }, { target: "overlap" }, { target: "kernels" }, { target: "choice" }, { target: "review" }],
  },
  "agent-control-boundaries": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-control" }, { target: "why-control" }, { target: "workflow-agent" }, { target: "selection" }, { target: "paper-loop-control" }, { target: "loop-authority" }],
  },
  "agent-loop-foundations": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-loop" }, { target: "why-runtime" }, { target: "agent-definition" }, { target: "request-trace" }, { target: "transition" }, { target: "stop-reasons" }, { target: "exit-states" }, { target: "workflow-next" }],
  },
  "search-based-reasoning-and-test-time-compute": {
    scenes: [{ target: "problem" }, { target: "best-of-n" }, { target: "tree-search" }, { target: "self-correction" }, { target: "boundary" }],
  },
  "tool-calling-lifecycle-and-costs": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "selection-and-routing" }, { target: "argument-generation-and-invocation" }, { target: "tool-use-loop" }, { target: "error-handling-and-retry" }, { target: "description-prompt" }, { target: "context-cost" }],
  },
  "agent-code-mode": {
    scenes: [{ target: "overview" }, { target: "tool-discovery" }, { target: "search-and-cache" }, { target: "result-passes" }, { target: "code-mode-definition" }, { target: "code-mode-cost" }, { target: "requirements" }, { target: "decision" }],
  },
  "agent-memory-lifecycle": {
    scenes: [{ target: "overview" }, { target: "memo" }, { target: "layers" }, { target: "injection-budget" }, { target: "lifecycle" }, { target: "single-writer" }, { target: "wrong-note" }, { target: "instruction-files" }, { target: "compaction" }],
  },
  "agent-prompt-cache-and-cost": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "breakeven" }, { target: "lifetime" }, { target: "what-breaks" }, { target: "layout" }, { target: "provider-differences" }, { target: "model-tiers" }],
  },
  "context-engineering": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "clearing" }, { target: "compaction" }, { target: "what-compaction-loses" }, { target: "just-in-time" }, { target: "curation" }, { target: "big-window" }],
  },
  "agent-delegation-contracts": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-delegation" }, { target: "why-delegation" }, { target: "delegation-contract" }, { target: "manager-handoff" }, { target: "parallel-merge" }, { target: "delegation-boundaries" }],
  },
  "mcp-protocol": {
    scenes: [{ target: "overview" }, { target: "roles" }, { target: "request-envelope" }, { target: "next-map" }],
  },
  "skills-anatomy": {
    scenes: [{ target: "overview" }, { target: "format" }, { target: "loading" }, { target: "execution" }, { target: "registry" }],
  },
  "agent-approval-and-sandbox": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-two" }, { target: "names" }, { target: "trace" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "prompt-injection-poisoning-and-data-protection": {
    scenes: [{ target: "injection-vectors" }, { target: "tool-retrieval-injection" }, { target: "data-poisoning" }, { target: "secret-leakage" }, { target: "pii-detection" }],
  },
  "agent-failure-modes-and-recovery": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-recovery" }, { target: "why-recovery" }, { target: "failure-taxonomy" }, { target: "retry-idempotent" }, { target: "recovery-checkpointing" }, { target: "side-effect-control" }, { target: "human-in-the-loop-escalation" }],
  },
  "agent-run-contract": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-contract" }, { target: "why-contract" }, { target: "contract" }, { target: "context-capability" }, { target: "artifact-continuity" }, { target: "recovery-handoff" }],
  },
  "agent-verification": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-verification" }, { target: "why-verification" }, { target: "layers" }, { target: "plan-execute-verify" }, { target: "trajectory-effect" }, { target: "release" }],
  },
  "adversarial-density-ratios": {
    scenes: [{ target: "overview" }, { target: "optimal-ratio" }, { target: "training-boundary" }],
  },
  "bert-pretraining-objectives": {
    scenes: [{ target: "overview" }, { target: "nsp-sop" }, { target: "rtd" }, { target: "comparison" }],
  },
  "bert-task-heads": {
    scenes: [{ target: "overview" }, { target: "task-head" }, { target: "token-span" }, { target: "retrieval" }],
  },
  "capability-price-and-benchmark-saturation": {
    scenes: [{ target: "overview" }, { target: "quarterly" }, { target: "same-model" }, { target: "task-ledger" }, { target: "small-beats-large" }, { target: "saturation" }, { target: "horizon" }, { target: "budget" }],
  },
  "cfg-pushdown-automata": {
    scenes: [{ target: "overview" }, { target: "regular-cfg-hierarchy" }, { target: "cfg-recursion" }, { target: "pda-stack" }, { target: "lr-glr-parsing" }, { target: "implementation-boundary" }],
  },
  "cnn-translation-equivariance": {
    scenes: [{ target: "overview" }, { target: "equivariance" }, { target: "counterexamples" }, { target: "release" }],
  },
  "constitutional-ai": {
    scenes: [{ target: "overview" }, { target: "constitution" }, { target: "constitutional-ai" }, { target: "evaluation" }],
  },
  "depthwise-separable-convolution": {
    scenes: [{ target: "overview" }, { target: "cost" }, { target: "runtime" }, { target: "paper-mobilenet" }],
  },
  "differential-attention": {
    scenes: [{ target: "problem" }, { target: "paired-maps" }, { target: "mechanism" }, { target: "properties" }, { target: "boundary" }],
  },
  "diffusion-language-models": {
    scenes: [{ target: "ar-vs-diffusion" }, { target: "forward-objective" }, { target: "reverse-sampling" }, { target: "runtime-blocks" }, { target: "world-model-boundary" }],
  },
  "fast-weight-memory-and-chunkwise-recurrence": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "gan-conditional-evaluation": {
    scenes: [{ target: "conditioning" }, { target: "fid" }, { target: "precision-recall" }, { target: "evaluation-protocol" }],
  },
  "gan-wasserstein-critics": {
    scenes: [{ target: "lipschitz" }, { target: "wasserstein-dual" }, { target: "gradient-penalty" }, { target: "spectral-normalization" }],
  },
  "generative-identity-diversity": {
    scenes: [{ target: "overview" }, { target: "seed-null" }, { target: "blend-regression" }, { target: "distillation-bottleneck" }, { target: "bank-capacity" }, { target: "diversity-gate" }],
  },
  "generative-measurement-controls": {
    scenes: [{ target: "overview" }, { target: "identity-metric" }, { target: "style-coverage" }, { target: "roundtrip-floor" }, { target: "instrument-controls" }, { target: "measurement-gate" }],
  },
  "gru": {
    scenes: [{ target: "overview" }, { target: "state-update" }, { target: "reset-placement" }, { target: "budget" }],
  },
  "image-lora-dataset-and-captions": {
    scenes: [{ target: "overview" }, { target: "kinds" }, { target: "pick" }, { target: "captions" }, { target: "draft" }, { target: "steps" }, { target: "grid" }, { target: "terms" }, { target: "sources-check" }],
  },
  "imitation-learning-and-policy-generalization": {
    scenes: [{ target: "overview" }, { target: "imitation-and-behavior-cloning" }, { target: "embodied-data-scaling" }, { target: "policy-generalization-taxonomy" }, { target: "sim-to-real-and-domain-randomization" }, { target: "comparison-and-boundary" }],
  },
  "incremental-parsing-tree-sitter": {
    scenes: [{ target: "overview" }, { target: "lexer-fsm-foundation" }, { target: "parse-tree-cst-ast" }, { target: "incremental-update" }, { target: "error-recovery" }, { target: "decoder-boundary" }],
  },
  "kimi-k3-depth-routing": {
    scenes: [{ target: "overview" }, { target: "depth-attention" }, { target: "block-bound" }, { target: "evidence" }],
  },
  "kimi-k3-latent-moe": {
    scenes: [{ target: "overview" }, { target: "activation" }, { target: "balancing" }, { target: "release" }],
  },
  "kimi-k3-sequence-mixer": {
    scenes: [{ target: "overview" }, { target: "decay" }, { target: "hybrid" }, { target: "position" }],
  },
  "kto": {
    scenes: [{ target: "overview" }, { target: "binary-feedback" }, { target: "kto" }, { target: "evaluation" }],
  },
  "learned-sparse-attention": {
    scenes: [{ target: "overview" }, { target: "fixed-vs-learned" }, { target: "scoring" }, { target: "indexer-small" }, { target: "training" }, { target: "cost" }, { target: "compress" }, { target: "share" }, { target: "claims" }, { target: "limits" }],
  },
  "llm-dataset-engineering-and-cleaning": {
    scenes: [{ target: "problem" }, { target: "pipeline" }, { target: "quality" }, { target: "dedup-contamination" }, { target: "annotation" }, { target: "mixture" }, { target: "paper-scope" }],
  },
  "looped-depth-and-recursive-models": {
    scenes: [{ target: "overview" }, { target: "structure" }, { target: "ledger" }, { target: "count" }, { target: "hrm" }],
  },
  "masked-edit-verb-routing": {
    scenes: [{ target: "overview" }, { target: "model-disposition" }, { target: "hand-hint" }, { target: "mask-polarity" }, { target: "style-scale" }, { target: "routing-gate" }],
  },
  "math-gradient-descent-convergence": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "update" }, { target: "step-size" }, { target: "convergence" }, { target: "source" }, { target: "stopping-boundary" }],
  },
  "math-high-dimensional-geometry": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "problem" }, { target: "names" }, { target: "distance" }, { target: "concentration" }, { target: "jl-lemma" }, { target: "probability" }, { target: "source" }, { target: "intrinsic-dimension" }, { target: "latent-representation" }, { target: "applications" }],
  },
  "math-numerical-precision-stability": {
    scenes: [{ target: "problem" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "precision" }, { target: "rounding-trace" }, { target: "code-storage" }, { target: "code-rounding" }, { target: "formats" }, { target: "stability" }, { target: "underflow" }, { target: "cancellation" }, { target: "shape" }, { target: "applications" }, { target: "limits" }, { target: "review" }],
  },
  "math-optimization-convexity": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "convexity" }, { target: "smoothness" }, { target: "curvature-range" }, { target: "source" }, { target: "boundaries" }],
  },
  "math-optimization-objectives": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "feasible-set" }, { target: "minimizer" }, { target: "source" }, { target: "boundaries" }],
  },
  "matrix-orthogonal-optimizers": {
    scenes: [{ target: "overview" }, { target: "why" }, { target: "hand-calc" }, { target: "practice" }, { target: "debate" }],
  },
  "moe-routing-and-load-balancing": {
    scenes: [{ target: "problem" }, { target: "loss" }, { target: "bias" }, { target: "collapse" }, { target: "sparsity" }, { target: "evidence" }],
  },
  "multi-head-latent-attention-mechanics": {
    scenes: [{ target: "problem" }, { target: "kv-projection" }, { target: "decoupled-rope" }, { target: "content-position" }, { target: "weight-absorption" }, { target: "boundary" }],
  },
  "multimodal-retrieval-and-visual-grounding": {
    scenes: [{ target: "overview" }, { target: "similarity" }, { target: "document-retrieval" }, { target: "grounding" }, { target: "vision-loop" }, { target: "retrieval-evidence" }],
  },
  "negative-result-3d-face-control": {
    scenes: [{ target: "overview" }, { target: "winding-bug" }, { target: "shape-survival" }, { target: "seed-control" }, { target: "broken-not-different" }, { target: "negative-gate" }],
  },
  "normalizing-flows": {
    scenes: [{ target: "overview" }, { target: "change-of-variables" }, { target: "failure-boundary" }],
  },
  "open-r1": {
    scenes: [{ target: "overview" }, { target: "sft-process" }, { target: "grpo-process" }, { target: "reward-system" }, { target: "data-pipeline" }, { target: "evaluation" }],
  },
  "orpo": {
    scenes: [{ target: "overview" }, { target: "pair-contract" }, { target: "orpo" }, { target: "evaluation" }],
  },
  "qwen-korean-consistency": {
    scenes: [{ target: "overview" }, { target: "prompt-level" }, { target: "smoothie-qwen" }, { target: "rl-approach" }, { target: "runtime-guard" }, { target: "decision-matrix" }],
  },
  "qwen-korean-reasoning-posttraining": {
    scenes: [{ target: "overview" }, { target: "rl-approach" }, { target: "sft-start" }, { target: "reward-mix" }, { target: "group-advantage" }, { target: "dr-grpo" }, { target: "oracle-judge" }, { target: "results" }],
  },
  "reconstruction-anomaly-detection": {
    scenes: [{ target: "overview" }, { target: "threshold" }, { target: "failure" }, { target: "release" }],
  },
  "rectifier-activations": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "parts" }, { target: "why-negative-path" }, { target: "names" }, { target: "trace" }, { target: "relu" }, { target: "negative-slope" }, { target: "self-normalization" }, { target: "dying-relu" }, { target: "comparison" }],
  },
  "reference-identity-pose-separation": {
    scenes: [{ target: "overview" }, { target: "reference-coupling" }, { target: "attention-injection" }, { target: "skeleton-ambiguity" }, { target: "three-signals" }, { target: "separation-gate" }],
  },
  "removal-is-not-inpainting": {
    scenes: [{ target: "overview" }, { target: "absence-not-drawable" }, { target: "propagation" }, { target: "tool-contract" }, { target: "two-stage-rejected" }, { target: "remove-gate" }],
  },
  "reward-design-for-verifiable-rl": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "rl-foundations-for-llm-post-training": {
    scenes: [{ target: "problem" }, { target: "return" }, { target: "on-vs-off-policy" }, { target: "policy-gradient" }, { target: "credit-assignment" }],
  },
  "rnn-language-model": {
    scenes: [{ target: "overview" }, { target: "language-model" }, { target: "loss" }, { target: "generation" }],
  },
  "roi-resolution-identity-budget": {
    scenes: [{ target: "overview" }, { target: "token-budget" }, { target: "denoise-window" }, { target: "roi-crop" }, { target: "upscale-known-answer" }, { target: "resolution-gate" }],
  },
  "sam3-promptable-concept-segmentation": {
    scenes: [{ target: "overview" }, { target: "pcs-task" }, { target: "detector" }, { target: "presence-head" }, { target: "video-tracker" }, { target: "data-engine" }],
  },
  "score-based-generative-models": {
    scenes: [{ target: "overview" }, { target: "gaussian-score" }, { target: "noise-score" }],
  },
  "smoothie-qwen-weight-editing": {
    scenes: [{ target: "overview" }, { target: "smoothie-qwen" }, { target: "risk-scale" }, { target: "risk-tokens" }, { target: "renormalize" }, { target: "paired-eval" }],
  },
  "spiking-neural-networks": {
    scenes: [{ target: "answer" }, { target: "lif-dynamics" }, { target: "names" }, { target: "surrogate-gradient" }, { target: "bptt" }, { target: "brain-boundary" }, { target: "hardware" }, { target: "real-code" }, { target: "decision" }],
  },
  "subword-static-embeddings": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "ngrams" }, { target: "collisions" }, { target: "static-contextual" }, { target: "paper-fasttext" }, { target: "source-rows" }, { target: "source-hash" }, { target: "source-vector" }, { target: "source-update" }, { target: "unicode" }, { target: "release" }, { target: "evaluation" }, { target: "limits" }, { target: "review" }],
  },
  "synthetic-data-and-data-flywheel": {
    scenes: [{ target: "problem" }, { target: "generation-sources" }, { target: "verifier-filtering" }, { target: "difficulty-curriculum" }, { target: "trajectory-mining" }, { target: "flywheel-loop" }, { target: "paper-scope" }],
  },
  "text-unicode-encoding": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "case-move" }, { target: "names" }, { target: "bits-bytes" }, { target: "code-points" }, { target: "utf-8" }, { target: "normalization" }, { target: "offsets" }, { target: "source-decode" }, { target: "source-normalize" }, { target: "source-boundaries" }, { target: "source-units" }, { target: "validation" }, { target: "roundtrip" }, { target: "applications" }, { target: "limits" }, { target: "review" }],
  },
  "total-vs-active-parameters": {
    scenes: [{ target: "overview" }, { target: "hand" }, { target: "real" }, { target: "trend" }, { target: "outside" }, { target: "asym" }, { target: "scores" }],
  },
  "vision-language-navigation": {
    scenes: [{ target: "overview" }, { target: "vln-taxonomy" }, { target: "slam-controller-and-selective-reasoning" }, { target: "trajectory-and-spatial-temporal-memory" }, { target: "two-level-alignment" }, { target: "comparison-and-boundary" }],
  },
  "visual-representation-tokenizers": {
    scenes: [{ target: "objective" }, { target: "reconstruction" }, { target: "semantic" }, { target: "world-state" }],
  },
  "word2vec-negative-sampling": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "sgns" }, { target: "gradient" }, { target: "noise" }, { target: "count-prior" }, { target: "duplicates" }, { target: "subsampling" }, { target: "paper-negative-sampling" }, { target: "source-noise" }, { target: "source-update" }, { target: "source-policy" }, { target: "source-filter" }, { target: "limits" }, { target: "review" }],
  },
  "word2vec-prediction-objectives": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "cbow" }, { target: "mean-gradient" }, { target: "skipgram" }, { target: "reduction" }, { target: "hierarchical" }, { target: "path-probability" }, { target: "huffman" }, { target: "huffman-proof" }, { target: "paper-word2vec-objectives" }, { target: "source-tree" }, { target: "source-cbow" }, { target: "source-update" }, { target: "source-tree-boundary" }, { target: "limits" }, { target: "review" }],
  },
  "agent-frameworks": {
    scenes: [{ target: "overview" }, { target: "direct-loop" }, { target: "recovery-contract" }, { target: "langchain" }, { target: "graph-state" }, { target: "checkpoint" }, { target: "replay" }],
  },
  "agent-runtime-selection": {
    scenes: [{ target: "overview" }, { target: "comparison" }, { target: "experiment" }, { target: "versioning" }],
  },
  "llm-guardrails-and-output-validation": {
    scenes: [{ target: "problem" }, { target: "rule-vs-model" }, { target: "fp-fn-tradeoff" }, { target: "validation-methods" }, { target: "human-approval-gate" }],
  },
  "mcp-primitives": {
    scenes: [{ target: "overview" }, { target: "three-primitives" }, { target: "tool-contract" }, { target: "list-cache" }],
  },
  "mcp-server-operations": {
    scenes: [{ target: "overview" }, { target: "authorization" }, { target: "retry-receipt" }, { target: "release" }],
  },
  "mcp-transports": {
    scenes: [{ target: "overview" }, { target: "stdio" }, { target: "streamable-http" }, { target: "lifetimes" }],
  },
  "multi-agent-implementation": {
    scenes: [{ target: "overview" }, { target: "architecture" }, { target: "langgraph" }, { target: "crewai" }, { target: "manufacturing" }],
  },
  "agent-changelog-evidence": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-entry" }, { target: "why-entry" }, { target: "entry-terms" }, { target: "publication" }, { target: "entry-source" }, { target: "links" }, { target: "entry-limits" }],
  },
  "agent-devlog-patterns": {
    scenes: [{ target: "overview" }, { target: "question-owner" }, { target: "promotion" }, { target: "agent-review" }],
  },
  "agent-extension-boundaries": {
    scenes: [{ target: "overview" }, { target: "predict" }, { target: "map" }, { target: "hook" }, { target: "skill" }, { target: "guardrail" }, { target: "verifier" }, { target: "trace" }, { target: "code" }, { target: "failure-matrix" }, { target: "official-docs" }, { target: "limits" }],
  },
  "agent-plan-replanning": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-plan" }, { target: "why-plan" }, { target: "planning-and-plan-mode" }, { target: "executable-plan" }, { target: "reflection" }, { target: "plan-boundaries" }],
  },
  "agent-sandbox-security": {
    scenes: [{ target: "overview" }, { target: "namespace" }, { target: "cgroup" }, { target: "attack-path" }, { target: "container-root" }],
  },
  "architecture-decision-records": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-decision" }, { target: "why-record" }, { target: "decision-terms" }, { target: "drivers" }, { target: "source-template" }, { target: "supersession" }, { target: "decision-limits" }],
  },
  "claude-code-checkpointing": {
    scenes: [{ target: "overview" }, { target: "coverage" }, { target: "recovery-plan" }],
  },
  "claude-code-hooks": {
    scenes: [{ target: "overview" }, { target: "resolution" }, { target: "security" }],
  },
  "claude-code-instructions-memory": {
    scenes: [{ target: "overview" }, { target: "load-order" }, { target: "memory-compaction" }],
  },
  "claude-code-permissions": {
    scenes: [{ target: "overview" }, { target: "precedence" }, { target: "sandbox-boundary" }],
  },
  "claude-code-subagents": {
    scenes: [{ target: "overview" }, { target: "handoff-contract" }, { target: "merge-boundary" }],
  },
  "claude-code": {
    scenes: [{ target: "overview" }, { target: "agent-loop" }, { target: "tool-effect" }],
  },
  "claw-api-client": {
    scenes: [{ target: "overview" }, { target: "anthropic" }, { target: "openai-compat" }, { target: "prompt-cache" }],
  },
  "claw-bash": {
    scenes: [{ target: "overview" }, { target: "validation-pipeline" }, { target: "command-intent" }, { target: "sandbox" }],
  },
  "claw-cli": {
    scenes: [{ target: "overview" }, { target: "slash-commands" }, { target: "rendering" }, { target: "init" }],
  },
  "claw-compaction": {
    scenes: [{ target: "overview" }, { target: "compact-pipeline" }, { target: "summary-merge" }, { target: "summary-compression" }],
  },
  "claw-config": {
    scenes: [{ target: "overview" }, { target: "bootstrap" }, { target: "oauth" }, { target: "remote" }],
  },
  "claw-file-ops": {
    scenes: [{ target: "overview" }, { target: "read-write" }, { target: "search" }, { target: "boundary" }],
  },
  "claw-hooks": {
    scenes: [{ target: "overview" }, { target: "event-protocol" }, { target: "result-composition" }, { target: "cancellation" }, { target: "release-gate" }],
  },
  "claw-mcp": {
    scenes: [{ target: "overview" }, { target: "lifecycle" }, { target: "stdio-jsonrpc" }, { target: "tool-bridge" }, { target: "degraded-release" }],
  },
  "claw-overview": {
    scenes: [{ target: "overview" }, { target: "crate-map" }, { target: "python-layer" }, { target: "parity-harness" }],
  },
  "claw-permissions": {
    scenes: [{ target: "overview" }, { target: "policy" }, { target: "enforcer" }, { target: "context-override" }],
  },
  "claw-plugin": {
    scenes: [{ target: "overview" }, { target: "manifest-registry" }, { target: "tool-execution" }, { target: "lifecycle" }, { target: "release-gate" }],
  },
  "claw-policy-engine": {
    scenes: [{ target: "overview" }, { target: "rules" }, { target: "lane-context" }, { target: "green-contract" }, { target: "release-gate" }],
  },
  "claw-recovery": {
    scenes: [{ target: "overview" }, { target: "recipes" }, { target: "stale-branch" }, { target: "escalation" }],
  },
  "claw-session": {
    scenes: [{ target: "overview" }, { target: "conversation-runtime" }, { target: "fork-compaction" }, { target: "session-control" }],
  },
  "claw-subagent-orchestration": {
    scenes: [{ target: "overview" }, { target: "team-lead-workers" }, { target: "agent-selection" }, { target: "guardrails" }],
  },
  "claw-task-team": {
    scenes: [{ target: "overview" }, { target: "registry" }, { target: "team-cron" }, { target: "validation" }],
  },
  "claw-telemetry": {
    scenes: [{ target: "overview" }, { target: "session-tracer" }, { target: "usage" }],
  },
  "claw-tool-system": {
    scenes: [{ target: "overview" }, { target: "dispatch" }, { target: "permission-gating" }, { target: "plugin-tools" }],
  },
  "claw-worker-boot": {
    scenes: [{ target: "overview" }, { target: "trust-gate" }, { target: "observation" }, { target: "prompt-delivery" }, { target: "release-gate" }],
  },
  "code-mode-runtime-contracts": {
    scenes: [{ target: "overview" }, { target: "capability" }, { target: "result-contract" }, { target: "effects" }, { target: "execution-loop" }],
  },
  "context-instruction-boundaries": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-boundary" }, { target: "why-boundary" }, { target: "three-layers" }, { target: "request-trace" }, { target: "attack-path" }, { target: "release" }],
  },
  "context-window-optimization": {
    scenes: [{ target: "overview" }, { target: "budget" }, { target: "relevance" }, { target: "position" }, { target: "cache" }, { target: "compression" }],
  },
  "cross-review-error-classes": {
    scenes: [{ target: "overview" }, { target: "unit-mismatch" }, { target: "guarantee" }, { target: "overgeneralization" }, { target: "repeated-fix" }, { target: "boundary" }],
  },
  "engineering-lessons-ledger": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-rule" }, { target: "why-exceptions" }, { target: "lesson-terms" }, { target: "scope-test" }, { target: "postmortem" }, { target: "provisional" }, { target: "lesson-limits" }],
  },
  "evaluation-datasets-and-pipelines": {
    scenes: [{ target: "problem" }, { target: "golden-set" }, { target: "edge-case" }, { target: "slice-analysis" }, { target: "pipeline" }, { target: "deployment" }, { target: "pipeline-references" }],
  },
  "harness-failure-ablation": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-experiment" }, { target: "classify" }, { target: "ablation-terms" }, { target: "ablation" }, { target: "paper-harness-ablation" }, { target: "boundary" }],
  },
  "llm-as-a-judge": {
    scenes: [{ target: "problem" }, { target: "rubric" }, { target: "position-bias" }, { target: "verbosity-self-preference" }, { target: "calibration" }],
  },
  "llm-evaluation-criteria-and-methods": {
    scenes: [{ target: "problem" }, { target: "criteria-metric" }, { target: "functional-vs-semantic" }, { target: "reference-based-vs-free" }, { target: "pointwise-pairwise-ranking" }],
  },
  "llm-harness": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-harness" }, { target: "why-harness" }, { target: "agent-scaffold" }, { target: "proposal-runtime" }, { target: "artifact-repair" }, { target: "model-change" }],
  },
  "openclaw-assistant": {
    scenes: [{ target: "overview" }, { target: "routing-sessions" }, { target: "runtime-resources" }, { target: "security-reply" }, { target: "boundary" }],
  },
  "prompt-reasoning": {
    scenes: [{ target: "overview" }, { target: "chain-of-thought" }, { target: "self-consistency" }, { target: "faithfulness" }],
  },
  "prompt-structured-output": {
    scenes: [{ target: "overview" }, { target: "structured-output" }, { target: "output-paths" }, { target: "json-mode-boundary" }, { target: "output-measurement" }, { target: "output-release" }],
  },
  "sandbox-deployment-controls": {
    scenes: [{ target: "overview" }, { target: "service-account-token" }, { target: "egress" }, { target: "writable-surface" }, { target: "control-matrix" }],
  },
  "sandbox-gpu-isolation": {
    scenes: [{ target: "overview" }, { target: "ioctl-proxy" }, { target: "vfio" }, { target: "compatibility" }],
  },
  "sandbox-runtime-isolation": {
    scenes: [{ target: "overview" }, { target: "seccomp" }, { target: "application-kernel" }, { target: "guest-kernel" }, { target: "runtime-spectrum" }],
  },
  "agent-serving-slo-and-capacity": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-tail" }, { target: "names" }, { target: "kv-residency" }, { target: "measure" }, { target: "evidence" }, { target: "economics" }],
  },
  "attention-kernel-anatomy-and-backends": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "anatomy" }, { target: "causal" }, { target: "split-merge" }, { target: "split-source" }, { target: "regimes" }, { target: "large-ledger" }, { target: "generations" }, { target: "pipeline" }, { target: "scheduling" }, { target: "backends" }, { target: "backend-source" }, { target: "autotune-source" }, { target: "triton-trace" }, { target: "limits" }, { target: "review" }],
  },
  "cuda-graph-capture": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "trace" }, { target: "timing" }, { target: "mechanics" }, { target: "graph-anatomy" }, { target: "stream-capture" }, { target: "wrapper" }, { target: "shape-padding" }, { target: "implementation" }, { target: "graph-compatibility" }, { target: "memory-pool" }, { target: "tradeoffs" }, { target: "measurements" }, { target: "research" }, { target: "limits" }, { target: "review" }],
  },
  "disaggregated-prefill-decode-serving": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "handoff-map" }, { target: "why-hold" }, { target: "names" }, { target: "request-trace" }, { target: "proxy-request" }, { target: "proxy-output" }, { target: "source-allocation" }, { target: "source-finish" }, { target: "cache-reuse" }, { target: "routing-source" }, { target: "routing-estimate" }, { target: "transfer-bytes" }, { target: "layer-overlap" }, { target: "transfer-budget" }, { target: "provisioning" }, { target: "paper-distserve" }, { target: "paper-mooncake" }, { target: "heterogeneous" }, { target: "failures" }, { target: "boundary" }],
  },
  "expert-parallelism-moe-systems": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "case" }, { target: "picture" }, { target: "need" }, { target: "names" }, { target: "mechanism" }, { target: "source" }, { target: "comparison" }, { target: "limits" }],
  },
  "hybrid-kv-cache-allocation": {
    scenes: [{ target: "overview" }, { target: "kv-cache" }, { target: "spec-vllm-hybrid" }],
  },
  "inference-stack-standard-levels": {
    scenes: [{ target: "overview" }, { target: "three-levels" }, { target: "engine-vs-stack" }, { target: "hit-rate" }, { target: "version-pinning" }, { target: "boundary" }],
  },
  "kv-cache-quantization": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "round-trip" }, { target: "why-scale" }, { target: "names" }, { target: "granularity" }, { target: "trace" }, { target: "scale-source" }, { target: "write-kernel" }, { target: "engines" }, { target: "kivi" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "llama-cpp-local-inference": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "picture" }, { target: "why-mask" }, { target: "names" }, { target: "request-trace" }, { target: "cells-source" }, { target: "mask-source" }, { target: "streams" }, { target: "k-quant-block" }, { target: "integer-dot" }, { target: "layer-offload" }, { target: "boundary" }],
  },
  "mla-kv-replication-and-decode-context-parallel": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-replicated" }, { target: "split-and-merge" }, { target: "names" }, { target: "trace" }, { target: "vllm-source" }, { target: "field-report" }, { target: "costs" }, { target: "agents" }, { target: "other-architectures" }, { target: "review-questions" }],
  },
  "moe-decode-kernel-roofline": {
    scenes: [{ target: "overview" }, { target: "roofline" }, { target: "kernel" }, { target: "runtime" }, { target: "mtp" }, { target: "measurement" }],
  },
  "multi-adapter-serving": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "batch-picture" }, { target: "why-three" }, { target: "names" }, { target: "request-trace" }, { target: "kernel-source" }, { target: "memory" }, { target: "loading" }, { target: "admission" }, { target: "prompt-tuning" }, { target: "cache-key" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "multimodal-serving-pipeline": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "image-tokens" }, { target: "kv-footprint" }, { target: "why-parts" }, { target: "names" }, { target: "trace" }, { target: "encoder-cache" }, { target: "encoder-budget" }, { target: "prefix-key" }, { target: "partial-hit" }, { target: "placement" }, { target: "engines" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "on-device-llm-constraints": {
    scenes: [{ target: "overview" }, { target: "bandwidth" }, { target: "cards" }, { target: "npu" }, { target: "heat" }, { target: "reading" }],
  },
  "onprem-k8s-inference-platform": {
    scenes: [{ target: "overview" }, { target: "control-plane" }, { target: "service-abstraction-gap" }, { target: "two-level-scheduling" }, { target: "group-replica" }, { target: "fixed-pool" }, { target: "platform-gate" }],
  },
  "own-vs-rent-inference-capacity": {
    scenes: [{ target: "overview" }, { target: "two-rentals" }, { target: "denominator" }, { target: "unit-mismatch" }, { target: "what-moves-it" }, { target: "boundary" }],
  },
  "qwen36-hybrid-architecture": {
    scenes: [{ target: "overview" }, { target: "attention-kv" }, { target: "deltanet-state" }],
  },
  "qwen36-hybrid-runtime": {
    scenes: [{ target: "overview" }, { target: "hybrid-runtime" }, { target: "prefix-transaction" }],
  },
  "qwen36-long-context-deployment": {
    scenes: [{ target: "overview" }, { target: "position-modal" }, { target: "memory-profile" }, { target: "release-check" }],
  },
  "qwen38-flash-next-architecture": {
    scenes: [{ target: "overview" }, { target: "qsa-index" }, { target: "gated-residual" }, { target: "ple-ngram" }, { target: "param-classes" }, { target: "request-state" }],
  },
  "realtime-world-model-serving": {
    scenes: [{ target: "overview" }, { target: "workload" }, { target: "steps" }, { target: "chunk" }, { target: "cache" }, { target: "context" }, { target: "memory" }, { target: "session" }, { target: "pipeline" }, { target: "robot" }, { target: "compare" }],
  },
  "region-agnostic-inference-routing": {
    scenes: [{ target: "overview" }, { target: "two-paths" }, { target: "six-choices" }, { target: "order-matters" }, { target: "commit-point" }, { target: "boundary" }],
  },
  "serving-architecture-matrix": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "why-columns" }, { target: "names-and-rules" }, { target: "node-case" }, { target: "limits" }],
  },
  "sglang-runtime-anatomy": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "request-trace" }, { target: "kv-pool" }, { target: "admission-source" }, { target: "ratio-decay" }, { target: "retract" }, { target: "overlap-loop" }, { target: "overlap-edges" }, { target: "backends" }, { target: "paper-sglang-v04" }, { target: "boundary" }],
  },
  "sliding-window-kv-and-attention-sinks": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "ring-buffer" }, { target: "why-sink" }, { target: "names" }, { target: "trace" }, { target: "vllm-source" }, { target: "trt-source" }, { target: "streaming-llm" }, { target: "sink-variants" }, { target: "boundary" }, { target: "review-questions" }],
  },
  "speculation-length-adaptation": {
    scenes: [{ target: "overview" }, { target: "fixed-k-ledger" }, { target: "signal" }, { target: "per-request" }, { target: "batch-cap" }, { target: "other-controls" }, { target: "limits" }, { target: "verified-scope" }],
  },
  "speculative-decoding-variants": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "structure" }, { target: "why-components" }, { target: "names" }, { target: "request-trace" }, { target: "variants" }, { target: "layer-skip" }, { target: "mtp" }, { target: "suffix" }, { target: "cost" }, { target: "correctness" }, { target: "boundary" }],
  },
  "tensorrt-llm-kv-cache-and-kernels": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "picture" }, { target: "why" }, { target: "names" }, { target: "trace" }, { target: "reservation-source" }, { target: "pool-layout" }, { target: "reuse" }, { target: "retention" }, { target: "attention-op" }, { target: "xqa" }, { target: "shared-kernels" }],
  },
  "vllm-spec-decode": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "causal-stop" }, { target: "why-components" }, { target: "names" }, { target: "request-trace" }, { target: "distribution-proof" }, { target: "state-commit" }, { target: "acceptance-tail" }, { target: "serving-break-even" }, { target: "boundary" }],
  },
  "classification-metrics": {
    scenes: [{ target: "overview" }, { target: "proper-score" }, { target: "threshold" }, { target: "report" }],
  },
  "competition-baseline": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-baseline" }, { target: "why-coverage" }, { target: "baseline-terms" }, { target: "coverage" }, { target: "baseline-source" }, { target: "boundary" }],
  },
  "competition-workflow": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-contract" }, { target: "why-complete" }, { target: "evaluation-terms" }, { target: "target" }, { target: "source-availability" }, { target: "metric" }, { target: "roles" }, { target: "boundary" }],
  },
  "cosine-restart-scheduling": {
    scenes: [{ target: "overview" }, { target: "cosine-progress" }, { target: "restart-state" }, { target: "comparison-boundary" }],
  },
  "cross-validation": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-evaluation" }, { target: "why-unit" }, { target: "validation-terms" }, { target: "risk" }, { target: "paper-cv-foundation" }, { target: "split-family" }, { target: "boundary" }],
  },
  "data-augmentation": {
    scenes: [{ target: "overview" }, { target: "target-map" }, { target: "objective" }, { target: "boundary" }],
  },
  "dropout-regularization": {
    scenes: [{ target: "overview" }, { target: "mask" }, { target: "mode" }, { target: "boundary" }],
  },
  "early-stopping": {
    scenes: [{ target: "overview" }, { target: "state-machine" }, { target: "stop-and-restore" }, { target: "artifact" }],
  },
  "eda-workflow": {
    scenes: [{ target: "overview" }, { target: "distribution" }, { target: "correlation" }, { target: "missing" }, { target: "hypothesis" }],
  },
  "ensemble-methods": {
    scenes: [{ target: "overview" }, { target: "averaging" }, { target: "stacking" }, { target: "blending" }, { target: "practice" }],
  },
  "evaluation-metrics": {
    scenes: [{ target: "overview" }, { target: "action-cost" }, { target: "reducer" }, { target: "map" }],
  },
  "experiment-tracking": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-provenance" }, { target: "why-identity" }, { target: "tracking-terms" }, { target: "spec-attempt" }, { target: "artifact-reference" }, { target: "paper-mlflow-lifecycle" }, { target: "provenance-receipt" }, { target: "boundary" }],
  },
  "feature-engineering": {
    scenes: [{ target: "overview" }, { target: "numeric" }, { target: "categorical" }, { target: "interaction" }, { target: "aggregation" }, { target: "selection" }],
  },
  "fold-local-validation": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-state" }, { target: "why-fit" }, { target: "fold-terms" }, { target: "pipeline" }, { target: "paper-fold-local" }, { target: "manifest" }, { target: "boundary" }],
  },
  "hyperparameter-tuning": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-study" }, { target: "why-contract" }, { target: "tuning-terms" }, { target: "selection-contract" }, { target: "trial-budget" }, { target: "paper-random-search" }, { target: "outer-evaluation" }, { target: "boundary" }],
  },
  "imbalanced-data": {
    scenes: [{ target: "overview" }, { target: "prevalence-baseline" }, { target: "three-layers" }],
  },
  "label-smoothing": {
    scenes: [{ target: "problem" }, { target: "target" }, { target: "loss" }, { target: "composition" }],
  },
  "learning-curve-tracking": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-observation" }, { target: "why-axes" }, { target: "curve-terms" }, { target: "progress-coordinate" }, { target: "comparison-boundary" }, { target: "standard-wandb-tracking" }, { target: "logging-receipt" }, { target: "boundary" }],
  },
  "lr-decay-policies": {
    scenes: [{ target: "overview" }, { target: "open-loop" }, { target: "metric-trigger" }, { target: "selection-boundary" }],
  },
  "lr-scheduling": {
    scenes: [{ target: "overview" }, { target: "update-clock" }, { target: "schedule-function" }, { target: "resume-boundary" }],
  },
  "model-artifact-registry": {
    scenes: [{ target: "overview" }, { target: "store-integrity" }, { target: "alias-promotion" }, { target: "deployment-parity" }, { target: "failure-paths" }],
  },
  "one-cycle-scheduling": {
    scenes: [{ target: "overview" }, { target: "range-test" }, { target: "one-cycle" }, { target: "release-boundary" }],
  },
  "oof-risk-estimation": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-oof" }, { target: "why-weight" }, { target: "oof-terms" }, { target: "pooling" }, { target: "paper-cv-estimand" }, { target: "estimand" }, { target: "boundary" }],
  },
  "regression-metrics": {
    scenes: [{ target: "overview" }, { target: "residual-penalty" }, { target: "bayes-act" }, { target: "interval" }],
  },
  "regularization-practice": {
    scenes: [{ target: "overview" }, { target: "gap" }, { target: "audit" }, { target: "ablation" }],
  },
  "reproducible-ml-execution": {
    scenes: [{ target: "overview" }, { target: "equivalence-level" }, { target: "seed-tree" }, { target: "clean-room" }],
  },
  "search-space-design": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-space" }, { target: "why-scale" }, { target: "space-terms" }, { target: "scale" }, { target: "conditional-space" }, { target: "paper-optuna-space" }, { target: "versioning" }, { target: "boundary" }],
  },
  "training-pipeline": {
    scenes: [{ target: "overview" }, { target: "dataset" }, { target: "loop" }, { target: "checkpoint" }, { target: "logging" }],
  },
  "transfer-learning-practice": {
    scenes: [{ target: "overview" }, { target: "freezing" }, { target: "lr-strategy" }, { target: "feature-vs-finetune" }, { target: "domain-shift" }],
  },
  "warmup-scheduling": {
    scenes: [{ target: "overview" }, { target: "composition" }, { target: "update-magnitude" }, { target: "failure-boundary" }],
  },
  "weight-decay": {
    scenes: [{ target: "overview" }, { target: "sgd-equivalence" }, { target: "adamw" }, { target: "parameter-groups" }],
  },
  "bi-encoder-retrieval": {
    scenes: [{ target: "overview" }, { target: "offline-index" }, { target: "candidate" }, { target: "reranking" }],
  },
  "contrastive-learning": {
    scenes: [{ target: "overview" }, { target: "pair-contract" }, { target: "projection" }, { target: "release" }, { target: "return-map" }],
  },
  "domain-finetuning": {
    scenes: [{ target: "overview" }, { target: "diagnose" }, { target: "state-boundary" }, { target: "candidates" }, { target: "failure" }, { target: "branches" }, { target: "evidence" }, { target: "review" }],
  },
  "embedding-evaluation": {
    scenes: [{ target: "overview" }, { target: "labels" }, { target: "metrics" }, { target: "release" }],
  },
  "gradient-boosting": {
    scenes: [{ target: "overview" }, { target: "functional-gradient" }, { target: "shrinkage" }, { target: "comparison" }],
  },
  "image-backbone-scaling": {
    scenes: [{ target: "overview" }, { target: "resolution-cost" }, { target: "compound-scaling" }, { target: "budget-comparison" }],
  },
  "image-classification-pipeline": {
    scenes: [{ target: "overview" }, { target: "identity" }, { target: "baseline" }, { target: "release" }],
  },
  "image-probability-decisions": {
    scenes: [{ target: "overview" }, { target: "temperature" }, { target: "aggregation" }, { target: "action" }, { target: "evidence-boundary" }, { target: "self-check" }],
  },
  "image-training-stages": {
    scenes: [{ target: "overview" }, { target: "resolution-stage" }, { target: "pseudo-label" }, { target: "release" }],
  },
  "lightgbm-efficient-trees": {
    scenes: [{ target: "problem" }, { target: "bundling" }, { target: "leaf-growth" }, { target: "evidence" }],
  },
  "llm-application-caching": {
    scenes: [{ target: "problem" }, { target: "cache-taxonomy" }, { target: "semantic-threshold" }, { target: "cache-key-ttl-staleness" }, { target: "hit-miss-rate" }, { target: "warming-eviction" }],
  },
  "llm-gateway-and-model-routing": {
    scenes: [{ target: "problem" }, { target: "gateway-unified-api" }, { target: "routing-policy-taxonomy" }, { target: "model-cascade" }, { target: "fallback-model" }],
  },
  "llm-monitoring-observability-and-drift": {
    scenes: [{ target: "problem" }, { target: "monitoring-layers" }, { target: "drift-taxonomy" }, { target: "trace-tree" }, { target: "token-latency-breakdown" }, { target: "gpu-queue-monitoring" }, { target: "error-sampling-debugging" }],
  },
  "lora-finetuning": {
    scenes: [{ target: "overview" }, { target: "lora" }, { target: "qlora" }],
  },
  "lora-training-and-release": {
    scenes: [{ target: "overview" }, { target: "data" }, { target: "practice" }],
  },
  "rag-context-assembly-and-evaluation": {
    scenes: [{ target: "problem" }, { target: "context-assembly" }, { target: "metrics" }, { target: "failure-attribution" }, { target: "ablation-oracle" }, { target: "official-basis" }],
  },
  "rag-ingestion-and-chunking": {
    scenes: [{ target: "problem" }, { target: "parsing" }, { target: "chunking" }, { target: "semantic-chunking" }, { target: "contextual-retrieval" }, { target: "pipeline" }, { target: "official-basis" }],
  },
  "rag-pipeline": {
    scenes: [{ target: "overview" }, { target: "chunking" }, { target: "embedding" }, { target: "retrieval" }, { target: "generation" }, { target: "evaluation" }],
  },
  "rate-limiting-and-reliability-patterns": {
    scenes: [{ target: "problem" }, { target: "retry-backoff" }, { target: "circuit-breaker-health-check" }, { target: "rate-limiting-algorithms" }, { target: "token-reservation" }, { target: "load-shedding-and-admission" }, { target: "graceful-degradation-and-failover" }],
  },
  "retrieval-ranking-funnel": {
    scenes: [{ target: "retrieval" }, { target: "hybrid-depth" }, { target: "late-interaction" }, { target: "ranking-evaluation" }],
  },
  "sentence-embeddings": {
    scenes: [{ target: "overview" }, { target: "pooling" }, { target: "relation" }, { target: "similarity" }],
  },
  "tabular-deep-learning": {
    scenes: [{ target: "overview" }, { target: "tabnet" }, { target: "ft-transformer" }, { target: "when-dl-wins" }],
  },
  "vector-search-and-ann-indexes": {
    scenes: [{ target: "overview" }, { target: "problem" }, { target: "dense-retrieval-embedding-space" }, { target: "exact-vs-approximate-nn" }, { target: "vector-database-and-index" }, { target: "embedding-normalization-and-metric" }, { target: "evidence" }, { target: "failure-boundary" }],
  },
  "vision-backbone-selection": {
    scenes: [{ target: "overview" }, { target: "objective-axes" }, { target: "task-mapping" }, { target: "measure-first" }, { target: "cost-and-switch" }, { target: "decision-gate" }],
  },
  "vision-transformer": {
    scenes: [{ target: "overview" }, { target: "patch-embedding" }, { target: "architecture" }, { target: "boundary" }],
  },
  "xgboost-tree-objective": {
    scenes: [{ target: "leaf-objective" }, { target: "split-gain" }, { target: "histogram" }, { target: "evidence" }],
  },
  "adapter-export-and-serving": {
    scenes: [{ target: "overview" }, { target: "choose" }, { target: "adapter-files" }, { target: "merge" }, { target: "gguf" }, { target: "engines" }, { target: "verify" }, { target: "versions" }, { target: "retrain" }],
  },
  "base-model-selection": {
    scenes: [{ target: "overview" }, { target: "funnel" }, { target: "license-read" }, { target: "derivative" }, { target: "fit" }, { target: "korean" }, { target: "model-card" }, { target: "template" }, { target: "final-compare" }, { target: "sources-check" }],
  },
  "chat-format-and-loss-masking": {
    scenes: [{ target: "overview" }, { target: "file-line" }, { target: "template" }, { target: "read-back" }, { target: "mistakes" }, { target: "loss" }, { target: "multi-turn" }, { target: "checklist" }, { target: "sources-check" }],
  },
  "embedding-finetuning-walkthrough": {
    scenes: [{ target: "overview" }, { target: "base-eval" }, { target: "synth" }, { target: "split" }, { target: "easy" }, { target: "mine" }, { target: "train" }, { target: "judge" }, { target: "index" }],
  },
  "encoder-classifier-finetuning": {
    scenes: [{ target: "overview" }, { target: "data" }, { target: "baseline" }, { target: "encoder" }, { target: "run" }, { target: "curve" }, { target: "fewshot" }, { target: "judge" }, { target: "wins" }],
  },
  "finetune-evaluation-and-acceptance": {
    scenes: [{ target: "overview" }, { target: "criteria" }, { target: "ladder" }, { target: "interval" }, { target: "paired" }, { target: "regression" }, { target: "forgetting" }, { target: "leakage" }, { target: "judge" }, { target: "serving" }],
  },
  "finetuning-data-sourcing": {
    scenes: [{ target: "overview" }, { target: "shapes" }, { target: "funnel" }, { target: "origins" }, { target: "seed" }, { target: "ledger" }, { target: "counts" }, { target: "curve" }, { target: "sources-check" }],
  },
  "finetuning-run-guide": {
    scenes: [{ target: "overview" }, { target: "estimate" }, { target: "order" }, { target: "tools" }, { target: "config" }, { target: "start-values" }, { target: "steps" }, { target: "log" }, { target: "failures" }],
  },
  "grounded-qa-lora-walkthrough": {
    scenes: [{ target: "overview" }, { target: "goal" }, { target: "funnel" }, { target: "line" }, { target: "precheck" }, { target: "run" }, { target: "eval" }, { target: "read" }],
  },
  "korean-text-preprocessing": {
    scenes: [{ target: "overview" }, { target: "nfc" }, { target: "compat" }, { target: "clean" }, { target: "serving" }, { target: "lang" }, { target: "table" }, { target: "morph" }, { target: "parsing" }, { target: "sources-check" }],
  },
  "late-order-ontology-walkthrough": {
    scenes: [{ target: "overview" }, { target: "decision" }, { target: "model" }, { target: "source-tables" }, { target: "hand" }, { target: "actions" }, { target: "notations" }, { target: "change" }, { target: "left-out" }, { target: "sources-check" }],
  },
  "model-adaptation-project-map": {
    scenes: [{ target: "overview" }, { target: "shortfall" }, { target: "fork" }, { target: "materials" }, { target: "lap" }, { target: "time" }, { target: "map" }, { target: "sources-check" }],
  },
  "ontology-actions-writeback-permissions": {
    scenes: [{ target: "overview" }, { target: "parts" }, { target: "unit" }, { target: "routes" }, { target: "order" }, { target: "merge" }, { target: "permissions" }, { target: "approval" }, { target: "reconcile" }, { target: "sources-check" }],
  },
  "ontology-as-agent-tools": {
    scenes: [{ target: "overview" }, { target: "sql-fails" }, { target: "tools" }, { target: "naming" }, { target: "permissions" }, { target: "propose" }, { target: "mcp" }, { target: "numbers" }, { target: "eval" }, { target: "sources-check" }],
  },
  "ontology-design-from-decisions": {
    scenes: [{ target: "overview" }, { target: "decision" }, { target: "questions" }, { target: "entities" }, { target: "shapes" }, { target: "links" }, { target: "naming" }, { target: "drill" }, { target: "sources-check" }],
  },
  "ontology-four-traditions": {
    scenes: [{ target: "overview" }, { target: "four-writings" }, { target: "triples" }, { target: "property-graph" }, { target: "ops-object" }, { target: "metric-layer" }, { target: "compare" }, { target: "lock-in" }, { target: "sources-check" }],
  },
  "ontology-identifiers-time-history": {
    scenes: [{ target: "overview" }, { target: "primary-key" }, { target: "surrogate" }, { target: "crosswalk" }, { target: "units" }, { target: "two-axes" }, { target: "history" }, { target: "derived" }, { target: "key-change" }, { target: "sources-check" }],
  },
  "source-tables-to-objects-entity-resolution": {
    scenes: [{ target: "overview" }, { target: "origins" }, { target: "pipeline" }, { target: "normalize" }, { target: "blocking" }, { target: "fellegi-sunter" }, { target: "cluster" }, { target: "threshold" }, { target: "llm" }, { target: "gate" }, { target: "incremental" }, { target: "wrong" }, { target: "sources-check" }],
  },
  "synthetic-training-data-recipes": {
    scenes: [{ target: "overview" }, { target: "routes" }, { target: "doc-to-qa" }, { target: "seed-expand" }, { target: "machine-filter" }, { target: "sample-review" }, { target: "stack" }, { target: "output-terms" }, { target: "record" }, { target: "sources-check" }],
  },
  "tokenizer-adaptation-practice": {
    scenes: [{ target: "overview" }, { target: "count" }, { target: "read" }, { target: "roundtrip" }, { target: "add" }, { target: "init" }, { target: "not-add" }, { target: "build" }, { target: "swap" }, { target: "versions" }, { target: "sources-check" }],
  },
  "training-data-quality-gates": {
    scenes: [{ target: "overview" }, { target: "labels" }, { target: "split" }, { target: "dedup" }, { target: "pii" }, { target: "distribution" }, { target: "funnel" }, { target: "data-card" }, { target: "sources-check" }],
  },
  "block-scaled-fp4-formats": {
    scenes: [{ target: "overview" }, { target: "why-scale" }, { target: "hand-quantize" }, { target: "bits" }, { target: "names" }, { target: "block-size" }, { target: "kv" }, { target: "practice" }, { target: "hardware" }, { target: "limits" }],
  },
  "compression-pipeline": {
    scenes: [{ target: "overview" }, { target: "budget" }, { target: "order" }, { target: "benchmark" }],
  },
  "dezero-advanced": {
    scenes: [{ target: "overview" }, { target: "rnn-vs-lstm" }, { target: "lstm" }, { target: "normalization" }, { target: "dropout-embedding" }],
  },
  "dezero-autodiff": {
    scenes: [{ target: "overview" }, { target: "forward" }, { target: "backward" }, { target: "higher-order" }, { target: "memory" }],
  },
  "dezero-nn": {
    scenes: [{ target: "overview" }, { target: "linear" }, { target: "activation" }, { target: "optimizer" }, { target: "training" }],
  },
  "field-data-discovery-and-access": {
    scenes: [{ target: "overview" }, { target: "grain" }, { target: "keys" }, { target: "columns" }, { target: "five" }, { target: "trust" }, { target: "access" }, { target: "least" }, { target: "mask" }, { target: "limits" }, { target: "sources-check" }],
  },
  "field-project-twelve-weeks": {
    scenes: [{ target: "overview" }, { target: "before" }, { target: "access" }, { target: "first-data" }, { target: "exceptions" }, { target: "pilot" }, { target: "permissions" }, { target: "scope" }, { target: "handoff" }, { target: "week-table" }, { target: "disagreements" }, { target: "critique" }, { target: "sources-check" }],
  },
  "forward-deployed-engineering-role": {
    scenes: [{ target: "overview" }, { target: "origin" }, { target: "duties" }, { target: "neighbors" }, { target: "pair" }, { target: "road" }, { target: "why-now" }, { target: "numbers" }, { target: "critique" }, { target: "sources-check" }],
  },
  "forward-deployed-field-cases": {
    scenes: [{ target: "overview" }, { target: "requests" }, { target: "access" }, { target: "real-data" }, { target: "objectors" }, { target: "eighty-percent" }, { target: "read-logs" }, { target: "production" }, { target: "product-loop" }, { target: "bad-ends" }, { target: "exit" }, { target: "week" }, { target: "patterns" }, { target: "sources-check" }],
  },
  "knowledge-distillation": {
    scenes: [{ target: "overview" }, { target: "soft-target" }, { target: "hard-soft-loss" }, { target: "feature-alignment" }, { target: "distillation-scope" }, { target: "release-gate" }, { target: "review" }],
  },
  "pruning": {
    scenes: [{ target: "overview" }, { target: "mask-shape" }, { target: "removal-unit" }, { target: "handoff" }],
  },
  "ptq-calibration": {
    scenes: [{ target: "overview" }, { target: "quantization-axes" }, { target: "scale-granularity" }, { target: "dynamic-static-outliers" }, { target: "coverage" }, { target: "release" }],
  },
  "quantization": {
    scenes: [{ target: "overview" }, { target: "affine-map" }, { target: "error-shape" }, { target: "format-boundary" }],
  },
  "quantized-model-deployment": {
    scenes: [{ target: "overview" }, { target: "weight-budget" }, { target: "resident-ledger" }, { target: "runtime-release" }],
  },
  "weight-only-quantization": {
    scenes: [{ target: "overview" }, { target: "output-reconstruction" }, { target: "gptq-awq" }, { target: "artifact-boundary" }],
  },
  "augmentation-evaluation": {
    scenes: [{ target: "overview" }, { target: "clean-robust" }, { target: "tta" }, { target: "release" }],
  },
  "cost-sensitive-thresholding": {
    scenes: [{ target: "overview" }, { target: "expected-cost" }, { target: "capacity-policy" }, { target: "release-receipt" }],
  },
  "image-augmentation-transforms": {
    scenes: [{ target: "overview" }, { target: "visibility" }, { target: "photometric" }, { target: "normalization" }],
  },
  "imbalance-loss-weighting": {
    scenes: [{ target: "overview" }, { target: "class-weight" }, { target: "focal-modulation" }, { target: "noise-boundary" }],
  },
  "imbalance-resampling": {
    scenes: [{ target: "overview" }, { target: "fold-local" }, { target: "smote-geometry" }, { target: "release-boundary" }],
  },
  "imbalanced-classification-evaluation": {
    scenes: [{ target: "overview" }, { target: "confusion-matrix" }, { target: "prevalence-shift" }, { target: "calibration" }, { target: "report" }],
  },
  "mixup-cutmix": {
    scenes: [{ target: "overview" }, { target: "mixup" }, { target: "cutmix" }, { target: "mosaic" }],
  },
  "tabular-data-synthesis": {
    scenes: [{ target: "overview" }, { target: "constraints" }, { target: "split-local" }, { target: "audit" }],
  },
  "competition-submission-control": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-submission" }, { target: "why-log" }, { target: "submission-terms" }, { target: "feedback" }, { target: "paper-submission-control" }, { target: "manifest" }, { target: "boundary" }],
  },
  "grouped-validation": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-groups" }, { target: "why-groups" }, { target: "group-terms" }, { target: "disjoint" }, { target: "evidence" }, { target: "paper-group-split" }, { target: "boundary" }],
  },
  "metric-selection-protocol": {
    scenes: [{ target: "overview" }, { target: "information-boundary" }, { target: "guardrails" }, { target: "receipt" }],
  },
  "model-selection-bias": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-selection" }, { target: "why-fresh" }, { target: "selection-terms" }, { target: "maximum" }, { target: "paper-model-selection-bias" }, { target: "boundary" }],
  },
  "paired-experiment-design": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-pair" }, { target: "why-one-change" }, { target: "experiment-terms" }, { target: "paired-delta" }, { target: "paired-source" }, { target: "boundary" }],
  },
  "prediction-time-feature-availability": {
    scenes: [{ target: "overview" }, { target: "lineage" }, { target: "fixture" }, { target: "boundary" }],
  },
  "ranking-metrics": {
    scenes: [{ target: "overview" }, { target: "judgment-boundary" }, { target: "ndcg" }, { target: "query-population" }],
  },
  "validation-feedback-audit": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-comparison" }, { target: "why-parity" }, { target: "feedback-terms" }, { target: "agreement" }, { target: "paper-validation-feedback" }, { target: "adaptation" }, { target: "boundary" }],
  },
  "walk-forward-validation": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-time" }, { target: "why-arrival" }, { target: "time-terms" }, { target: "labels" }, { target: "paper-walk-forward" }, { target: "gap-purge" }, { target: "boundary" }],
  },
  "adaptive-hyperparameter-search": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-history" }, { target: "why-state" }, { target: "search-terms" }, { target: "proposal-loop" }, { target: "tpe" }, { target: "paper-tpe" }, { target: "paper-optuna" }, { target: "parallel-boundary" }],
  },
  "catboost-ordered-learning": {
    scenes: [{ target: "overview" }, { target: "prefix-gradient" }, { target: "symmetric-tree" }, { target: "evidence" }],
  },
  "ecod": {
    scenes: [{ target: "overview" }, { target: "algorithm" }, { target: "implementation" }, { target: "comparison" }],
  },
  "multi-fidelity-pruning": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-rungs" }, { target: "why-coordinate" }, { target: "pruning-terms" }, { target: "successive-halving" }, { target: "resource-accounting" }, { target: "paper-hyperband" }, { target: "false-prune-audit" }, { target: "boundary" }],
  },
  "multi-objective-hpo": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "inside-objectives" }, { target: "why-separate" }, { target: "pareto-terms" }, { target: "dominance" }, { target: "paper-multiobjective-optuna" }, { target: "uncertainty" }, { target: "tolerance-boundary" }, { target: "selection-receipt" }],
  },
  "sequence-modeling-tabular": {
    scenes: [{ target: "overview" }, { target: "encoding" }, { target: "aggregation" }, { target: "transformer" }],
  },
  "time-features": {
    scenes: [{ target: "overview" }, { target: "lag" }, { target: "rolling" }, { target: "cyclic" }, { target: "leakage" }],
  },
  "dinov3-self-supervised-backbone": {
    scenes: [{ target: "overview" }, { target: "two-objectives" }, { target: "dense-collapse" }, { target: "gram-anchoring" }, { target: "post-hoc" }, { target: "use-boundary" }],
  },
  "multiview-fusion": {
    scenes: [{ target: "overview" }, { target: "early-fusion" }, { target: "late-fusion" }, { target: "attention-fusion" }],
  },
  "video-clip-sampling": {
    scenes: [{ target: "overview" }, { target: "coverage" }, { target: "algorithm" }, { target: "sampling" }, { target: "replay" }, { target: "return-map" }],
  },
  "video-convolution-architectures": {
    scenes: [{ target: "overview" }, { target: "receptive-span" }, { target: "i3d" }, { target: "r2plus1d" }, { target: "slowfast" }, { target: "return-map" }],
  },
  "video-transformers": {
    scenes: [{ target: "overview" }, { target: "tubelets" }, { target: "attention-cost" }, { target: "masked-pretraining" }, { target: "return-map" }],
  },
  "video-understanding": {
    scenes: [{ target: "overview" }, { target: "timestamps" }, { target: "duration" }, { target: "sampling-rate" }, { target: "aliasing" }, { target: "return-map" }],
  },
  "deepfake-dataset-governance": {
    scenes: [{ target: "overview" }, { target: "provenance" }, { target: "coverage" }, { target: "release" }],
  },
  "deepfake-detection": {
    scenes: [{ target: "overview" }, { target: "source-groups" }, { target: "domain-risk" }, { target: "release" }],
  },
  "deepfake-frequency-evidence": {
    scenes: [{ target: "overview" }, { target: "spectrum" }, { target: "corruption" }, { target: "joint-error" }],
  },
  "deepfake-preprocessing-lineage": {
    scenes: [{ target: "overview" }, { target: "detection-track" }, { target: "coverage" }, { target: "lineage" }],
  },
  "deepfake-video-decisions": {
    scenes: [{ target: "overview" }, { target: "aggregation" }, { target: "parity" }, { target: "release" }],
  },
  "continued-pretraining": {
    scenes: [{ target: "overview" }, { target: "corpus-mixture" }, { target: "comparable-perplexity" }, { target: "forgetting-release" }, { target: "review" }],
  },
  "contrastive-evaluation": {
    scenes: [{ target: "overview" }, { target: "baseline" }, { target: "pair-audit" }, { target: "downstream" }, { target: "failure-recovery" }, { target: "decision" }],
  },
  "domain-data-governance": {
    scenes: [{ target: "overview" }, { target: "group-time-split" }, { target: "rights-lineage" }, { target: "coverage-release" }, { target: "self-check" }],
  },
  "domain-task-finetuning": {
    scenes: [{ target: "overview" }, { target: "demonstration" }, { target: "response-loss" }, { target: "update-scope" }, { target: "behavior-release" }, { target: "self-check" }],
  },
  "embedding-model-fine-tuning": {
    scenes: [{ target: "problem" }, { target: "objective" }, { target: "architecture" }, { target: "compression" }, { target: "domain-adaptation" }, { target: "evidence" }],
  },
  "lexical-retrieval-bm25-inverted-index": {
    scenes: [{ target: "overview" }, { target: "analyzer-output" }, { target: "tf-idf" }, { target: "inverted-index-posting-list" }, { target: "bm25-saturation-and-length-norm" }, { target: "lucene-source" }, { target: "failure-boundary" }, { target: "evidence" }],
  },
  "simclr-infonce": {
    scenes: [{ target: "overview" }, { target: "batch" }, { target: "objective" }, { target: "temperature" }, { target: "return-map" }],
  },
  "supervised-contrastive-learning": {
    scenes: [{ target: "overview" }, { target: "positive-set" }, { target: "objective" }, { target: "log-placement" }, { target: "boundaries" }, { target: "return-map" }],
  },
  "triplet-metric-learning": {
    scenes: [{ target: "overview" }, { target: "geometry" }, { target: "margin" }, { target: "mining" }, { target: "return-map" }],
  },
  "document-parsing-and-table-extraction": {
    scenes: [{ target: "problem" }, { target: "layout-and-order" }, { target: "ocr" }, { target: "table-structure" }, { target: "table-normalization" }, { target: "metadata-and-chunking" }],
  },
  "embedding-serving-contract": {
    scenes: [{ target: "overview" }, { target: "serialization" }, { target: "truncation" }, { target: "index-artifact" }, { target: "qdrant-search-quality" }, { target: "search-latency" }, { target: "index-rollout" }],
  },
  "graphrag-community-and-multihop-search": {
    scenes: [{ target: "problem" }, { target: "index" }, { target: "community" }, { target: "search-modes" }, { target: "local-search" }, { target: "global-and-drift" }, { target: "multihop" }, { target: "evidence" }],
  },
  "image-embedding-pipeline": {
    scenes: [{ target: "overview" }, { target: "preprocessing" }, { target: "pooling" }, { target: "similarity" }, { target: "pipeline-contract" }, { target: "evaluation" }],
  },
  "image-text-contrastive-pretraining": {
    scenes: [{ target: "overview" }, { target: "softmax-loss" }, { target: "sigmoid-loss" }, { target: "batch-and-negatives" }, { target: "zero-shot" }, { target: "boundary" }],
  },
  "knowledge-graph-construction": {
    scenes: [{ target: "problem" }, { target: "extraction" }, { target: "schema-guided-extraction" }, { target: "dedup" }, { target: "property-graph" }, { target: "validation" }, { target: "pipeline" }, { target: "graph-traversal" }, { target: "review" }, { target: "evidence" }],
  },
  "query-transformation-and-adaptive-retrieval": {
    scenes: [{ target: "multi-query" }, { target: "hyde" }, { target: "step-back" }, { target: "adaptive-loop" }, { target: "self-rag-crag" }],
  },
  "reranker-finetuning": {
    scenes: [{ target: "overview" }, { target: "data" }, { target: "negatives" }, { target: "loss" }, { target: "judge" }, { target: "latency" }],
  },
  "retrieval-embedding-distillation-pipeline": {
    scenes: [{ target: "overview" }, { target: "data" }, { target: "query-generation" }, { target: "hard-negatives" }, { target: "distillation" }, { target: "ablation" }, { target: "evaluation" }],
  },
  "context-provenance-freshness": {
    scenes: [{ target: "overview" }, { target: "fragment-shape" }, { target: "conflict" }, { target: "release" }],
  },
  "continual-learning-foundations": {
    scenes: [{ target: "learning-modes" }, { target: "stability-plasticity" }, { target: "strategies" }, { target: "adaptation" }, { target: "cadence-freshness" }],
  },
  "fine-tuning-tradeoffs-forgetting-and-merging": {
    scenes: [{ target: "goal-taxonomy" }, { target: "data-tradeoff" }, { target: "forgetting" }, { target: "mitigation" }, { target: "merging" }, { target: "checkpoint-ablation" }],
  },
  "laya-system1-decision-model": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "sequence" }, { target: "why-markers" }, { target: "names" }, { target: "trace" }, { target: "model-source" }, { target: "rlcd" }, { target: "calibration" }, { target: "router" }, { target: "benchmarks" }, { target: "boundary" }, { target: "review" }],
  },
  "prompt-engineering": {
    scenes: [{ target: "overview" }, { target: "instruction-following" }, { target: "instruction-evidence" }, { target: "prompt-layer" }, { target: "anti-patterns" }, { target: "prompt-sensitivity" }, { target: "prompt-versioning" }],
  },
  "prompt-few-shot": {
    scenes: [{ target: "overview" }, { target: "prompt-roles" }, { target: "prompt-template" }, { target: "few-shot" }, { target: "example-selection" }, { target: "example-order" }, { target: "example-cost" }],
  },
  "xml-prompting": {
    scenes: [{ target: "overview" }, { target: "basic-tags" }, { target: "advanced-tags" }, { target: "parsing" }, { target: "best-practices" }],
  },
  "lora-variants-and-settings": {
    scenes: [{ target: "overview" }, { target: "scale" }, { target: "lrplus" }, { target: "direction" }, { target: "init" }, { target: "choose" }],
  },
  "model-and-data-licensing": {
    scenes: [{ target: "overview" }, { target: "three" }, { target: "model-output" }, { target: "plan" }, { target: "data" }, { target: "api-terms" }, { target: "privacy" }, { target: "card" }],
  },
  "ontology-schema-evolution-and-failures": {
    scenes: [{ target: "overview" }, { target: "kinds" }, { target: "notations" }, { target: "tools" }, { target: "regress" }, { target: "backfill" }, { target: "extend" }, { target: "twelve" }, { target: "critique" }, { target: "sources-check" }],
  },
  "owl-inference-shacl-validation-sparql": {
    scenes: [{ target: "overview" }, { target: "triples" }, { target: "domain" }, { target: "open-world" }, { target: "fit" }, { target: "shacl" }, { target: "sparql" }, { target: "quantity" }, { target: "order" }, { target: "vocab" }, { target: "sources-check" }],
  },
  "response-distillation-practice": {
    scenes: [{ target: "overview" }, { target: "kinds" }, { target: "steps" }, { target: "disagree" }, { target: "rationale" }, { target: "human-eval" }, { target: "terms" }, { target: "wins" }, { target: "sources-check" }],
  },
  "on-policy-distillation": {
    scenes: [{ target: "overview" }, { target: "state-mismatch" }, { target: "teacher-feedback" }, { target: "multi-teacher" }, { target: "motif-mopd-case" }, { target: "release-gate" }],
  },
  "one-shot-llm-pruning": {
    scenes: [{ target: "overview" }, { target: "calibration" }, { target: "reconstruction" }],
  },
  "pruning-recovery-deployment": {
    scenes: [{ target: "overview" }, { target: "state-ownership" }, { target: "mask-invariant" }, { target: "runtime-receipt" }, { target: "release" }, { target: "rollback" }],
  },
  "quantization-aware-training": {
    scenes: [{ target: "overview" }, { target: "fake-quant" }, { target: "ste" }, { target: "release" }],
  },
  "quantization-formats-and-granularity": {
    scenes: [{ target: "overview" }, { target: "integer-formats" }, { target: "floating-point-formats" }, { target: "extreme-low-bit" }, { target: "zero-point-symmetry" }, { target: "granularity" }],
  },
  "self-distillation": {
    scenes: [{ target: "overview" }, { target: "generation-contract" }, { target: "inheritance-audit" }, { target: "stop-gate" }],
  },
  "sequence-distillation": {
    scenes: [{ target: "overview" }, { target: "sequence-loss" }, { target: "provenance" }, { target: "coverage-release" }],
  },
  "smoothquant-activation-smoothing": {
    scenes: [{ target: "overview" }, { target: "black-box" }, { target: "small-case" }, { target: "picture" }, { target: "why-outer-axis" }, { target: "names" }, { target: "trace" }, { target: "source-smooth" }, { target: "source-calibration" }, { target: "engines" }, { target: "paper-smoothquant" }, { target: "boundary" }, { target: "review" }],
  },
  "structured-pruning": {
    scenes: [{ target: "overview" }, { target: "compression-taxonomy" }, { target: "shape-propagation" }, { target: "nm-pattern" }, { target: "pruning-granularity" }, { target: "sparse-kernel-execution" }],
  },
  "sub-4bit-quantization": {
    scenes: [{ target: "overview" }, { target: "bytes" }, { target: "grid" }, { target: "cliff" }, { target: "native" }, { target: "hardware" }, { target: "small-models" }, { target: "limits" }],
  },
  "unstructured-pruning": {
    scenes: [{ target: "overview" }, { target: "storage-break-even" }, { target: "movement-score" }],
  },
};
