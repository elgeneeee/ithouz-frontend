import { create } from 'zustand'
import { User } from '@/app/columns'

type UserStore = {
  users: User[];
  setUsers: (newUsers: User[]) => void
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  setUsers: (newUsers: User[]) => set({ users: newUsers }),
}))
