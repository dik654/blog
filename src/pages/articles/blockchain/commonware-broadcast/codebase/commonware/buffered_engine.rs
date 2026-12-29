// broadcast/src/buffered/engine.rs · v2026.9.0
// 한국어 설명: 로컬 수신함 명령과 네트워크 수신을 같은 액터의 반복문에서 처리한다.
Some(msg) = self.mailbox_receiver.recv() else {
    error!("mailbox receiver failed");
    break;
} => match msg {
    Message::Broadcast {
        recipients,
        message,
    } => {
        trace!("mailbox: broadcast");
        self.handle_broadcast(&mut sender, recipients, message);
    }
    Message::Subscribe { digest, responder } => {
        trace!("mailbox: subscribe");
        self.handle_subscribe(digest, responder);
    }
    Message::Get { digest, responder } => {
        trace!("mailbox: get");
        self.handle_get(digest, responder);
    }
},
// 한국어 설명: 네트워크 프레임을 해석하는 데 성공해야 handle_network로 보낸다.
msg = receiver.recv() => {
    let (peer, msg) = match msg {
        Ok(r) => r,
        Err(err) => {
            error!(?err, "receiver failed");
            break;
        }
    };
    let msg = match msg {
        Ok(msg) => msg,
        Err(err) => {
            warn!(?err, ?peer, "failed to decode message");
            self.metrics.receive.inc(Status::Invalid);
            continue;
        }
    };
    trace!(?peer, "network");
    self.metrics.peer.get_or_create_by(&peer).inc();
    self.handle_network(peer, msg);
},

// 한국어 설명: 로컬 캐시에 넣고 send_ref를 호출한다. 원격 확인 응답은 기다리지 않는다.
fn handle_broadcast<Sr: Sender<PublicKey = P>>(
    &mut self,
    sender: &mut WrappedSender<Sr, M>,
    recipients: Recipients<P>,
    msg: Arc<M>,
) {
    let digest = msg.digest();
    let _ = self.insert_shared_message(self.public_key.clone(), digest, &msg);
    sender.send_ref(recipients, msg.as_ref(), self.priority);
}
