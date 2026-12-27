import { flowKey, type BookFlowEntry } from "./types.ts";
import { RECORDS_BOOK } from "./isms-aml/isms-aml.shorts.ts";
import { SERVICE_VOLUME } from "./isms-aml/service-records.shorts.ts";
import { TRANSACTION_VOLUME } from "./isms-aml/transaction-review.shorts.ts";
import { ACCOUNT_PART } from "./isms-aml/account-trace.shorts.ts";
import { DATA_PART } from "./isms-aml/data-trace.shorts.ts";
import { CUSTOMER_PART } from "./isms-aml/customer-trace.shorts.ts";
import { ASSET_PART } from "./isms-aml/asset-trace.shorts.ts";
import { AUDIT_CHAPTER } from "./isms-aml/audit-sample.shorts.ts";
import { ACCESS_CHAPTER } from "./isms-aml/who-can-read.shorts.ts";
import { ROUTE_CHAPTER } from "./isms-aml/protected-route.shorts.ts";
import { RECOVERY_CHAPTER } from "./isms-aml/return-to-service.shorts.ts";
import { PRIVACY_CHAPTER } from "./isms-aml/privacy-promise.shorts.ts";
import { RISK_CHAPTER } from "./isms-aml/risk-priority.shorts.ts";
import { ALERT_CHAPTER } from "./isms-aml/alert-review.shorts.ts";
import { ASSET_CHAPTER } from "./isms-aml/custody-and-orders.shorts.ts";

const entries = [
  { layer: "book", id: "isms-aml", spec: RECORDS_BOOK },
  { layer: "volume", id: "service-records", spec: SERVICE_VOLUME },
  { layer: "volume", id: "transaction-review", spec: TRANSACTION_VOLUME },
  { layer: "part", id: "account-trace", spec: ACCOUNT_PART },
  { layer: "part", id: "data-trace", spec: DATA_PART },
  { layer: "part", id: "customer-trace", spec: CUSTOMER_PART },
  { layer: "part", id: "asset-trace", spec: ASSET_PART },
  { layer: "chapter", id: "audit-sample", spec: AUDIT_CHAPTER },
  { layer: "chapter", id: "who-can-read", spec: ACCESS_CHAPTER },
  { layer: "chapter", id: "protected-route", spec: ROUTE_CHAPTER },
  { layer: "chapter", id: "return-to-service", spec: RECOVERY_CHAPTER },
  { layer: "chapter", id: "privacy-promise", spec: PRIVACY_CHAPTER },
  { layer: "chapter", id: "risk-priority", spec: RISK_CHAPTER },
  { layer: "chapter", id: "alert-review", spec: ALERT_CHAPTER },
  { layer: "chapter", id: "custody-and-orders", spec: ASSET_CHAPTER },
] as const;

export const ISMS_AML_BOOK_FLOW: Readonly<Record<string, BookFlowEntry>> = Object.fromEntries(
  entries.map((entry) => [
    flowKey(entry.layer, entry.id),
    { ...entry, scenes: entry.spec.scenes.map(({ target, position, originNode }) => ({ target, position, originNode })) },
  ]),
);
