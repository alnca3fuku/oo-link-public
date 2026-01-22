import { prisma } from "@/infrastructure/db/prisma"
import { Profile } from "@/features/auth/domain/models"
import { IProfileRepository } from "@/features/auth/domain/repositories/IProfileRepository"

export class ProfileRepository implements IProfileRepository {
  async findByUserId(userId: string): Promise<Profile|null> {
    return await prisma.profile.findUnique({ where: { id: userId } })
  }
}