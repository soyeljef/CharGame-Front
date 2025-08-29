"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, useEffect, Suspense } from "react"
import { MessageSquare, Mail, ArrowLeft, AlertCircle, Check, RefreshCw, Loader } from "lucide-react"

function VerifyEmailContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [token, setToken] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [isResending, setIsResending] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [verified, setVerified] = useState(false)

  useEffect(() => {
    const tokenFromUrl = searchParams.get("token")
    if (tokenFromUrl) {
      setToken(tokenFromUrl)
      verifyEmail(tokenFromUrl)
    } else {
      setIsLoading(false)
      setError("Token de verificación no válido o faltante")
    }
  }, [searchParams])

  const verifyEmail = async (verificationToken: string) => {
    try {
      setIsLoading(true)

      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${API_URL}/api/auth/verify-email?token=${verificationToken}`, {
        method: "GET",
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Error al verificar el email")
      }

      setSuccess("¡Email verificado exitosamente!")
      setVerified(true)

      // Redirigir al dashboard después de un breve retraso
      setTimeout(() => {
        router.push("/dashboard")
      }, 3000)
    } catch (err: unknown) {
      console.error("Error verificando email:", err)

      if (err instanceof Error) {
        setError(err.message || "Ocurrió un error al verificar el email")
      } else {
        setError("Ocurrió un error al verificar el email")
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendVerification = async () => {
    try {
      setIsResending(true)
      setError("")

      // Obtener el token del usuario actual (necesitarías implementar esto)
      const token = localStorage.getItem("token")
      if (!token) {
        setError("No se pudo reenviar el email. Por favor, inicia sesión nuevamente.")
        return
      }

      const API_URL = process.env.NEXT_PUBLIC_API_URL
      const response = await fetch(`${API_URL}/api/auth/resend-verification`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Error al reenviar el email")
      }

      setSuccess("Email de verificación reenviado. Revisa tu bandeja de entrada.")
    } catch (err: unknown) {
      console.error("Error reenviando email:", err)

      if (err instanceof Error) {
        setError(err.message || "Ocurrió un error al reenviar el email")
      } else {
        setError("Ocurrió un error al reenviar el email")
      }
    } finally {
      setIsResending(false)
    }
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

          {/* Verify Email Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* Card Header */}
            <div
              className={`p-6 text-white ${
                verified
                  ? "bg-gradient-to-r from-green-500 to-green-600"
                  : error
                    ? "bg-gradient-to-r from-red-500 to-red-600"
                    : "bg-gradient-to-r from-[#0b3f41] to-[#124e50]"
              }`}
            >
              <h1 className="text-2xl font-bold">
                {isLoading ? "Verificando Email..." : verified ? "¡Email Verificado!" : "Verificación de Email"}
              </h1>
              <p className={`mt-1 ${verified ? "text-green-100" : error ? "text-red-100" : "text-teal-100"}`}>
                {isLoading
                  ? "Por favor espera mientras verificamos tu email"
                  : verified
                    ? "Tu cuenta ha sido activada exitosamente"
                    : error
                      ? "Hubo un problema con la verificación"
                      : "Verificando tu dirección de correo electrónico"}
              </p>
            </div>

            {/* Card Body */}
            <div className="p-8">
              {isLoading ? (
                <div className="text-center">
                  <Loader className="h-12 w-12 animate-spin text-[#0b3f41] mx-auto mb-4" />
                  <p className="text-gray-600">Verificando tu email...</p>
                </div>
              ) : verified ? (
                <>
                  <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-lg flex items-start">
                    <Check className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">¡Verificación exitosa!</p>
                      <p className="text-sm mt-1">{success}</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg mb-6">
                    <h3 className="font-medium text-blue-900 mb-2">¡Bienvenido a ChatGame!</h3>
                    <p className="text-sm text-blue-800">
                      Tu cuenta ha sido verificada y activada. Serás redirigido al dashboard en unos segundos.
                    </p>
                  </div>

                  <div className="text-center">
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#0b3f41] to-[#124e50] text-white rounded-xl hover:from-[#124e50] hover:to-[#0b3f41] transition duration-300 font-medium"
                    >
                      Ir al Dashboard
                    </Link>
                  </div>
                </>
              ) : error ? (
                <>
                  <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-lg flex items-start">
                    <AlertCircle className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-medium">Error de verificación</p>
                      <p className="text-sm mt-1">{error}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-yellow-50 p-4 rounded-lg">
                      <h3 className="font-medium text-yellow-900 mb-2">Posibles soluciones:</h3>
                      <ul className="text-sm text-yellow-800 space-y-1">
                        <li>• El enlace puede haber expirado (válido por 24 horas)</li>
                        <li>• El enlace ya fue utilizado anteriormente</li>
                        <li>• Puede haber un error en el enlace</li>
                      </ul>
                    </div>

                    <div className="text-center space-y-3">
                      <button
                        onClick={handleResendVerification}
                        disabled={isResending}
                        className={`inline-flex items-center px-6 py-3 bg-gradient-to-r from-[#0b3f41] to-[#124e50] text-white rounded-xl hover:from-[#124e50] hover:to-[#0b3f41] transition duration-300 font-medium ${
                          isResending ? "opacity-70 cursor-not-allowed" : ""
                        }`}
                      >
                        {isResending ? (
                          <>
                            <Loader className="h-4 w-4 mr-2 animate-spin" />
                            Reenviando...
                          </>
                        ) : (
                          <>
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Reenviar email de verificación
                          </>
                        )}
                      </button>

                      <p className="text-gray-600 text-sm">
                        ¿Necesitas ayuda?{" "}
                        <Link href="/login" className="text-[#0b3f41] hover:underline">
                          Volver al login
                        </Link>
                      </p>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          </div>

          {/* Help Box */}
          {!verified && (
            <div className="mt-8 bg-white p-6 rounded-xl shadow-md border border-gray-100">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-50 rounded-full p-3 flex-shrink-0">
                  <Mail className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">¿Problemas con la verificación?</h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Si continúas teniendo problemas, revisa que el enlace esté completo o solicita un nuevo email de
                    verificación.
                  </p>
                </div>
              </div>
            </div>
          )}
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

export default function VerifyEmail() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <VerifyEmailContent />
    </Suspense>
  )
}
