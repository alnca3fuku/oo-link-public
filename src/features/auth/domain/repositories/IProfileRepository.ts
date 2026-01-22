import { Profile } from "../models"

export interface IProfileRepository {
  findByUserId(userId: string): Promise<Profile|null>
}