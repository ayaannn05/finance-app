import { AuditLogModel } from "@/server/db/models";

type AuditEventInput = {
  userId: string;
  action: string;
  entity: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  device?: string;
};

export const recordAuditEvent = async (event: AuditEventInput) => {
  await AuditLogModel.create({
    ...event,
    metadata: event.metadata ?? {},
  });
};
