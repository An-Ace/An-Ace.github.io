import { toast } from 'vue3-toastify'

export const useToast = () => {
  const addToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info', duration = 4000) => {
    toast(message, { type, autoClose: duration })
  }

  const success = (message: string, duration = 4000) => {
    toast.success(message, { autoClose: duration })
  }
  const error = (message: string, duration = 4000) => {
    toast.error(message, { autoClose: duration })
  }
  const info = (message: string, duration = 4000) => {
    toast.info(message, { autoClose: duration })
  }
  const warning = (message: string, duration = 4000) => {
    toast.warning(message, { autoClose: duration })
  }

  return {
    toasts: [],
    addToast,
    removeToast: () => {},
    success,
    error,
    info,
    warning
  }
}
