"use client"

import type React from "react"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect, Suspense } from "react"
import { MessageSquare, Lock, Eye, EyeOff, ArrowLeft, AlertCircle, Check, Shield } from "lucide-react"

function ResetPasswordContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [token, setToken] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [tokenValid, setTokenValid] = useState(true)

  useEffect(() => {
    const tokenFromUrl = searchParams.get("token")
    if (tokenFromUrl) {
      setToken(tokenFromUrl)
    } else {
      setTokenValid(false)
      setError("Token de recuperación no válido o faltante")
    }
  }, [searchParams])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Resetear estados
    setError("")
    setSuccess("")

    // Validaciones básicas
    if (!password || !confirmPassword) {
      setError("Por favor, completa todos los campos")
      return
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden")
      return
    }

    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres")
      return
    }

    try {
      setIsLoading(true)

      // Hacer la petición al backend
      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${API_URL}/api/auth/reset-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token,
          password,
          confirmPassword,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Error al restablecer la contraseña")
      }

      // Mostrar mensaje de éxito
      setSuccess("¡Contraseña restablecida exitosamente! Redirigiendo al login...")

      // Redirigir al login después de un breve retraso
      setTimeout(() => {
        router.push("/login")
      }, 2000)
    } catch (err: unknown) {
      console.error("Error restableciendo contraseña:", err)

      if (err instanceof Error) {
        setError(err.message || "Ocurrió un error al restablecer la contraseña")
      } else {
        setError("Ocurrió un error al restablecer la contraseña")
      }
    } finally {
      setIsLoading(false)
    }
  }

  if (!tokenValid) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex flex-col">
        {/* Header */}
        <header className="w-full bg-[#0b3f41] bg-gradient-to-r from-[#0b3f41] to-[#124e50] text-white p-4">
          <div className="container mx-auto">
            <Link href="/" className="flex items-center space-x-2 w-fit">
              <div className="bg-white rounded-full p-1.5">
                <MessageSquare className="h-5 w-5 text-[#0b3f41]" />
              </div>
              <span className="text-lg font-bold">ChatGame</span>
            </Link>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <div className="bg-gradient-to-r from-red-500 to-red-600 p-6 text-white">
                <h1 className="text-2xl font-bold">Enlace No Válido</h1>
                <p className="text-red-100 mt-1">El enlace de recuperación no es válido o ha expirado</p>
              </div>

              <div className="p-8 text-center">
                <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-lg">
                  <AlertCircle className="h-8 w-8 mx-auto mb-2" />
                  <p className="font-medium">Enlace de recuperación inválido</p>
                  <p className="text-sm mt-1">
                    El enlace puede haber expirado o ser incorrecto. Por favor, solicita un nuevo enlace de
                    recuperación.
                  </p>
                </div>

                <Link
                  href="/forgot-password"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#0b3f41] to-[#124e50] text-white rounded-xl hover:from-[#124e50] hover:to-[#0b3f41] transition duration-300 font-medium"
                >
                  Solicitar nuevo enlace
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex flex-col">
      {/* Header */}
      <header className="w-full bg-[#0b3f41] bg-gradient-to-r from-[#0b3f41] to-[#124e50] text-white p-4">
        <div className="container mx-auto">
          <Link href="/" className="flex items-center space-x-2 w-fit">
            <div className="bg-white rounded-full p-1.5">
              <MessageSquare className="h-5 w-5 text-[#0b3f41]" />
            </div>
            <span className="text-lg font-bold">ChatGame</span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Back to login link */}
          <Link
            href="/login"
            className="inline-flex items-center text-[#0b3f41] hover:text-teal-700 mb-6 transition duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al inicio de sesión
          </Link>

          {/* Reset Password Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-[#0b3f41] to-[#124e50] p-6 text-white">
              <h1 className="text-2xl font-bold">Restablecer Contraseña</h1>
              <p className="text-teal-100 mt-1">Crea una nueva contraseña segura</p>
            </div>

            {/* Card Body */}
            <div className="p-8">
              {/* Mensajes de error o éxito */}
              {error && (
                <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-lg flex items-start">
                  <AlertCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              {success && (
                <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-lg flex items-start">
                  <Check className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                  <p>{success}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Password Field */}
                <div className="space-y-2">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Nueva contraseña
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                      placeholder="••••••••"
                      disabled={isLoading}
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-gray-400 hover:text-gray-600 focus:outline-none"
                        disabled={isLoading}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500">La contraseña debe tener al menos 6 caracteres</p>
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-2">
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                    Confirmar nueva contraseña
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                      placeholder="••••••••"
                      disabled={isLoading}
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="text-gray-400 hover:text-gray-600 focus:outline-none"
                        disabled={isLoading}
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={`w-full py-3 px-4 bg-gradient-to-r from-[#0b3f41] to-[#124e50] hover:from-[#124e50] hover:to-[#0b3f41] text-white rounded-xl transition duration-300 font-medium shadow-md flex items-center justify-center ${
                    isLoading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    "Restableciendo..."
                  ) : (
                    <>
                      <Shield className="h-4 w-4 mr-2" />
                      Restablecer contraseña
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Security Info */}
          <div className="mt-8 bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-green-50 rounded-full p-3 flex-shrink-0">
                <Shield className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Seguridad</h3>
                <p className="text-gray-600 text-sm mt-1">
                  Tu nueva contraseña será encriptada y almacenada de forma segura. Recomendamos usar una contraseña
                  única y fuerte.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6">
        <div className="container mx-auto px-4 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} ChatGame. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  )
}

export default function ResetPassword() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ResetPasswordContent />
    </Suspense>
  )
}
