import { Profile } from "../domain/models"
import { IProfileRepository } from "../domain/repositories/IProfileRepository"

export type SerializedProfile = Omit<Profile, "createdAt" | "updatedAt"> & {
  createdAt: string
  updatedAt: string
}

export interface IGetProfileUsecase {
  execute(userId: string): Promise<SerializedProfile | null>
}

export class GetProfileUsecase implements IGetProfileUsecase {
  private readonly profileRepository: IProfileRepository

  constructor(profileRepository: IProfileRepository) {
    this.profileRepository = profileRepository
  }

  async execute(userId: string): Promise<SerializedProfile | null> {
    const profile = await this.profileRepository.findByUserId(userId)
    return profile ? this.serializeProfile(profile) : null
  }

  private serializeProfile(profile: Profile): SerializedProfile {
  return {
    ...profile,
    createdAt: profile.createdAt.toISOString(),
    updatedAt: profile.updatedAt.toISOString(),
  }
}
}