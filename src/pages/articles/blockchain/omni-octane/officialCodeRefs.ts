import type { CodeRef } from "@/components/code/types";

const source = "Omni Octane · commit 9864f25fa9bcb473ee34d2442012fc5fbd2683ea";
const excerpt = `${source}에서 긴 로그·오류 문구와 주변 분기를 생략한 제어 흐름 발췌다.`;

export const officialOctaneCodeRefs: Record<string, CodeRef> = {
  "prepare-payload": {
    path: "octane/evmengine/keeper/abci.go · PrepareProposal @ 9864f25",
    lang: "go",
    highlight: [1, 43],
    desc: `${excerpt} 시간이 제한된 PrepareProposal context 안에서 build를 시작하고, 받은 payload를 서명 없는 Cosmos 거래 단 하나에 담는다.`,
    code: `const prepareTimeout = time.Second * 10

func (k *Keeper) PrepareProposal(
    ctx sdk.Context,
    req *abci.RequestPrepareProposal,
) (*abci.ResponsePrepareProposal, error) {
    timeoutCtx, cancel := context.WithTimeout(
        ctx.Context(), prepareTimeout,
    )
    defer cancel()
    ctx = ctx.WithContext(timeoutCtx)

    payloadID, height, triggeredAt := k.getOptimisticPayload()
    if reqHeight != height {
        fcr, err := k.startBuild(
            ctx, appHash, req.Time, reqHeight,
        )
        if err != nil { /* network retry */ }
        if isSyncing(fcr.PayloadStatus) { /* abort */ }
        if invalid, err := isInvalid(fcr.PayloadStatus); invalid {
            return nil, err
        }
        payloadID = *fcr.PayloadID
        triggeredAt = time.Now()
    }

    waitTo := triggeredAt.Add(k.buildDelay)
    select {
    case <-ctx.Done(): return nil, ctx.Err()
    case <-time.After(time.Until(waitTo)):
    }

    payloadResp, err := k.engineCl.GetPayloadV3(ctx, payloadID)
    if err != nil { /* retry except unknown payload */ }

    payloadMsg := &types.MsgExecutionPayload{
        Authority: moduleAddress,
        BlobCommitments: blobCommitments,
        ExecutionPayloadDeneb: payloadProto,
    }
    b := k.txConfig.NewTxBuilder()
    b.SetMsgs(append(voteMsgs, payloadMsg)...)
    tx, err := k.txConfig.TxEncoder()(b.GetTx())
    return &abci.ResponsePrepareProposal{Txs: [][]byte{tx}}, err
}`,
    annotations: [
      { lines: [1, 11], color: "sky", note: "10초는 이 고정 코드가 제안 준비에 두는 한도이며, 시간이 다 되면 빈 제안 경로로 갈 수 있다." },
      { lines: [13, 25], color: "amber", note: "optimistic payload의 높이가 맞지 않으면 FCU V3로 새 build를 시작해 payload ID를 받는다." },
      { lines: [27, 34], color: "violet", note: "build delay 뒤에 getPayloadV3가 그 ID의 후보 바이트를 가져온다." },
      { lines: [36, 46], color: "emerald", note: "vote 메시지와 실행 payload를 서명 없는 Cosmos 거래 하나로 인코딩한다." },
    ],
  },
  "verify-payload-envelope": {
    path: "octane/evmengine/keeper/keeper.go · parseAndVerifyProposedPayload @ 9864f25",
    lang: "go",
    highlight: [1, 44],
    desc: `${excerpt} Engine에서 실행하기 전에 모듈 권한과 withdrawals·부모·높이·시각·fee recipient 같은, 제안 envelope가 늘 지켜야 할 조건을 검사한다.`,
    code: `func (k *Keeper) parseAndVerifyProposedPayload(
    ctx context.Context,
    msg *types.MsgExecutionPayload,
) (engine.ExecutableData, error) {
    if msg.Authority != moduleAddress {
        return engine.ExecutableData{}, errors.New("invalid authority")
    }
    payload, err := types.PayloadFromProto(msg.ExecutionPayloadDeneb)
    if err != nil { return engine.ExecutableData{}, err }

    eligible, err := k.eligibleWithdrawals(ctx, height)
    if err != nil { return engine.ExecutableData{}, err }
    if !withdrawalsEqual(payload.Withdrawals, eligible) {
        return engine.ExecutableData{}, errors.New("withdrawals mismatch")
    }
    if payload.ExecutionWitness != nil {
        return engine.ExecutableData{}, errors.New("witness not allowed")
    }
    if err := k.feeRecProvider.VerifyFeeRecipient(
        payload.FeeRecipient,
    ); err != nil { return engine.ExecutableData{}, err }

    head, err := k.getExecutionHead(ctx)
    if err != nil { return engine.ExecutableData{}, err }
    headHash, err := head.Hash()
    if err != nil { return engine.ExecutableData{}, err }
    if payload.Number != head.GetBlockHeight()+1 {
        return engine.ExecutableData{}, errors.New("invalid number")
    }
    if payload.ParentHash != headHash {
        return engine.ExecutableData{}, errors.New("invalid parent")
    }

    minTime := head.GetBlockTime() + 1
    maxTime := uint64(sdk.UnwrapSDKContext(ctx).BlockTime().Unix())
    if maxTime < minTime { maxTime = minTime }
    if payload.Timestamp < minTime || payload.Timestamp > maxTime {
        return engine.ExecutableData{}, errors.New("invalid timestamp")
    }
    if payload.Random != headHash {
        return engine.ExecutableData{}, errors.New("invalid random")
    }
    return payload, nil
}`,
    annotations: [
      { lines: [5, 20], color: "sky", note: "Cosmos 메시지의 권한, 앱이 계산한 withdrawals와 fee recipient를 먼저 맞춰 본다." },
      { lines: [22, 34], color: "amber", note: "keeper DB의 실행 head를 기준으로 다음 높이와 정확한 부모 해시를 검사한다." },
      { lines: [36, 45], color: "emerald", note: "timestamp 범위와 이 snapshot이 Randao 대신 쓰는 규칙까지 통과해야 Engine 클라이언트로 보낸다." },
    ],
  },
  "process-candidate": {
    path: "octane/evmengine/keeper/proposal_server.go · ExecutionPayload @ 9864f25",
    lang: "go",
    highlight: [1, 29],
    desc: `${excerpt} ProcessProposal용 service가 후보를 newPayloadV3에 넣고, INVALID와 진행성 쪽 상태를 구분한다.`,
    code: `func (s proposalServer) ExecutionPayload(
    ctx context.Context,
    msg *types.MsgExecutionPayload,
) (*types.ExecutionPayloadResponse, error) {
    payload, err := s.parseAndVerifyProposedPayload(ctx, msg)
    if err != nil { return nil, err }
    blockHashes, err := blobHashes(msg.BlobCommitments)
    if err != nil { return nil, err }

    err = retryForever(ctx, func(ctx context.Context) (bool, error) {
        status, err := pushPayload(
            ctx, s.engineCl, payload, blockHashes,
        )
        if err != nil {
            return false, nil // network retry
        }
        if invalid, err := isInvalid(status); invalid {
            return false, err // proposal reject
        }
        if isSyncing(status) {
            // Continue so initial sync can receive a target head.
        }
        return true, nil
    })
    if err != nil { return nil, err }
    return &types.ExecutionPayloadResponse{}, nil
}`,
    annotations: [
      { lines: [5, 8], color: "sky", note: "Engine을 부르기 전에, 누가 해도 결과가 같은 envelope 검사를 다시 쓴다." },
      { lines: [10, 18], color: "amber", note: "전송 오류는 재시도하고 INVALID는 후보 거절로 돌려준다." },
      { lines: [19, 24], color: "violet", note: "SYNCING·ACCEPTED는 VALID와 같지 않지만, 처음 동기화에서 목표를 받을 수 있게 이 경로는 계속한다." },
      { lines: [25, 28], color: "emerald", note: "여기에서는 canonical 실행 head를 옮기지 않는다." },
    ],
  },
  "finalize-payload": {
    path: "octane/evmengine/keeper/msg_server.go · ExecutionPayload @ 9864f25",
    lang: "go",
    highlight: [1, 55],
    desc: `${excerpt} Finalize 모드에서 payload를 다시 넣고, FCU가 성공한 뒤 이벤트·실행 head·withdrawals를 앱 상태에 반영한다.`,
    code: `func (s msgServer) ExecutionPayload(
    ctx context.Context,
    msg *types.MsgExecutionPayload,
) (*types.ExecutionPayloadResponse, error) {
    sdkCtx := sdk.UnwrapSDKContext(ctx)
    if sdkCtx.ExecMode() != sdk.ExecModeFinalize {
        return nil, errors.New("only allowed in finalize mode")
    }
    payload, err := s.parseAndVerifyProposedPayload(ctx, msg)
    if err != nil { return nil, err }

    err = retryForever(ctx, func(ctx context.Context) (bool, error) {
        status, err := pushPayload(ctx, s.engineCl, payload, blockHashes)
        if err != nil { return false, nil }
        if invalid, err := isInvalid(status); invalid { return false, err }
        return true, nil // SYNCING also proceeds to FCU
    })
    if err != nil { return nil, err }

    fcs := engine.ForkchoiceStateV1{
        HeadBlockHash: payload.BlockHash,
        SafeBlockHash: payload.BlockHash,
        FinalizedBlockHash: payload.BlockHash,
    }
    err = retryForever(ctx, func(ctx context.Context) (bool, error) {
        fcr, err := s.engineCl.ForkchoiceUpdatedV3(ctx, fcs, nil)
        if err != nil || isSyncing(fcr.PayloadStatus) {
            return false, nil
        }
        if invalid, err := isInvalid(fcr.PayloadStatus); invalid {
            return false, err
        }
        return true, nil
    })
    if err != nil { return nil, err }

    events, err := s.evmEvents(ctx, payload.BlockHash)
    if err != nil { return nil, err }
    if err := s.deliverEvents(ctx, payload.Number, payload.BlockHash, events); err != nil {
        return nil, err
    }
    if err := s.updateExecutionHead(ctx, payload); err != nil { return nil, err }
    if err := s.deleteWithdrawals(ctx, payload.Withdrawals); err != nil { return nil, err }
    return &types.ExecutionPayloadResponse{}, nil
}`,
    annotations: [
      { lines: [5, 10], color: "sky", note: "같은 메시지 handler라도 Finalize 실행 모드에서만 commit 뒤의 경로를 연다." },
      { lines: [12, 18], color: "amber", note: "commit된 payload가 로컬 Engine에 없을 수 있어 newPayloadV3를 다시 부른다." },
      { lines: [21, 35], color: "violet", note: "FCU가 SYNCING이면 재시도하고, 성공하기 전에는 canonical 포인터 셋을 확정하지 않는다." },
      { lines: [38, 47], color: "emerald", note: "EVM 로그를 반영한 뒤 keeper의 실행 head와 withdrawal 대기열을 차례로 갱신한다." },
    ],
  },
  "deliver-events": {
    path: "octane/evmengine/keeper/msg_server.go · deliverEvents @ 9864f25",
    lang: "go",
    highlight: [1, 35],
    desc: `${excerpt} EVM 로그마다 CacheMultiStore 분기를 따로 만들어, 실패한 이벤트만 버리고 다음 이벤트를 이어서 처리한다.`,
    code: `func (s msgServer) deliverEvents(
    ctx context.Context,
    height uint64,
    blockHash common.Hash,
    events []types.EVMEvent,
) error {
    procs := processorsByAddress(s.eventProcs)
    for _, event := range events {
        if err := event.Verify(); err != nil {
            return errors.Wrap(err, "verify log [BUG]")
        }
        elog, err := event.ToEthLog()
        if err != nil { return err }
        proc, ok := procs[elog.Address]
        if !ok { return errors.New("unknown log address [BUG]") }

        sdkCtx := sdk.UnwrapSDKContext(ctx)
        branchMS := sdkCtx.MultiStore().CacheMultiStore()
        branchCtx := sdkCtx.WithMultiStore(branchMS)

        if err := catch(func() error {
            return proc.Deliver(branchCtx, blockHash, event)
        }); err != nil {
            log.Warn(ctx, "Delivering EVM log event failed", err)
            continue // failed branch is not written
        }
        branchMS.Write()
    }
    return nil
}`,
    annotations: [
      { lines: [7, 15], color: "sky", note: "미리 등록한 processor address에서 나온, 검증을 마친 로그만 앱 코드에 넘긴다." },
      { lines: [17, 20], color: "amber", note: "이벤트마다 같은 블록 분기 아래에 자기 캐시 분기를 따로 갖는다." },
      { lines: [22, 27], color: "violet", note: "error나 panic이면 그 분기를 쓰지 않고 다음 이벤트로 넘어간다." },
      { lines: [28, 31], color: "emerald", note: "성공한 이벤트만 부모 분기에 합쳐지므로, 블록 단위로 전부 아니면 전무가 되지는 않는다." },
    ],
  },
  "engine-status": {
    path: "lib/ethclient/engineclient.go · NewPayloadV3 @ 9864f25",
    lang: "go",
    highlight: [1, 35],
    desc: `${excerpt} 인증된 JSON-RPC 응답을 VALID·INVALID·SYNCING·ACCEPTED와 전송 오류로 나눈다.`,
    code: `func (c engineClient) NewPayloadV3(
    ctx context.Context,
    params engine.ExecutableData,
    versionedHashes []common.Hash,
    beaconRoot *common.Hash,
) (engine.PayloadStatusV1, error) {
    isStatusOk := func(status engine.PayloadStatusV1) bool {
        return map[string]bool{
            engine.VALID: true,
            engine.INVALID: true,
            engine.SYNCING: true,
            engine.ACCEPTED: true,
        }[status.Status]
    }

    var resp engine.PayloadStatusV1
    var rpcErr rpc.Error
    err := c.CallContext(
        ctx, &resp, "engine_newPayloadV3",
        params, versionedHashes, beaconRoot,
    )
    if isStatusOk(resp) {
        return resp, nil
    }
    if errors.As(err, &rpcErr) {
        validationError := err.Error()
        return engine.PayloadStatusV1{
            Status: engine.INVALID,
            ValidationError: &validationError,
        }, nil
    }
    if err != nil { return engine.PayloadStatusV1{}, err }
    return engine.PayloadStatusV1{}, errors.New("unknown status")
}`,
    annotations: [
      { lines: [7, 14], color: "sky", note: "네 status는 전송 성공과 분리된, 타입이 정해진 결과로 받아들인다." },
      { lines: [16, 23], color: "amber", note: "Engine 메서드는 JWT가 붙은 JSON-RPC 전송으로 부른다." },
      { lines: [24, 31], color: "violet", note: "이 snapshot은 geth RPC 오류 일부를 앱 수준의 INVALID 결과로 바꾼다." },
      { lines: [32, 35], color: "emerald", note: "그 밖의 전송 오류와 알 수 없는 status는 별도 오류로 남긴다." },
    ],
  },
};

// 이전 하위 컴포넌트가 같은 index를 읽어도 실제 원문을 열도록 alias만 유지합니다.
officialOctaneCodeRefs["octane-abci"] = officialOctaneCodeRefs["prepare-payload"];
officialOctaneCodeRefs["octane-enginecl"] = officialOctaneCodeRefs["engine-status"];
