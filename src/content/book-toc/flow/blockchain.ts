import { flowKey, type BookFlowEntry } from "./types.ts";
import { BC_BLOCKCHAIN } from "./blockchain/blockchain.shorts.ts";
import { BC_AGREE } from "./blockchain/agree.shorts.ts";
import { BC_COPIES } from "./blockchain/copies.shorts.ts";
import { BC_REPEAT_ORDER } from "./blockchain/repeat-order.shorts.ts";
import { BC_PICK_HISTORY } from "./blockchain/pick-history.shorts.ts";
import { BC_DECIDE } from "./blockchain/decide.shorts.ts";
import { BC_CHANGE_LEADER } from "./blockchain/change-leader.shorts.ts";
import { BC_PARALLEL_ORDER } from "./blockchain/parallel-order.shorts.ts";
import { BC_STALLED_ORDER } from "./blockchain/stalled-order.shorts.ts";
import { BC_SHARED_NODE } from "./blockchain/shared-node.shorts.ts";
import { BC_CARRY_BLOCK } from "./blockchain/carry-block.shorts.ts";
import { BC_KEEP_VOTE } from "./blockchain/keep-vote.shorts.ts";
import { BC_ETHEREUM } from "./blockchain/ethereum.shorts.ts";
import { BC_EXECUTION } from "./blockchain/execution.shorts.ts";
import { BC_EVM_RESULT } from "./blockchain/evm-result.shorts.ts";
import { BC_ACCOUNT_CHANGE } from "./blockchain/account-change.shorts.ts";
import { BC_REMOTE_VIEW } from "./blockchain/remote-view.shorts.ts";
import { BC_ROLLUP_ENTRY } from "./blockchain/rollup-entry.shorts.ts";
import { BC_LIGHT_START } from "./blockchain/light-start.shorts.ts";
import { BC_LIGHT_ANSWER } from "./blockchain/light-answer.shorts.ts";
import { BC_FRONT_SOURCE } from "./blockchain/front-source.shorts.ts";
import { BC_VERIFY_MESSAGE } from "./blockchain/verify-message.shorts.ts";
import { BC_NAMED_VALUES } from "./blockchain/named-values.shorts.ts";
import { BC_PROOF_RECORD } from "./blockchain/proof-record.shorts.ts";
import { BC_RETH } from "./blockchain/reth.shorts.ts";
import { BC_RETH_START } from "./blockchain/reth-start.shorts.ts";
import { BC_RETH_BOOT } from "./blockchain/reth-boot.shorts.ts";
import { BC_RETH_PAGES } from "./blockchain/reth-pages.shorts.ts";
import { BC_RETH_DURABLE } from "./blockchain/reth-durable.shorts.ts";
import { BC_RETH_RUN } from "./blockchain/reth-run.shorts.ts";
import { BC_RETH_STATE } from "./blockchain/reth-state.shorts.ts";
import { BC_RETH_STAGES } from "./blockchain/reth-stages.shorts.ts";
import { BC_RETH_PRICE } from "./blockchain/reth-price.shorts.ts";
import { BC_RETH_TRAFFIC } from "./blockchain/reth-traffic.shorts.ts";
import { BC_RETH_ARRIVALS } from "./blockchain/reth-arrivals.shorts.ts";
import { BC_RETH_BLOB } from "./blockchain/reth-blob.shorts.ts";
import { BC_RETH_CANDIDATE } from "./blockchain/reth-candidate.shorts.ts";
import { BC_RETH_OUTPUT } from "./blockchain/reth-output.shorts.ts";
import { BC_PRYSM } from "./blockchain/prysm.shorts.ts";
import { BC_BEACON } from "./blockchain/beacon.shorts.ts";
import { BC_PRYSM_SHAPE } from "./blockchain/prysm-shape.shorts.ts";
import { BC_PRYSM_CLOCK } from "./blockchain/prysm-clock.shorts.ts";
import { BC_VALIDATOR } from "./blockchain/validator.shorts.ts";
import { BC_PRYSM_REQUEST } from "./blockchain/prysm-request.shorts.ts";
import { BC_PRYSM_CHOICE } from "./blockchain/prysm-choice.shorts.ts";
import { BC_BEACON_DATA } from "./blockchain/beacon-data.shorts.ts";
import { BC_PRYSM_CATCH } from "./blockchain/prysm-catch.shorts.ts";
import { BC_PRYSM_QUERY } from "./blockchain/prysm-query.shorts.ts";
import { BC_COSMOS } from "./blockchain/cosmos.shorts.ts";
import { BC_COMET } from "./blockchain/comet.shorts.ts";
import { BC_COMET_PARTS } from "./blockchain/comet-parts.shorts.ts";
import { BC_COMET_ROUND } from "./blockchain/comet-round.shorts.ts";
import { BC_COMET_SAVE } from "./blockchain/comet-save.shorts.ts";
import { BC_EVM_APP } from "./blockchain/evm-app.shorts.ts";
import { BC_COSMOS_EVM } from "./blockchain/cosmos-evm.shorts.ts";
import { BC_COSMOS_BRIDGE } from "./blockchain/cosmos-bridge.shorts.ts";
import { BC_FILECOIN } from "./blockchain/filecoin.shorts.ts";
import { BC_LOTUS } from "./blockchain/lotus.shorts.ts";
import { BC_LOTUS_DEAL } from "./blockchain/lotus-deal.shorts.ts";
import { BC_LOTUS_MESSAGE } from "./blockchain/lotus-message.shorts.ts";
import { BC_LOTUS_AGREE } from "./blockchain/lotus-agree.shorts.ts";
import { BC_PROOF_TIME } from "./blockchain/proof-time.shorts.ts";
import { BC_STORE_PROOF } from "./blockchain/store-proof.shorts.ts";
import { BC_TIME_SOURCE } from "./blockchain/time-source.shorts.ts";
import { BC_FILE_SERVICES } from "./blockchain/file-services.shorts.ts";
import { BC_HOT_READ } from "./blockchain/hot-read.shorts.ts";
import { BC_FILE_APP } from "./blockchain/file-app.shorts.ts";
import { BC_ONCHAIN } from "./blockchain/onchain.shorts.ts";
import { BC_EXCHANGE } from "./blockchain/exchange.shorts.ts";
import { BC_MATCH_ORDER } from "./blockchain/match-order.shorts.ts";
import { BC_SWAP_POOL } from "./blockchain/swap-pool.shorts.ts";
import { BC_TOKEN_CLAIM } from "./blockchain/token-claim.shorts.ts";
import { BC_LENDING } from "./blockchain/lending.shorts.ts";
import { BC_REDEMPTION } from "./blockchain/redemption.shorts.ts";

