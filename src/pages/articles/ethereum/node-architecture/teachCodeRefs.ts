import type { CodeRef } from "@/components/code/types";
import engine from "./codebase/reth/crates/engine/tree/src/tree/mod.rs?raw";
export const teachCodeRefs:Record<string,CodeRef>={
 validation:{path:"reth/crates/engine/tree/src/tree/mod.rs",lang:"rust",code:engine,highlight:[789,811],desc:"Reth v2.2.0 88505c7 · try_insert_payload. 삽입 결과에 따라 VALID와 SYNCING을 구분한다.",annotations:[{lines:[792,799],color:"emerald",note:"후보가 유효하면 latest_valid_hash에 그 블록의 해시를 넣는다. 이미 본 유효한 블록에도 VALID로 답하되 already_seen은 true로 둔다."},{lines:[801,806],color:"amber",note:"부모와 아직 연결되지 않은 후보에는 SYNCING으로 답한다. 계산이 틀렸다고 판정한 것은 아니다."}]},
 choice:{path:"reth/crates/engine/tree/src/tree/mod.rs",lang:"rust",code:engine,highlight:[1127,1146],desc:"on_forkchoice_updated가 head 요청을 검증하고 현재 가지를 유지하거나 변경한다.",annotations:[{lines:[1132,1141],color:"sky",note:"현재 head와 같으면 기존 경로에서 답한다. 다르면 체인 갱신을 시도한다. VALID를 반환하는 동작과 정식 가지를 고르는 동작은 별개다."},{lines:[1144,1146],color:"amber",note:"요청한 블록을 찾지 못하면 빠진 자료를 확보하는 경로로 넘어간다."}]},
};
