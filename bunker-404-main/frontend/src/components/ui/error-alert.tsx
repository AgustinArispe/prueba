"use client"

import { Shield, Wifi, AlertCircle, Clock, X} from "lucide-react"
import { useState } from "react"

export type ErrorType = "auth" | "network" | "server" | "validation" | "timeout" | "general"

interface ErrorAlertProps {
  type: ErrorType
  message: string
  onDismiss?: () => void
  showDismiss?: boolean
}

const errorConfig = {
  auth: {
    icon: Shield,
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    textColor: "text-red-700",
    iconColor: "text-red-500",
    title: "Error de Autenticación",
  },
  network: {
    icon: Wifi,
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    textColor: "text-orange-700",
    iconColor: "text-orange-500",
    title: "Error de Conexión",
  },
  server: {
    icon: AlertCircle,
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
    textColor: "text-red-700",
    iconColor: "text-red-500",
    title: "Error del Servidor",
  },
  validation: {
    icon: AlertCircle,
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    textColor: "text-amber-700",
    iconColor: "text-amber-500",
    title: "Error de Validación",
  },
  timeout: {
    icon: Clock,
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    textColor: "text-blue-700",
    iconColor: "text-blue-500",
    title: "Tiempo Agotado",
  },
  general: {
    icon: AlertCircle,
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
    textColor: "text-gray-700",
    iconColor: "text-gray-500",
    title: "Error",
  },
}

export function ErrorAlert({ type, message, onDismiss, showDismiss = true }: ErrorAlertProps) {
  const [isVisible, setIsVisible] = useState(true)
  const config = errorConfig[type]
  const Icon = config.icon

  const handleDismiss = () => {
    setIsVisible(false)
    onDismiss?.()
  }

  if (!isVisible) return null

  return (
    <div
      className={`rounded-lg p-4 border ${config.bgColor} ${config.borderColor} animate-slide-down`}
      role="alert"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 ${config.iconColor}`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-sm font-semibold ${config.textColor} mb-1`}>{config.title}</h3>
          <p className={`text-sm ${config.textColor}`}>{message}</p>
        </div>
        {showDismiss && (
          <button
            onClick={handleDismiss}
            className={`flex-shrink-0 ${config.textColor} hover:opacity-70 transition-opacity`}
            aria-label="Cerrar mensaje"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  )
}

