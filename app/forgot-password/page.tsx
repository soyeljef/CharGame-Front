"use client"

import type React from "react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { MessageSquare, Mail, ArrowLeft, AlertCircle, Check, Send } from "lucide-react"

export default function ForgotPassword() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [emailSent, setEmailSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Resetear estados
    setError("")
    setSuccess("")

    // Validación básica
    if (!email) {
      setError("Por favor, ingresa tu correo electrónico")
      return
    }

    try {
      setIsLoading(true)

      // Hacer la petición al backend
      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Error al enviar el email")
      }

      // Mostrar mensaje de éxito
      setSuccess(data.message)
      setEmailSent(true)
    } catch (err: unknown) {
      console.error("Error enviando email:", err)

      if (err instanceof Error) {
        setError(err.message || "Ocurrió un error al enviar el email")
      } else {
        setError("Ocurrió un error al enviar el email")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendEmail = async () => {
    // Resetear el estado y reenviar
    setEmailSent(false)
    setSuccess("")
    setError("")
    await handleSubmit({ preventDefault: () => {} } as React.FormEvent)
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

          {/* Forgot Password Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-[#0b3f41] to-[#124e50] p-6 text-white">
              <h1 className="text-2xl font-bold">{emailSent ? "Email Enviado" : "Recuperar Contraseña"}</h1>
              <p className="text-teal-100 mt-1">
                {emailSent ? "Revisa tu bandeja de entrada" : "Te enviaremos un enlace para restablecer tu contraseña"}
              </p>
            </div>

            {/* Card Body */}
            <div className="p-8">
              {!emailSent ? (
                <>
                  {/* Mensajes de error */}
                  {error && (
                    <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-lg flex items-start">
                      <AlertCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                      <p>{error}</p>
                    </div>
                  )}

                  <div className="mb-6">
                    <p className="text-gray-600 text-sm">
                      Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Correo electrónico
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Mail className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                          placeholder="tu@email.com"
                          disabled={isLoading}
                        />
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
                        "Enviando..."
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Enviar enlace de recuperación
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <>
                  {/* Success message */}
                  <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-lg flex items-start">
                    <Check className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">¡Email enviado exitosamente!</p>
                      <p className="text-sm mt-1">{success}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-medium text-blue-900 mb-2">Próximos pasos:</h3>
                      <ol className="text-sm text-blue-800 space-y-1">
                        <li>
                          1. Revisa tu bandeja de entrada en <strong>{email}</strong>
                        </li>
                        <li>2. Busca un email de ChatGame</li>
                        <li>3. Haz clic en el enlace para restablecer tu contraseña</li>
                        <li>4. El enlace expirará en 1 hora por seguridad</li>
                      </ol>
                    </div>

                    <div className="text-center">
                      <p className="text-gray-600 text-sm mb-4">¿No recibiste el email?</p>
                      <button
                        onClick={handleResendEmail}
                        className="text-[#0b3f41] hover:underline font-medium"
                        disabled={isLoading}
                      >
                        Reenviar email
                      </button>
                    </div>
                  </div>
                </>
              )}

              {/* Divider */}
              <div className="mt-8 flex items-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="px-4 text-gray-500 text-sm">O</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              {/* Back to Login */}
              <div className="mt-6 text-center">
                <p className="text-gray-600 text-sm">
                  ¿Recordaste tu contraseña?{" "}
                  <Link href="/login" className="text-[#0b3f41] font-medium hover:underline">
                    Iniciar sesión
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Help Box */}
          <div className="mt-8 bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-50 rounded-full p-3 flex-shrink-0">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">¿Problemas con el email?</h3>
                <p className="text-gray-600 text-sm mt-1">
                  Revisa tu carpeta de spam o correo no deseado. Si aún no lo encuentras, intenta reenviar el email.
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
