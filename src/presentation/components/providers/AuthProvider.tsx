"use client"

import React, { createContext, useContext, useState, useEffect } from "react"
import { createClient } from "@/infrastructure/services/supabase/client"
import { logger } from "@/infrastructure/logger"
import { SessionUser } from "@/features/auth/domain/models"
import { getProfile } from "@/features/auth/presentation/utils/api-client"
import { ProfileResponse } from "@/features/auth/presentation/controllers/profileController"

const supabase = createClient()

type AuthContextType = {
  user: SessionUser|null
  setUser: React.Dispatch<React.SetStateAction<SessionUser|null>>
}

const AuthContext = createContext({} as AuthContextType)

type Props = { children: React.ReactNode }
export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<SessionUser|null>(null)

  useEffect(() => {
    supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session) {
        const { user } = session
        /* Await callback function could create a dead-lock inside onAuthStateChange
         * Using setTimeout avoid that dead-lock, so after switching browser tabs it will still work
         * See https://github.com/supabase/supabase/pull/19902/files
         */
        setTimeout(async () => {
          try {
            const response = await getProfile()
            const result: ProfileResponse = await response.json()
            if (!result.success) {
              setUser({ ...user })
              return
            }
            setUser({ ...user, display_name: result.profile?.displayName })
          } catch (error) {
            logger("error", "Failed to get profile.", {
              userId: user.id,
              filename: __filename,
              error,
            })
            setUser(prev => ({ ...prev, ...user }))
          }
        })
      } else {
        setUser(null)
      }
    })
  }, [])
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
