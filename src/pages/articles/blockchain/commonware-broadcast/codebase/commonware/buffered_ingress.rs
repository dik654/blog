// broadcast/src/buffered/ingress.rs · v2026.9.0
impl<P: PublicKey, M: Digestible + Codec> Mailbox<P, M> {
    // 한국어 설명: 캐시에 있으면 바로 응답하고 없으면 같은 요약값의 항목이 도착할 때 응답한다.
    pub fn subscribe(&self, digest: M::Digest) -> oneshot::Receiver<Arc<M>> {
        let (responder, receiver) = oneshot::channel();
        let _ = self
            .sender
            .enqueue(Message::Subscribe { digest, responder });
        receiver
    }

    // 한국어 설명: 현재 노드의 캐시를 한 번만 조회한다.
    pub async fn get(&self, digest: M::Digest) -> Option<Arc<M>> {
        let (responder, receiver) = oneshot::channel();
        let _ = self.sender.enqueue(Message::Get { digest, responder });
        receiver.await.unwrap_or_default()
    }

    // 한국어 설명: Broadcast 명령을 용량이 정해진 로컬 수신함에 넣는다.
    pub fn broadcast_shared(&self, recipients: Recipients<P>, message: Arc<M>) -> Feedback {
        self.sender.enqueue(Message::Broadcast {
            recipients,
            message,
        })
    }
}
