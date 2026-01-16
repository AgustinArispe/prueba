"use client"

interface PasswordStrengthProps {
  password: string
  show: boolean
}

export function PasswordStrength({ password, show }: PasswordStrengthProps) {
  if (!show || !password) return null

  const checks = [
    { label: "Al menos 6 caracteres", valid: password.length >= 6 },
    { label: "Contiene números", valid: /\d/.test(password) },
    { label: "Contiene letras", valid: /[a-zA-Z]/.test(password) },
  ]

  const strength = checks.filter((check) => check.valid).length
  const strengthColors = ["bg-red-400", "bg-yellow-400", "bg-green-400"]
  const strengthLabels = ["Débil", "Media", "Fuerte"]

  return (
    <div className="mt-2 space-y-2">
      <div className="flex items-center gap-2">
        <div className="flex gap-1 flex-1">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded ${
                index < strength ? strengthColors[strength - 1] : "bg-gray-200"
              } transition-colors duration-200`}
            />
          ))}
        </div>
        <span className="text-xs text-gray-600">{strength > 0 ? strengthLabels[strength - 1] : ""}</span>
      </div>
      <div className="space-y-1">
        {checks.map((check, index) => (
          <div key={index} className="flex items-center gap-2 text-xs">
            <div
              className={`w-2 h-2 rounded-full ${
                check.valid ? "bg-green-400" : "bg-gray-300"
              } transition-colors duration-200`}
            />
            <span className={check.valid ? "text-green-600" : "text-gray-500"}>{check.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

