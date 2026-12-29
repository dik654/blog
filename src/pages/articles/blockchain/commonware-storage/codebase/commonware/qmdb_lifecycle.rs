// commonware/storage/src/qmdb/any/mod.rs · v2026.9.0
// 공식 모듈 예시에서 변경 묶음 하나가 저장되기까지의 과정을 발췌했다.

// 데이터베이스의 현재 상태를 부모로 삼아 임시 변경 묶음을 만든다.
let batch = db.new_batch()
    // 앱이 만든 값의 변경과 삭제 요청을 묶음에 기록한다.
    .write(key, Some(value))
    .write(other_key, None)
    // 현재 상태에서 변경 사항을 반영했을 때의 루트 후보를 계산한다.
    .merkleize(&db, None).await?;

// 이 루트는 묶음을 적용했을 때의 결과다. 아직 영구 저장을 마치지 않았다.
let candidate_root = batch.root();

// 데이터베이스의 현재 이력을 이 묶음이 이어 가는지 먼저 확인한다.
db.validate_batch(&batch)?;

// 검증한 묶음을 조회할 수 있는 상태와 저널에 반영한다.
let (db, written_range) = db.apply_batch(batch).await?;

// 적용한 상태를 디스크에 기록한다.
let db = db.commit().await?;
