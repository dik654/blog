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
};
