"use client"

import type React from "react"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { MessageSquare, Mail, Lock, Eye, EyeOff, ArrowLeft, AlertCircle, Check } from "lucide-react"

export default function Login() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)

  // Estados para manejar el proceso de inicio de sesión
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Resetear estados
    setError("")
    setSuccess("")

    // Validación básica
    if (!email || !password) {
      setError("Por favor, completa todos los campos")
      return
    }

    try {
      setIsLoading(true)

      // Hacer la petición al backend
      const API_URL = process.env.NEXT_PUBLIC_API_URL;
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        // credentials: "include", // Importante para recibir cookies
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || "Error al iniciar sesión")
      }

      // Guardar el token en localStorage (opcional, ya que también usamos cookies)
      if (data.token) {
        localStorage.setItem("token", data.token)
      }

      // Mostrar mensaje de éxito
      setSuccess("¡Inicio de sesión exitoso! Redirigiendo...")

      // Redirigir al dashboard después de un breve retraso
      setTimeout(() => {
        router.push("/dashboard")
      }, 1500)
    } catch (err: unknown) {
      console.error("Error de inicio de sesión:", err)

      // Verificar el tipo de error antes de acceder a sus propiedades
      if (err instanceof Error) {
        setError(err.message || "Ocurrió un error durante el inicio de sesión")
      } else {
        setError("Ocurrió un error durante el inicio de sesión")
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

          {/* Login Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-[#0b3f41] to-[#124e50] p-6 text-white">
              <h1 className="text-2xl font-bold">Iniciar Sesión</h1>
              <p className="text-teal-100 mt-1">Accede a tu cuenta de ChatGame</p>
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
                  <div className="flex justify-between">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                      Contraseña
                    </label>
                    <Link href="/forgot-password" className="text-sm text-[#0b3f41] hover:underline">
                      ¿Olvidaste tu contraseña?
                    </Link>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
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

                {/* Remember Me */}
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 text-[#0b3f41] focus:ring-[#0b3f41] border-gray-300 rounded"
                    disabled={isLoading}
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                    Recordarme
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className={`w-full py-3 px-4 bg-gradient-to-r from-[#0b3f41] to-[#124e50] hover:from-[#124e50] hover:to-[#0b3f41] text-white rounded-xl transition duration-300 font-medium shadow-md flex items-center justify-center ${
                    isLoading ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                  disabled={isLoading}
                >
                  {isLoading ? "Procesando..." : "Iniciar Sesión"}
                </button>
              </form>

              {/* Divider */}
              <div className="mt-8 flex items-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="px-4 text-gray-500 text-sm">O</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              {/* Register Button */}
              <div className="mt-6">
                <Link href="/register">
                  <button className="w-full py-3 px-4 border-2 border-[#0b3f41] text-[#0b3f41] hover:bg-[#0b3f41] hover:text-white rounded-xl transition duration-300 font-medium flex items-center justify-center">
                    Crear una cuenta nueva
                  </button>
                </Link>
                <p className="text-center text-gray-500 text-sm mt-3">
                  ¿No tienes una cuenta? Regístrate y obtén tu primera conexión gratis.
                </p>
              </div>
            </div>
          </div>

          {/* Promo Box */}
          <div className="mt-8 bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="flex items-start space-x-4">
              <div className="bg-teal-50 rounded-full p-3">
                <MessageSquare className="h-6 w-6 text-[#0b3f41]" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Primera conexión gratis</h3>
                <p className="text-gray-600 text-sm mt-1">
                  Al registrarte, obtienes tu primera conexión de WhatsApp completamente gratis.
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
