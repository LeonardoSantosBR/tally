import { create } from 'zustand'
import { createClosure, listClosures } from '../services'
import { ApiError } from '../services/api'
import type { ClosuresStore } from '../types'

const messageOf = (error: unknown) =>
  error instanceof ApiError ? error.message : 'Algo deu errado. Tente de novo.'

export const useClosuresStore = create<ClosuresStore>((set) => ({
  closures: [],
  status: 'idle',
  error: null,
  saving: false,

  fetchClosures: async () => {
    set({ status: 'loading', error: null })

    try {
      const { results } = await listClosures()

      set({ closures: results, status: 'success' })
    } catch (error) {
      set({ status: 'error', error: messageOf(error) })
    }
  },

  saveClosure: async (payload) => {
    set({ saving: true, error: null })

    try {
      const created = await createClosure(payload)

      set((state) => ({ closures: [created, ...state.closures], saving: false }))

      return created
    } catch (error) {
      set({ saving: false, error: messageOf(error) })

      return null
    }
  },

  clearError: () => set({ error: null }),
}))
