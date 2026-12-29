// broadcast/src/buffered/engine.rs · v2026.9.0
/// Inserts a message into the cache.
///
/// Waiters are notified even when a sender is not eligible to keep a
/// buffered cache entry resident.
fn insert_message(&mut self, peer: P, digest: M::Digest, msg: M) -> InsertMessageResult {
    // 한국어 설명: 이미 대기 중인 구독자에게 응답한 다음 캐시 보관 자격을 확인한다.
    if let Some(waiters) = self.waiters.remove(&digest) {
        let msg = Arc::new(msg);
        self.respond_waiters(waiters, &msg);
        return self.insert_cache_entry(peer, digest, || Arc::clone(&msg));
    }

    self.insert_cache_entry(peer, digest, || Arc::new(msg))
}

fn insert_cache_entry(
    &mut self,
    peer: P,
    digest: M::Digest,
    make_shared: impl FnOnce() -> Arc<M>,
) -> InsertMessageResult {
    // 한국어 설명: latest.primary 밖에 있는 상대가 보낸 항목은 캐시에 남지 않는다.
    if self.latest_primary_peers.position(&peer).is_none() {
        return InsertMessageResult::Ineligible;
    }

    let deque = self
        .deques
        .entry(peer)
        .or_insert_with(|| VecDeque::with_capacity(self.deque_size + 1));

    // 한국어 설명: 같은 상대가 중복 전송한 요약값은 큐의 앞으로 옮긴다. 참조 수는 늘리지 않는다.
    if let Some(i) = deque.iter().position(|d| *d == digest) {
        if i != 0 {
            let v = deque.remove(i).unwrap(); // Must exist
            deque.push_front(v);
        }
        return InsertMessageResult::Duplicate;
    };

    // 한국어 설명: 상대의 참조 수는 늘리되 첫 참조 때만 원문을 저장한다.
    deque.push_front(digest);
    let count = self
        .counts
        .entry(digest)
        .and_modify(|c| *c = c.checked_add(1).unwrap())
        .or_insert(1);
    if *count == 1 {
        let existing = self.items.insert(digest, make_shared());
        assert!(existing.is_none());
    }

    // 한국어 설명: 상대별 한도를 넘으면 가장 오래된 참조를 제거한다.
    if deque.len() > self.deque_size {
        let stale = deque.pop_back().unwrap();
        decrement_digest_refcount(&mut self.counts, &mut self.items, &stale);
    }

    InsertMessageResult::Inserted
}
