export interface User {
  id: string
  email: string
  name: string
  role: "patient" | "practitioner"
  createdAt: string
  hasCompletedOnboarding?: boolean
  constitutionType?: "vata" | "pitta" | "kapha"
  constitutionScores?: {
    vata: number
    pitta: number
    kapha: number
  }
  preferences?: {
    notifications: boolean
    dailyReminders: boolean
    weeklyReports: boolean
  }
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

class AuthService {
  private storageKey = "ayursutra_auth"

  getAuthState(): AuthState {
    if (typeof window === "undefined") {
      return { user: null, isAuthenticated: false }
    }

    try {
      const stored = localStorage.getItem(this.storageKey)
      if (stored) {
        const authState = JSON.parse(stored)
        return authState
      }
    } catch (error) {
      console.error("Error reading auth state:", error)
    }

    return { user: null, isAuthenticated: false }
  }

  setAuthState(authState: AuthState): void {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(this.storageKey, JSON.stringify(authState))
    } catch (error) {
      console.error("Error saving auth state:", error)
    }
  }

  updateUserProfile(updates: Partial<User>): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const currentAuth = this.getAuthState()
        if (!currentAuth.user) {
          reject(new Error("No authenticated user"))
          return
        }

        const updatedUser = { ...currentAuth.user, ...updates }

        // Update in stored users
        const users = this.getStoredUsers()
        const userIndex = users.findIndex((u) => u.id === updatedUser.id)
        if (userIndex !== -1) {
          users[userIndex] = updatedUser
          this.setStoredUsers(users)
        }

        // Update auth state
        const newAuthState: AuthState = {
          user: updatedUser,
          isAuthenticated: true,
        }
        this.setAuthState(newAuthState)

        resolve(updatedUser)
      }, 500)
    })
  }

  login(email: string, password: string): Promise<User> {
    return new Promise((resolve, reject) => {
      // Simulate API call
      setTimeout(() => {
        // Check if user exists in localStorage
        const users = this.getStoredUsers()
        const user = users.find((u) => u.email === email)

        if (user && this.verifyPassword(email, password)) {
          const authState: AuthState = {
            user,
            isAuthenticated: true,
          }
          this.setAuthState(authState)
          resolve(user)
        } else {
          reject(new Error("Invalid credentials"))
        }
      }, 1000)
    })
  }

  register(name: string, email: string, password: string, role: "patient" | "practitioner"): Promise<User> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const users = this.getStoredUsers()

        // Check if user already exists
        if (users.find((u) => u.email === email)) {
          reject(new Error("User already exists"))
          return
        }

        const newUser: User = {
          id: Date.now().toString(),
          email,
          name,
          role,
          createdAt: new Date().toISOString(),
          hasCompletedOnboarding: false,
          preferences: {
            notifications: true,
            dailyReminders: true,
            weeklyReports: false,
          },
        }

        // Store user
        users.push(newUser)
        this.setStoredUsers(users)

        // Store password separately (in real app, this would be hashed)
        this.storePassword(email, password)

        // Set auth state
        const authState: AuthState = {
          user: newUser,
          isAuthenticated: true,
        }
        this.setAuthState(authState)

        resolve(newUser)
      }, 1000)
    })
  }

  logout(): void {
    const authState: AuthState = {
      user: null,
      isAuthenticated: false,
    }
    this.setAuthState(authState)
  }

  private getStoredUsers(): User[] {
    if (typeof window === "undefined") return []

    try {
      const stored = localStorage.getItem("ayursutra_users")
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  }

  private setStoredUsers(users: User[]): void {
    if (typeof window === "undefined") return
    localStorage.setItem("ayursutra_users", JSON.stringify(users))
  }

  private storePassword(email: string, password: string): void {
    if (typeof window === "undefined") return
    // In a real app, passwords would be hashed
    const passwords = this.getStoredPasswords()
    passwords[email] = password
    localStorage.setItem("ayursutra_passwords", JSON.stringify(passwords))
  }

  private getStoredPasswords(): Record<string, string> {
    if (typeof window === "undefined") return {}

    try {
      const stored = localStorage.getItem("ayursutra_passwords")
      return stored ? JSON.parse(stored) : {}
    } catch {
      return {}
    }
  }

  private verifyPassword(email: string, password: string): boolean {
    const passwords = this.getStoredPasswords()
    return passwords[email] === password
  }
}

export const authService = new AuthService()
