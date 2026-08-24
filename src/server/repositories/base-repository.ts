import type { Model } from "mongoose";

export class BaseRepository<T extends { userId: unknown }> {
  constructor(protected readonly model: Model<T>) {}

  findOwnedByUser(userId: string, filter: Partial<T> = {}) {
    return this.model.find({ ...filter, userId } as Partial<T>);
  }

  findOwnedByUserAndId(userId: string, id: string) {
    return this.model.findOne({ _id: id, userId } as unknown as Partial<T>);
  }
}
