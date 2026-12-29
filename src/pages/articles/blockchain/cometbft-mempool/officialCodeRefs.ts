import type { CodeRef } from "@/components/code/types";

const source = "CometBFT v0.40.0 · commit 0880b4d378f347ab16e54ec677ff50d803f37d62";
const excerpt = `${source}에서 긴 로그·오류 문구와 주변 분기를 생략하고 실행 흐름만 발췌했다.`;

export const officialCometBFTMempoolCodeRefs: Record<string, CodeRef> = {
  "checktx-gates": {
    path: "mempool/clist_mempool.go · CheckTx @ 0880b4d3",
    lang: "go",
    highlight: [1, 45],
    desc: `${excerpt} node의 용량·한 건의 크기·preCheck·cache를 확인한 뒤 application CheckTx를 비동기로 보낸다.`,
    code: `func (mem *CListMempool) CheckTx(
    tx types.Tx,
    cb func(*abci.ResponseCheckTx),
    txInfo TxInfo,
) error {
    mem.updateMtx.RLock()
    defer mem.updateMtx.RUnlock()

    txSize := len(tx)
    if err := mem.isFull(txSize); err != nil {
        mem.metrics.RejectedTxs.Add(1)
        return err
    }
    if txSize > mem.config.MaxTxBytes {
        return ErrTxTooLarge{Max: mem.config.MaxTxBytes, Actual: txSize}
    }
    if mem.preCheck != nil {
        if err := mem.preCheck(tx); err != nil {
            return ErrPreCheck{Err: err}
        }
    }
    if err := mem.proxyAppConn.Error(); err != nil {
        return ErrAppConnMempool{Err: err}
    }

    if !mem.cache.Push(tx) {
        mem.metrics.AlreadyReceivedTxs.Add(1)
        if memTx := mem.getMemTx(tx.Key()); memTx != nil {
            memTx.addSender(txInfo.SenderID)
        }
        return ErrTxInCache
    }

    reqRes, err := mem.proxyAppConn.CheckTxAsync(
        context.TODO(),
        &abci.RequestCheckTx{Tx: tx},
    )
    if err != nil {
        panic(err)
    }
    reqRes.SetCallback(mem.reqResCb(tx, txInfo, cb))
    return nil
}`,
    annotations: [
      { lines: [6, 16], color: "sky", note: "Update의 write lock과 함께 잡을 수 없는 read lock을 잡고, pool의 거래 수·bytes와 한 건의 크기를 먼저 본다." },
      { lines: [17, 26], color: "amber", note: "preCheck와 application 연결 상태를 확인한 뒤 cache에 TxKey를 먼저 올린다." },
      { lines: [27, 34], color: "violet", note: "중복이면 application에 다시 보내지 않고, active pool에 있을 때만 보낸 쪽(sender)을 추가한다." },
      { lines: [36, 44], color: "emerald", note: "새 거래는 CheckTxAsync로 보내고, 요청마다 붙인 callback이 첫 접수를 이어 간다." },
    ],
  },
  "callback-admission": {
    path: "mempool/clist_mempool.go · resCbFirstTime/addTx @ 0880b4d3",
    lang: "go",
    highlight: [1, 49],
    desc: `${excerpt} CheckTx 응답을 받은 뒤 postCheck와 두 번째 용량 확인을 거쳐 CList에 넣는다.`,
    code: `func (mem *CListMempool) resCbFirstTime(
    tx []byte,
    txInfo TxInfo,
    res *abci.Response,
) {
    switch r := res.Value.(type) {
    case *abci.Response_CheckTx:
        var postCheckErr error
        if mem.postCheck != nil {
            postCheckErr = mem.postCheck(tx, r.CheckTx)
        }
        if r.CheckTx.Code == abci.CodeTypeOK && postCheckErr == nil {
            // Check mempool isn't full again to reduce the chance of
            // exceeding the limits.
            if err := mem.isFull(len(tx)); err != nil {
                mem.cache.Remove(tx)
                mem.metrics.RejectedTxs.Add(1)
                return
            }
            if e, ok := mem.txsMap.Load(types.Tx(tx).Key()); ok {
                memTx := e.(*clist.CElement).Value.(*mempoolTx)
                memTx.addSender(txInfo.SenderID)
                return
            }
            memTx := &mempoolTx{
                height: mem.height.Load(),
                gasWanted: r.CheckTx.GasWanted,
                tx: tx,
            }
            memTx.addSender(txInfo.SenderID)
            mem.addTx(memTx)
            mem.notifyTxsAvailable()
        } else if !mem.config.KeepInvalidTxsInCache {
            mem.cache.Remove(tx)
        }
    }
}

func (mem *CListMempool) addTx(memTx *mempoolTx) {
    e := mem.txs.PushBack(memTx)
    mem.txsMap.Store(memTx.tx.Key(), e)
    mem.txsBytes.Add(int64(len(memTx.tx)))
}`,
    annotations: [
      { lines: [7, 13], color: "sky", note: "application Code와 postCheck를 모두 통과해야 첫 접수를 계속한다." },
      { lines: [14, 20], color: "rose", note: "두 번째 isFull은 초과 가능성을 줄이지만 뒤의 addTx와 원자적으로 묶이지 않는다." },
      { lines: [21, 32], color: "amber", note: "같은 TxKey가 이미 active pool에 있으면 sender만 합치고 새 element를 만들지 않는다." },
      { lines: [33, 36], color: "violet", note: "invalid 거래를 cache에 남길지는 KeepInvalidTxsInCache가 정한다." },
      { lines: [40, 44], color: "emerald", note: "CList, TxKey map, raw byte counter를 각각 갱신한다." },
    ],
  },
  "reap-signal": {
    path: "mempool/clist_mempool.go · notifyTxsAvailable/ReapMaxBytesMaxGas @ 0880b4d3",
    lang: "go",
    highlight: [1, 48],
    desc: `${excerpt} 높이마다 한 번 후보가 있다고 알리고, 내 목록을 encoded bytes와 GasWanted 한도까지 읽는다.`,
    code: `func (mem *CListMempool) notifyTxsAvailable() {
    if mem.Size() == 0 {
        panic("notified txs available but mempool is empty!")
    }
    if mem.txsAvailable != nil &&
        mem.notifiedTxsAvailable.CompareAndSwap(false, true) {
        select {
        case mem.txsAvailable <- struct{}{}:
        default:
        }
    }
}

func (mem *CListMempool) ReapMaxBytesMaxGas(
    maxBytes, maxGas int64,
) types.Txs {
    mem.updateMtx.RLock()
    defer mem.updateMtx.RUnlock()

    var totalGas, runningSize int64
    txs := make([]types.Tx, 0, mem.txs.Len())
    for e := mem.txs.Front(); e != nil; e = e.Next() {
        memTx := e.Value.(*mempoolTx)
        txs = append(txs, memTx.tx)
        dataSize := types.ComputeProtoSizeForTxs(
            []types.Tx{memTx.tx},
        )
        if maxBytes > -1 && runningSize+dataSize > maxBytes {
            return txs[:len(txs)-1]
        }
        runningSize += dataSize

        newTotalGas := totalGas + memTx.gasWanted
        if maxGas > -1 && newTotalGas > maxGas {
            return txs[:len(txs)-1]
        }
        totalGas = newTotalGas
    }
    return txs
}`,
    annotations: [
      { lines: [1, 12], color: "violet", note: "capacity-1 channel과 CAS(값이 예상과 같을 때만 바꾸는 연산) 표식으로 높이마다 한 번만 후보가 있다고 알린다. 거래 개수는 전달하지 않는다." },
      { lines: [17, 22], color: "sky", note: "reap도 Update와 겹치지 않도록 read lock을 잡고 내 CList를 순서대로 읽는다." },
      { lines: [23, 32], color: "amber", note: "거래 원본 길이가 아니라 블록 데이터에 담길 protobuf encoded size를 더해 간다." },
      { lines: [33, 41], color: "emerald", note: "GasWanted는 따로 더하며, 어느 한도든 넘기게 한 마지막 거래는 반환하지 않는다." },
    ],
  },
  "commit-update": {
    path: "state/execution.go · Commit/asyncUpdateMempool @ 0880b4d3",
    lang: "go",
    highlight: [1, 47],
    desc: `${excerpt} 대기 중인 CheckTx를 비운 뒤, application Commit과 mempool Update가 같은 write lock 구간에 놓이게 한다.`,
    code: `func (blockExec *BlockExecutor) Commit(
    state State,
    block *types.Block,
    abciResponse *abci.ResponseFinalizeBlock,
) (int64, error) {
    blockExec.mempool.Lock()
    unlockMempool := func() { blockExec.mempool.Unlock() }

    // While locked, ensure all async CheckTx callbacks completed.
    err := blockExec.mempool.FlushAppConn()
    if err != nil {
        unlockMempool()
        return 0, err
    }

    res, err := blockExec.proxyApp.Commit(context.TODO())
    if err != nil {
        unlockMempool()
        return 0, err
    }

    go blockExec.asyncUpdateMempool(
        unlockMempool, block, state.Copy(), abciResponse,
    )
    return res.RetainHeight, nil
}

func (blockExec *BlockExecutor) asyncUpdateMempool(
    unlockMempool func(),
    block *types.Block,
    state State,
    abciResponse *abci.ResponseFinalizeBlock,
) {
    defer unlockMempool()
    err := blockExec.mempool.Update(
        block.Height,
        block.Txs,
        abciResponse.TxResults,
        TxPreCheck(state),
        TxPostCheck(state),
    )
    if err != nil {
        panic(fmt.Sprintf("mempool.Update: %v", err))
    }
}`,
    annotations: [
      { lines: [6, 14], color: "sky", note: "mempool write lock을 잡고 대기 중인 CheckTx callback까지 비워, 이전 상태 기준의 접수를 끝낸다." },
      { lines: [16, 24], color: "emerald", note: "application Commit 뒤 Update goroutine을 시작하면서 unlock 함수도 함께 넘긴다." },
      { lines: [33, 41], color: "amber", note: "Update는 Commit된 거래·TxResults와 새 상태의 pre/postCheck를 같은 세대에 적용한다." },
      { lines: [42, 45], color: "rose", note: "예전 방식(legacy) 구현은 Update error를 panic으로 올린다. 자동 복구는 이 함수가 보장하는 범위 밖이다." },
    ],
  },
  "update-recheck": {
    path: "mempool/clist_mempool.go · Update/recheckTxs @ 0880b4d3",
    lang: "go",
    highlight: [1, 70],
    desc: `${excerpt} Commit된 거래를 목록에서 지우고, 남은 거래를 새 application 상태에서 다시 검사한다.`,
    code: `func (mem *CListMempool) Update(
    height int64,
    txs types.Txs,
    txResults []*abci.ExecTxResult,
    preCheck PreCheckFunc,
    postCheck PostCheckFunc,
) error {
    mem.height.Store(height)
    mem.notifiedTxsAvailable.Store(false)
    if preCheck != nil { mem.preCheck = preCheck }
    if postCheck != nil { mem.postCheck = postCheck }

    for i, tx := range txs {
        if txResults[i].Code == abci.CodeTypeOK {
            _ = mem.cache.Push(tx)
        } else if !mem.config.KeepInvalidTxsInCache {
            mem.cache.Remove(tx)
        }
        _ = mem.RemoveTxByKey(tx.Key())
    }

    if mem.config.Recheck {
        mem.recheckTxs()
    }
    if mem.Size() > 0 {
        mem.notifyTxsAvailable()
    }
    return nil
}

func (mem *CListMempool) recheckTxs() {
    if mem.Size() <= 0 { return }
    mem.recheck.init(mem.txs.Front(), mem.txs.Back())

    for e := mem.txs.Front(); e != nil; e = e.Next() {
        tx := e.Value.(*mempoolTx).tx
        mem.recheck.numPendingTxs.Add(1)
        _, err := mem.proxyAppConn.CheckTxAsync(
            context.TODO(),
            &abci.RequestCheckTx{
                Tx: tx,
                Type: abci.CheckTxType_Recheck,
            },
        )
        if err != nil { panic(err) }
    }
    mem.proxyAppConn.Flush(context.TODO())

    select {
    case <-time.After(mem.config.RecheckTimeout):
        mem.recheck.setDone()
    case <-mem.recheck.doneRechecking():
    }
}`,
    annotations: [
      { lines: [8, 19], color: "sky", note: "높이와 filter를 바꾸고, 블록에 담긴 거래는 실행 결과에 따라 cache를 처리한 뒤 active pool에서는 항상 지운다." },
      { lines: [21, 27], color: "emerald", note: "남은 거래가 있으면 (설정한 경우) recheck를 끝낸 뒤 새 높이에서 후보가 있다고 다시 알린다." },
      { lines: [31, 45], color: "amber", note: "recheck의 시작과 끝 element를 잡아 두고 거래마다 Recheck 유형으로 보낸다." },
      { lines: [47, 53], color: "rose", note: "timeout이면 대기를 끝내지만, 모든 거래가 새 상태에서 valid로 확인됐다는 뜻은 아니다." },
    ],
  },
};
