"use client"

import type React from "react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { MessageSquare, Mail, Lock, User, Eye, EyeOff, ArrowLeft, Check, AlertCircle } from "lucide-react"

export default function Register() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [agreeTerms, setAgreeTerms] = useState(false)

  // Estados para manejar el proceso de registro
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Resetear estados
    setError("")
    setSuccess("")

    // Validaciones básicas
    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden")
      return
    }

    if (!agreeTerms) {
      setError("Debes aceptar los términos y condiciones")
      return
    }

    try {
      setIsLoading(true)

      // Enviar datos al backend
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          confirmPassword,
        }),
        credentials: "include", // Para que las cookies se envíen/reciban correctamente
      })

      const data = await response.json()

      if (!response.ok) {
        // Mostrar mensaje de error específico del servidor
        throw new Error(data.message || "Error al registrar usuario")
      }

      // Registro exitoso
      setSuccess("¡Registro exitoso! Redirigiendo...")

      // Guardar el token en localStorage (opcional, ya que también usamos cookies)
      if (data.token) {
        localStorage.setItem("token", data.token)
      }

      // Redirigir después de un breve retraso
      setTimeout(() => {
        router.push("/login") // O redirigir al dashboard si prefieres
      }, 1500)
    } catch (err: unknown) {
      console.error("Error de registro:", err)

      // Verificar el tipo de error antes de acceder a sus propiedades
      if (err instanceof Error) {
        // Si el error es específico sobre email ya registrado, mostrar mensaje más amigable
        if (err.message.includes("ya está registrado")) {
          setError(`El correo ${email} ya está registrado. Por favor, utiliza otro correo o inicia sesión.`)
        } else {
          setError(err.message || "Ocurrió un error durante el registro. Por favor, intenta de nuevo.")
        }
      } else {
        setError("Ocurrió un error durante el registro. Por favor, intenta de nuevo.")
      }
    } finally {
      setIsLoading(false)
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
          {/* Back to home link */}
          <Link
            href="/"
            className="inline-flex items-center text-[#0b3f41] hover:text-teal-700 mb-6 transition duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver a inicio
          </Link>

          {/* Register Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-[#0b3f41] to-[#124e50] p-6 text-white">
              <h1 className="text-2xl font-bold">Crear Cuenta</h1>
              <p className="text-teal-100 mt-1">Únete a ChatGame y obtén tu primera conexión gratis</p>
            </div>

            {/* Card Body */}
            <div className="p-8">
              {/* Mensajes de éxito o error */}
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
                {/* Name Field */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Nombre completo
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                      placeholder="Tu nombre"
                      disabled={isLoading}
                    />
                  </div>
                </div>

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

                {/* Password Field */}
                <div className="space-y-2">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                    Contraseña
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
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-2">
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
                    Confirmar contraseña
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

                {/* Terms and Conditions */}
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="terms"
                      name="terms"
                      type="checkbox"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="h-4 w-4 text-[#0b3f41] focus:ring-[#0b3f41] border-gray-300 rounded"
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="terms" className="text-gray-600">
                      Acepto los{" "}
                      <Link href="/terms" className="text-[#0b3f41] hover:underline">
                        Términos y Condiciones
                      </Link>{" "}
                      y la{" "}
                      <Link href="/privacy" className="text-[#0b3f41] hover:underline">
                        Política de Privacidad
                      </Link>
                    </label>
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
                  {isLoading ? "Procesando..." : "Crear Cuenta"}
                </button>
              </form>

              {/* Divider */}
              <div className="mt-8 flex items-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="px-4 text-gray-500 text-sm">O</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              {/* Login Link */}
              <div className="mt-6 text-center">
                <p className="text-gray-600">
                  ¿Ya tienes una cuenta?{" "}
                  <Link href="/login" className="text-[#0b3f41] font-medium hover:underline">
                    Inicia sesión
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Promo Box */}
          <div className="mt-8 bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-teal-50 rounded-full p-3 flex-shrink-0">
                <Check className="h-6 w-6 text-[#0b3f41]" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Beneficios de registrarte</h3>
                <p className="text-gray-600 text-sm mt-1">
                  Al crear tu cuenta, obtienes tu primera conexión de WhatsApp completamente gratis y acceso a todas las
                  funcionalidades de ChatGame.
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
