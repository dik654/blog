import type { CodeRef, ProjectMeta } from "@/components/code/types";

export const RETH_PIPELINE_PROJECT_META: Record<string, ProjectMeta> = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "border-orange-500 bg-orange-500/10 text-orange-700",
  },
};

export const rethPipelineCodeRefs: Record<string, CodeRef> = {
  "next-block-range": {
    path: "reth/crates/stages/api/src/stage.rs",
    code: `    /// Return the next block range to execute.
    pub fn next_block_range_with_threshold(&self, threshold: u64) -> BlockRangeOutput {
        let current_block = self.checkpoint();
        let start = current_block.block_number + 1;
        let target = self.target();

        let end = min(target, current_block.block_number.saturating_add(threshold));

        let is_final_range = end == target;
        BlockRangeOutput { block_range: start..=end, is_final_range }
    }`,
    lang: "rust",
    highlight: [2, 10],
    desc: "Reth v2.8.1의 stage.rs L74–84에서 저장 지점 다음 블록부터 목표와 한도 중 가까운 쪽까지 범위를 정한다.",
    annotations: [
      { lines: [3, 5], color: "sky", note: "마지막 저장 지점과 시작 번호, 목표를 읽는다." },
      { lines: [7, 7], color: "amber", note: "목표를 넘지 않는 마지막 번호를 구한다." },
      { lines: [9, 10], color: "emerald", note: "양 끝을 포함한 범위와 마지막 묶음인지를 함께 돌려준다." },
    ],
  },
  "stage-contract": {
    path: "reth/crates/stages/api/src/stage.rs",
    code: `pub trait Stage<Provider>: Send {
    /// Get the ID of the stage.
    ///
    /// Stage IDs must be unique.
    fn id(&self) -> StageId;

    /// Returns \`Poll::Ready(Ok(()))\` when the stage is ready to execute the given range.
    fn poll_execute_ready(
        &mut self,
        _cx: &mut Context<'_>,
        _input: ExecInput,
    ) -> Poll<Result<(), StageError>> {
        Poll::Ready(Ok(()))
    }

    /// Execute the stage.
    /// It is expected that the stage will write all necessary data to the database
    /// upon invoking this method.
    fn execute(&mut self, provider: &Provider, input: ExecInput) -> Result<ExecOutput, StageError>;

    /// Post execution commit hook.
    fn post_execute_commit(&mut self) -> Result<(), StageError> {
        Ok(())
    }

    /// Unwind the stage.
    fn unwind(
        &mut self,
        provider: &Provider,
        input: UnwindInput,
    ) -> Result<UnwindOutput, StageError>;

    /// Post unwind commit hook.
    fn post_unwind_commit(&mut self) -> Result<(), StageError> {
        Ok(())
    }
}`,
    lang: "rust",
    highlight: [1, 37],
    desc: "Reth v2.8.1의 stage.rs L241–308에서 설명을 줄여 옮겼다. 단계는 입력 준비와 실행, 되돌리기, 확정 뒤의 작업을 맡는다. 트랜잭션을 확정하는 쪽은 실행기다.",
    annotations: [
      { lines: [5, 5], color: "sky", note: "단계별 진행 지점을 구별하는 고유 식별자다." },
      { lines: [8, 14], color: "amber", note: "외부 입력과 버퍼가 준비됐는지 확인한다." },
      { lines: [19, 19], color: "emerald", note: "결과를 쓰고 새 진행 지점을 돌려준다." },
      { lines: [27, 32], color: "rose", note: "목표 이후의 결과를 되돌린다." },
    ],
  },
  "execute-commit": {
    path: "reth/crates/stages/api/src/pipeline/mod.rs",
    code: `let stage_id = self.stage(stage_index).id();
let mut made_progress = false;
let target = self.max_block.or(previous_stage);

loop {
    let prev_checkpoint = self.provider_factory.get_stage_checkpoint(stage_id)?;
    let exec_input = ExecInput { target, checkpoint: prev_checkpoint };

    if let Err(err) = self.stage(stage_index).execute_ready(exec_input).await {
        self.event_sender.notify(PipelineEvent::Error { stage_id });
        match self.on_stage_error(stage_id, prev_checkpoint, err)? {
            Some(ctrl) => return Ok(ctrl),
            None => continue,
        };
    }

    let stage_started_at = Instant::now();
    let provider_rw = self.provider_factory.database_provider_rw()?;

    match self.stage(stage_index).execute(&provider_rw, exec_input) {
        Ok(out @ ExecOutput { checkpoint, done }) => {
            // Update stage checkpoint.
            provider_rw.save_stage_checkpoint(stage_id, checkpoint)?;

            // Commit processed data to the database.
            provider_rw.commit()?;

            // Invoke stage post commit hook.
            self.stage(stage_index).post_execute_commit()?;`,
    lang: "rust",
    highlight: [3, 30],
    desc: "Reth v2.8.1의 pipeline/mod.rs L486–554를 줄인 예다. 결과와 진행 지점을 같은 트랜잭션에 넣어 확정한다.",
    annotations: [
      { lines: [3, 7], color: "sky", note: "최대 블록 번호가 있으면 그 값을, 없으면 앞 단계가 저장한 지점을 목표로 쓴다." },
      { lines: [18, 21], color: "amber", note: "한 트랜잭션을 열고 결과를 쓴다." },
      { lines: [23, 27], color: "emerald", note: "새 진행 지점을 같은 트랜잭션에 넣고 확정한다." },
      { lines: [29, 30], color: "violet", note: "저장을 마친 다음 후속 함수를 호출한다." },
    ],
  },
  "unwind-order": {
    path: "reth/crates/stages/api/src/pipeline/mod.rs",
    code: `prune_modes.ensure_unwind_target_unpruned(latest_block, to, &checkpoints)?;

// Unwind stages in reverse order of execution
let unwind_pipeline = self.stages.iter_mut().rev();

let mut provider_rw =
    self.provider_factory.unwind_provider_rw()?.disable_long_read_transaction_safety();

for stage in unwind_pipeline {
    let stage_id = stage.id();
    let mut checkpoint = provider_rw.get_stage_checkpoint(stage_id)?.unwrap_or_default();

    while checkpoint.block_number > to {
        let input = UnwindInput { checkpoint, unwind_to: to, bad_block };
        let output = stage.unwind(&provider_rw, input);
        match output {
            Ok(unwind_output) => {
                checkpoint = unwind_output.checkpoint;
                provider_rw.save_stage_checkpoint(stage_id, checkpoint)?;`,
    lang: "rust",
    highlight: [1, 19],
    desc: "Reth v2.8.1의 pipeline/mod.rs L365–420에서 필요한 자료가 남았는지 확인한 뒤 단계를 거꾸로 돌며 결과와 진행 지점을 되돌린다.",
    annotations: [
      { lines: [1, 1], color: "rose", note: "필요한 자료가 남았는지 먼저 확인한다." },
      { lines: [3, 4], color: "violet", note: "앞 단계의 결과를 쓰는 뒤 단계부터 되돌린다." },
      { lines: [13, 19], color: "emerald", note: "되돌린 뒤의 진행 지점을 기록한다." },
    ],
  },
  "unwind-commit": {
    path: "reth/crates/stages/api/src/pipeline/mod.rs",
    code: `provider_rw.save_stage_checkpoint(stage_id, checkpoint)?;

// update finalized and safe block if needed
let last_saved_finalized_block_number =
    provider_rw.last_finalized_block_number()?;

if last_saved_finalized_block_number.is_none() ||
    Some(checkpoint.block_number) < last_saved_finalized_block_number
{
    provider_rw.save_finalized_block_number(BlockNumber::from(
        checkpoint.block_number,
    ))?;
}

let last_saved_safe_block_number = provider_rw.last_safe_block_number()?;

if last_saved_safe_block_number.is_none() ||
    Some(checkpoint.block_number) < last_saved_safe_block_number
{
    provider_rw.save_safe_block_number(BlockNumber::from(
        checkpoint.block_number,
    ))?;
}

provider_rw.commit()?;

stage.post_unwind_commit()?;`,
    lang: "rust",
    highlight: [1, 27],
    desc: "Reth v2.8.1의 pipeline/mod.rs L420–463에서 복구 지점과 필요에 따라 safe와 finalized 위치를 기록한다. 저장을 확정한 다음 후속 함수를 호출한다.",
    annotations: [
      { lines: [1, 1], color: "sky", note: "되돌린 단계의 진행 지점을 기록한다." },
      { lines: [3, 23], color: "amber", note: "필요하면 safe와 finalized 위치도 함께 낮춘다." },
      { lines: [25, 27], color: "emerald", note: "트랜잭션을 확정한 뒤 후속 함수를 호출한다." },
    ],
  },
};
