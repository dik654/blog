// commonware/storage/src/qmdb/current/proof/mod.rs · v2026.9.0

/// 특정 연산이 지금도 유효하다는 사실을 증명한다.
pub struct OperationProof<F: Graftable, D: Digest, const N: usize> {
    // 끝에만 항목을 추가하는 로그에서 해당 연산이 차지한 위치다.
    pub loc: Location<F>,

    // 그 위치에 해당하는 활성 비트가 든 비트맵 조각이다.
    pub chunk: [u8; N],

    // 연산과 비트맵 조각을 기준 루트에 연결한다.
    pub range_proof: RangeProof<F, D>,
}

impl<F: Graftable, D: Digest, const N: usize> OperationProof<F, D, N> {
    /// 연산이 활성 상태이며 기대한 루트에 포함되는지 확인한다.
    pub fn verify<H: Hasher<Digest = D>, O: Codec>(
        &self,
        operation: O,
        root: &D,
    ) -> bool {
        // 활성 비트가 0이면 이력에 남았어도 현재 값으로 인정하지 않는다.
        if !BitMap::<N>::get_bit_from_chunk(&self.chunk, *self.loc) {
            debug!(?self.loc, "proof verification failed, operation is inactive");
            return false;
        }

        // 연산과 비트맵 조각으로 기준 루트를 다시 계산한다.
        self.range_proof
            .verify::<H, O, N>(self.loc, &[operation], &[self.chunk], root)
    }
}