const entries = [
  { layer: "book", id: "blockchain", spec: BC_BLOCKCHAIN },
  { layer: "volume", id: "agree", spec: BC_AGREE },
  { layer: "part", id: "copies", spec: BC_COPIES },
  { layer: "chapter", id: "repeat-order", spec: BC_REPEAT_ORDER },
  { layer: "chapter", id: "pick-history", spec: BC_PICK_HISTORY },
  { layer: "part", id: "decide", spec: BC_DECIDE },
  { layer: "chapter", id: "change-leader", spec: BC_CHANGE_LEADER },
  { layer: "chapter", id: "parallel-order", spec: BC_PARALLEL_ORDER },
  { layer: "chapter", id: "stalled-order", spec: BC_STALLED_ORDER },
  { layer: "part", id: "shared-node", spec: BC_SHARED_NODE },
  { layer: "chapter", id: "carry-block", spec: BC_CARRY_BLOCK },
  { layer: "chapter", id: "keep-vote", spec: BC_KEEP_VOTE },
  { layer: "volume", id: "ethereum", spec: BC_ETHEREUM },
  { layer: "part", id: "execution", spec: BC_EXECUTION },
  { layer: "chapter", id: "evm-result", spec: BC_EVM_RESULT },
  { layer: "chapter", id: "account-change", spec: BC_ACCOUNT_CHANGE },
  { layer: "part", id: "remote-view", spec: BC_REMOTE_VIEW },
  { layer: "chapter", id: "rollup-entry", spec: BC_ROLLUP_ENTRY },
  { layer: "chapter", id: "light-start", spec: BC_LIGHT_START },
  { layer: "chapter", id: "light-answer", spec: BC_LIGHT_ANSWER },
  { layer: "chapter", id: "front-source", spec: BC_FRONT_SOURCE },
  { layer: "part", id: "verify-message", spec: BC_VERIFY_MESSAGE },
  { layer: "chapter", id: "named-values", spec: BC_NAMED_VALUES },
  { layer: "chapter", id: "proof-record", spec: BC_PROOF_RECORD },
  { layer: "volume", id: "reth", spec: BC_RETH },
  { layer: "part", id: "reth-start", spec: BC_RETH_START },
  { layer: "chapter", id: "reth-boot", spec: BC_RETH_BOOT },
  { layer: "chapter", id: "reth-pages", spec: BC_RETH_PAGES },
  { layer: "chapter", id: "reth-durable", spec: BC_RETH_DURABLE },
  { layer: "part", id: "reth-run", spec: BC_RETH_RUN },
  { layer: "chapter", id: "reth-state", spec: BC_RETH_STATE },
  { layer: "chapter", id: "reth-stages", spec: BC_RETH_STAGES },
  { layer: "chapter", id: "reth-price", spec: BC_RETH_PRICE },
  { layer: "part", id: "reth-traffic", spec: BC_RETH_TRAFFIC },
  { layer: "chapter", id: "reth-arrivals", spec: BC_RETH_ARRIVALS },
  { layer: "chapter", id: "reth-blob", spec: BC_RETH_BLOB },
  { layer: "chapter", id: "reth-candidate", spec: BC_RETH_CANDIDATE },
  { layer: "chapter", id: "reth-output", spec: BC_RETH_OUTPUT },
  { layer: "volume", id: "prysm", spec: BC_PRYSM },
  { layer: "part", id: "beacon", spec: BC_BEACON },
  { layer: "chapter", id: "prysm-shape", spec: BC_PRYSM_SHAPE },
  { layer: "chapter", id: "prysm-clock", spec: BC_PRYSM_CLOCK },
  { layer: "part", id: "validator", spec: BC_VALIDATOR },
  { layer: "chapter", id: "prysm-request", spec: BC_PRYSM_REQUEST },
  { layer: "chapter", id: "prysm-choice", spec: BC_PRYSM_CHOICE },
  { layer: "part", id: "beacon-data", spec: BC_BEACON_DATA },
  { layer: "chapter", id: "prysm-catch", spec: BC_PRYSM_CATCH },
  { layer: "chapter", id: "prysm-query", spec: BC_PRYSM_QUERY },
  { layer: "volume", id: "cosmos", spec: BC_COSMOS },
  { layer: "part", id: "comet", spec: BC_COMET },
  { layer: "chapter", id: "comet-parts", spec: BC_COMET_PARTS },
  { layer: "chapter", id: "comet-round", spec: BC_COMET_ROUND },
  { layer: "chapter", id: "comet-save", spec: BC_COMET_SAVE },
  { layer: "part", id: "evm-app", spec: BC_EVM_APP },
  { layer: "chapter", id: "cosmos-evm", spec: BC_COSMOS_EVM },
  { layer: "chapter", id: "cosmos-bridge", spec: BC_COSMOS_BRIDGE },
  { layer: "volume", id: "filecoin", spec: BC_FILECOIN },
  { layer: "part", id: "lotus", spec: BC_LOTUS },
  { layer: "chapter", id: "lotus-deal", spec: BC_LOTUS_DEAL },
  { layer: "chapter", id: "lotus-message", spec: BC_LOTUS_MESSAGE },
  { layer: "chapter", id: "lotus-agree", spec: BC_LOTUS_AGREE },
  { layer: "part", id: "proof-time", spec: BC_PROOF_TIME },
  { layer: "chapter", id: "store-proof", spec: BC_STORE_PROOF },
  { layer: "chapter", id: "time-source", spec: BC_TIME_SOURCE },
  { layer: "part", id: "file-services", spec: BC_FILE_SERVICES },
  { layer: "chapter", id: "hot-read", spec: BC_HOT_READ },
  { layer: "chapter", id: "file-app", spec: BC_FILE_APP },
  { layer: "volume", id: "onchain", spec: BC_ONCHAIN },
  { layer: "part", id: "exchange", spec: BC_EXCHANGE },
  { layer: "chapter", id: "match-order", spec: BC_MATCH_ORDER },
  { layer: "chapter", id: "swap-pool", spec: BC_SWAP_POOL },
  { layer: "part", id: "token-claim", spec: BC_TOKEN_CLAIM },
  { layer: "chapter", id: "lending", spec: BC_LENDING },
  { layer: "chapter", id: "redemption", spec: BC_REDEMPTION },
] as const;

export const BLOCKCHAIN_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [
    flowKey(entry.layer, entry.id),
    { ...entry, scenes: entry.spec.scenes.map(({ target, position, originNode }) => ({ target, position, originNode })) },
  ]),
);
