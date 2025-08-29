"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { MessageSquare, Settings, LogOut, Bell, Search, Menu, X, ChevronDown, Plus, CreditCard, HelpCircle, Home, Info, QrCode, Smartphone, AlertCircle, Check, Globe, LinkIcon, User } from 'lucide-react'

// Definición de interfaces para un tipado más estricto
interface UserType {
  name: string
  email: string
  createdAt: string
  [key: string]: unknown // Más seguro que 'any'
}

interface Session {
  id: string
  name: string
  status: "connected" | "disconnected" | "pending"
  isActive: boolean
  isFree: boolean
  createdAt: string
}

export default function Dashboard() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<UserType | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("home")
  const [sessions, setSessions] = useState<Session[]>([])
  const [showAddSessionModal, setShowAddSessionModal] = useState(false)
  const [showConnectModal, setShowConnectModal] = useState(false)
  const [showGoHighLevelModal, setShowGoHighLevelModal] = useState(false)
  const [isGoHighLevelConnected, setIsGoHighLevelConnected] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    // Verificar si el usuario está autenticado
    const token = localStorage.getItem("token")

    if (!token) {
      // Si no hay token, redirigir al login
      router.push("/login")
      return
    }

    // Obtener datos del usuario desde el backend
    const fetchUserData = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL
        const response = await fetch(`${API_URL}/api/auth/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          credentials: "include",
        })

        if (!response.ok) {
          throw new Error("No autorizado")
        }

        const userData = await response.json()

        // Asumimos que el backend devuelve los datos en userData.data
        setUser(userData.data || userData)

        // Simulamos sesiones para la demostración
        // En una implementación real, esto vendría del backend
        setSessions([
          {
            id: "free-session",
            name: "WhatsApp Principal",
            status: "disconnected", // connected, disconnected, pending
            isActive: false,
            isFree: true,
            createdAt: new Date().toISOString(),
          },
        ])

        // Verificar si el usuario tiene una cuenta de Go High Level conectada
        // En una implementación real, esto vendría del backend
        setIsGoHighLevelConnected(false)

        setIsLoading(false)
      } catch (error) {
        console.error("Error al obtener datos del usuario:", error)
        // Si hay un error, eliminar el token y redirigir al login
        localStorage.removeItem("token")
        router.push("/login")
      }
    }

    fetchUserData()
  }, [router])

  const handleLogout = async () => {
    try {
      // Llamar al endpoint de logout
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      })

      // Eliminar token del localStorage
      localStorage.removeItem("token")

      // Redirigir al login
      router.push("/login")
    } catch (error) {
      console.error("Error al cerrar sesión:", error)
      setError("Error al cerrar sesión. Inténtalo de nuevo.")
    }
  }

  const handleAddSession = () => {
    if (!isGoHighLevelConnected) {
      setError("Debes conectar tu subcuenta de Go High Level antes de añadir una conexión de WhatsApp.")
      return
    }
    setShowAddSessionModal(true)
  }

  const handleConnectWhatsApp = (sessionId: string) => {
    // Verificar si el usuario tiene una cuenta de Go High Level conectada
    if (!isGoHighLevelConnected) {
      setError("Debes conectar tu subcuenta de Go High Level antes de conectar WhatsApp.")
      return
    }

    // Aquí iría la lógica para conectar WhatsApp
    // Usamos sessionId para identificar qué sesión conectar
    console.log(`Conectando sesión: ${sessionId}`)
    setShowConnectModal(true)
  }

  const handleConnectGoHighLevel = () => {
    // Obtener el userId del usuario actual
    const userId = user?.id || user?._id || ""
    
    // Crear un state que incluya el userId (codificado en base64)
    const state = Buffer.from(JSON.stringify({ userId })).toString("base64")
    
    // Configuración de OAuth 2.0
    const CLIENT_ID = process.env.NEXT_PUBLIC_GHL_CLIENT_ID
    const REDIRECT_URI = encodeURIComponent(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/oauth-callback`)
    
    // Usar los scopes configurados en el marketplace
    const SCOPES = encodeURIComponent(
      "contacts.readonly conversations.write conversations.readonly " +
      "conversations/message.readonly conversations/message.write " +
      "conversations/livechat.write contacts.write locations.readonly"
    )
    
    // Construir la URL de autorización incluyendo el state
    const authUrl = `https://marketplace.gohighlevel.com/oauth/chooselocation?response_type=code&client_id=${CLIENT_ID}&redirect_uri=${REDIRECT_URI}&scope=${SCOPES}&state=${state}`
    
    // Redirigir al usuario a la página de autorización
    window.location.href = authUrl
  }

  const handleConfirmGoHighLevelConnect = () => {
    // Aquí iría la lógica para conectar Go High Level
    // En una implementación real, esto haría una petición al backend

    setIsGoHighLevelConnected(true)
    setShowGoHighLevelModal(false)
    setSuccess("Subcuenta de Go High Level conectada correctamente. Ahora puedes conectar WhatsApp.")

    // Limpiar el mensaje de éxito después de 5 segundos
    setTimeout(() => {
      setSuccess("")
    }, 5000)
  }

  const handleConfirmAddSession = () => {
    // Verificar si el usuario tiene una cuenta de Go High Level conectada
    if (!isGoHighLevelConnected) {
      setError("Debes conectar tu subcuenta de Go High Level antes de añadir una conexión de WhatsApp.")
      setShowAddSessionModal(false)
      return
    }

    // Aquí iría la lógica para añadir una nueva sesión
    // En una implementación real, esto haría una petición al backend

    const newSession: Session = {
      id: `session-${Date.now()}`,
      name: `WhatsApp ${sessions.length + 1}`,
      status: "disconnected",
      isActive: false,
      isFree: false,
      createdAt: new Date().toISOString(),
    }

    setSessions([...sessions, newSession])
    setShowAddSessionModal(false)
    setSuccess("Sesión añadida correctamente. Se te cobrará $5 al mes por esta conexión adicional.")

    // Limpiar el mensaje de éxito después de 5 segundos
    setTimeout(() => {
      setSuccess("")
    }, 5000)
  }

  const handleConfirmConnect = () => {
    // Verificar si el usuario tiene una cuenta de Go High Level conectada
    if (!isGoHighLevelConnected) {
      setError("Debes conectar tu subcuenta de Go High Level antes de conectar WhatsApp.")
      setShowConnectModal(false)
      return
    }

    // Aquí iría la lógica para conectar WhatsApp
    // En una implementación real, esto haría una petición al backend

    // Actualizamos el estado de la primera sesión (la gratuita)
    const updatedSessions = [...sessions]
    if (updatedSessions.length > 0) {
      updatedSessions[0].status = "connected"
      updatedSessions[0].isActive = true
      setSessions(updatedSessions)
      setShowConnectModal(false)
      setSuccess("WhatsApp conectado correctamente.")

      // Limpiar el mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSuccess("")
      }, 5000)
    } else {
      setError("No hay sesiones disponibles para conectar")
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0b3f41] mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-[#0b3f41] text-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/dashboard" className="flex items-center space-x-2">
                <div className="bg-white rounded-full p-1.5">
                  <MessageSquare className="h-6 w-6 text-[#0b3f41]" />
                </div>
                <span className="text-xl font-bold">ChatGame</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Buscar..."
                  className="py-2 pl-10 pr-4 rounded-full bg-[#124e50] text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-300 w-64"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-300" />
              </div>

              <button className="p-2 rounded-full hover:bg-[#124e50] transition duration-200 relative">
                <Bell className="h-6 w-6" />
                <span className="absolute top-0 right-0 h-3 w-3 bg-red-500 rounded-full border-2 border-[#0b3f41]"></span>
              </button>

              <div className="flex items-center space-x-2 group relative">
                <div className="h-8 w-8 rounded-full bg-teal-200 flex items-center justify-center text-[#0b3f41] font-medium">
                  {user?.name ? user.name.charAt(0) : "U"}
                </div>
                <span>{user?.name}</span>
                <ChevronDown className="h-4 w-4" />

                {/* Dropdown menu */}
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg overflow-hidden z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="p-3 border-b border-gray-100">
                    <p className="font-medium text-gray-900">{user?.name}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                  </div>
                  <ul className="py-2">
                    <li>
                      <Link
                        href="/dashboard/profile"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        <User className="h-4 w-4 mr-2" />
                        <span>Mi perfil</span>
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/dashboard/settings"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        <span>Configuración</span>
                      </Link>
                    </li>
                    <li>
                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        <span>Cerrar sesión</span>
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-[#124e50] transition duration-200"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0b3f41] text-white">
          <div className="container mx-auto px-4 py-4 space-y-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar..."
                className="w-full py-2 pl-10 pr-4 rounded-full bg-[#124e50] text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-300"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-300" />
            </div>

            <div className="flex items-center space-x-2 p-2">
              <div className="h-8 w-8 rounded-full bg-teal-200 flex items-center justify-center text-[#0b3f41] font-medium">
                {user?.name ? user.name.charAt(0) : "U"}
              </div>
              <span>{user?.name}</span>
            </div>

            <div className="border-t border-[#124e50] pt-4 space-y-2">
              <Link
                href="/dashboard"
                className="flex items-center space-x-2 p-2 w-full hover:bg-[#124e50] rounded-md transition duration-200"
              >
                <Home className="h-5 w-5" />
                <span>Inicio</span>
              </Link>

              <Link
                href="/dashboard/profile"
                className="flex items-center space-x-2 p-2 w-full hover:bg-[#124e50] rounded-md transition duration-200"
              >
                <User className="h-5 w-5" />
                <span>Mi perfil</span>
              </Link>

              <Link
                href="/dashboard/settings"
                className="flex items-center space-x-2 p-2 w-full hover:bg-[#124e50] rounded-md transition duration-200"
              >
                <Settings className="h-5 w-5" />
                <span>Configuración</span>
              </Link>

              <Link
                href="/dashboard/help"
                className="flex items-center space-x-2 p-2 w-full hover:bg-[#124e50] rounded-md transition duration-200"
              >
                <HelpCircle className="h-5 w-5" />
                <span>Ayuda</span>
              </Link>

              <button
                className="flex items-center space-x-2 p-2 w-full hover:bg-[#124e50] rounded-md transition duration-200"
                onClick={handleLogout}
              >
                <LogOut className="h-5 w-5" />
                <span>Cerrar sesión</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden md:block w-64 bg-white border-r border-gray-200 p-6">
          <nav className="space-y-8">
            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Principal</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setActiveTab("home")}
                    className={`flex items-center space-x-3 w-full text-left px-3 py-2 rounded-lg transition duration-200 ${
                      activeTab === "home"
                        ? "text-[#0b3f41] bg-teal-50 font-medium"
                        : "text-gray-700 hover:text-[#0b3f41] hover:bg-teal-50"
                    }`}
                  >
                    <Home className="h-5 w-5" />
                    <span>Inicio</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab("connections")}
                    className={`flex items-center space-x-3 w-full text-left px-3 py-2 rounded-lg transition duration-200 ${
                      activeTab === "connections"
                        ? "text-[#0b3f41] bg-teal-50 font-medium"
                        : "text-gray-700 hover:text-[#0b3f41] hover:bg-teal-50"
                    }`}
                  >
                    <Smartphone className="h-5 w-5" />
                    <span>Conexiones</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab("account")}
                    className={`flex items-center space-x-3 w-full text-left px-3 py-2 rounded-lg transition duration-200 ${
                      activeTab === "account"
                        ? "text-[#0b3f41] bg-teal-50 font-medium"
                        : "text-gray-700 hover:text-[#0b3f41] hover:bg-teal-50"
                    }`}
                  >
                    <User className="h-5 w-5" />
                    <span>Cuenta</span>
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Configuración</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setActiveTab("settings")}
                    className={`flex items-center space-x-3 w-full text-left px-3 py-2 rounded-lg transition duration-200 ${
                      activeTab === "settings"
                        ? "text-[#0b3f41] bg-teal-50 font-medium"
                        : "text-gray-700 hover:text-[#0b3f41] hover:bg-teal-50"
                    }`}
                  >
                    <Settings className="h-5 w-5" />
                    <span>Ajustes</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab("billing")}
                    className={`flex items-center space-x-3 w-full text-left px-3 py-2 rounded-lg transition duration-200 ${
                      activeTab === "billing"
                        ? "text-[#0b3f41] bg-teal-50 font-medium"
                        : "text-gray-700 hover:text-[#0b3f41] hover:bg-teal-50"
                    }`}
                  >
                    <CreditCard className="h-5 w-5" />
                    <span>Facturación</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setActiveTab("help")}
                    className={`flex items-center space-x-3 w-full text-left px-3 py-2 rounded-lg transition duration-200 ${
                      activeTab === "help"
                        ? "text-[#0b3f41] bg-teal-50 font-medium"
                        : "text-gray-700 hover:text-[#0b3f41] hover:bg-teal-50"
                    }`}
                  >
                    <HelpCircle className="h-5 w-5" />
                    <span>Ayuda</span>
                  </button>
                </li>
                <li>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-3 text-gray-700 hover:text-[#0b3f41] hover:bg-teal-50 px-3 py-2 rounded-lg transition duration-200 w-full text-left"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Cerrar sesión</span>
                  </button>
                </li>
              </ul>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          <div className="container mx-auto">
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

            {/* Alerta de Go High Level si no está conectado */}
            {!isGoHighLevelConnected && (
              <div className="mb-6 bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Globe className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="ml-3 flex-1">
                    <h3 className="text-sm font-medium text-blue-800">Conecta tu subcuenta de Go High Level</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <p>Para poder conectar WhatsApp, primero debes conectar tu subcuenta de Go High Level.</p>
                    </div>
                    <div className="mt-4">
                      <button
                        onClick={handleConnectGoHighLevel}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        <LinkIcon className="h-4 w-4 mr-2" />
                        Conectar Go High Level
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Contenido según la pestaña activa */}
            {activeTab === "home" && (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                  <div className="flex space-x-3">
                    {!isGoHighLevelConnected && (
                      <button
                        onClick={handleConnectGoHighLevel}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                      >
                        <LinkIcon className="h-5 w-5 mr-2" />
                        Conectar Go High Level
                      </button>
                    )}
                    <button
                      onClick={handleAddSession}
                      className={`px-4 py-2 ${
                        isGoHighLevelConnected ? "bg-[#0b3f41] hover:bg-[#124e50]" : "bg-gray-400 cursor-not-allowed"
                      } text-white rounded-lg transition duration-200 flex items-center`}
                      disabled={!isGoHighLevelConnected}
                    >
                      <Plus className="h-5 w-5 mr-2" />
                      Añadir conexión
                    </button>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm">Conexiones activas</p>
                        <h3 className="text-3xl font-bold text-gray-900 mt-1">
                          {sessions.filter((s) => s.isActive).length}
                        </h3>
                      </div>
                      <div className="bg-teal-100 rounded-full p-3">
                        <Smartphone className="h-6 w-6 text-[#0b3f41]" />
                      </div>
                    </div>
                    <div className="mt-4">
                      <button
                        onClick={() => setActiveTab("connections")}
                        className="text-[#0b3f41] text-sm font-medium hover:underline inline-flex items-center"
                      >
                        Ver detalles
                        <ChevronDown className="h-4 w-4 ml-1 transform rotate-270" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm">Conexiones disponibles</p>
                        <h3 className="text-3xl font-bold text-gray-900 mt-1">{sessions.length}</h3>
                      </div>
                      <div className="bg-blue-100 rounded-full p-3">
                        <MessageSquare className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                    <div className="mt-4">
                      <button
                        onClick={handleAddSession}
                        className={`text-sm font-medium hover:underline inline-flex items-center ${
                          isGoHighLevelConnected ? "text-[#0b3f41]" : "text-gray-400 cursor-not-allowed"
                        }`}
                        disabled={!isGoHighLevelConnected}
                      >
                        Añadir conexión
                        <Plus className="h-4 w-4 ml-1" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-500 text-sm">Costo mensual</p>
                        <h3 className="text-3xl font-bold text-gray-900 mt-1">${(sessions.length - 1) * 5}</h3>
                      </div>
                      <div className="bg-purple-100 rounded-full p-3">
                        <CreditCard className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                    <div className="mt-4">
                      <button
                        onClick={() => setActiveTab("billing")}
                        className="text-[#0b3f41] text-sm font-medium hover:underline inline-flex items-center"
                      >
                        Ver detalles
                        <ChevronDown className="h-4 w-4 ml-1 transform rotate-270" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Go High Level Status */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">Estado de Go High Level</h2>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-3 h-3 rounded-full ${isGoHighLevelConnected ? "bg-green-500" : "bg-red-500"}`}
                    ></div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {isGoHighLevelConnected ? "Conectado" : "No conectado"}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {isGoHighLevelConnected
                          ? "Tu subcuenta de Go High Level está conectada correctamente."
                          : "Debes conectar tu subcuenta de Go High Level para usar WhatsApp."}
                      </p>
                    </div>
                    {!isGoHighLevelConnected && (
                      <button
                        onClick={handleConnectGoHighLevel}
                        className="ml-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                      >
                        <LinkIcon className="h-5 w-5 mr-2" />
                        Conectar
                      </button>
                    )}
                  </div>
                </div>

                {/* Conexiones */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">Tus conexiones</h2>
                    <button
                      onClick={() => setActiveTab("connections")}
                      className="text-[#0b3f41] text-sm font-medium hover:underline"
                    >
                      Ver todas
                    </button>
                  </div>

                  {sessions.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                        <Smartphone className="h-8 w-8 text-gray-400" />
                      </div>
                      <h3 className="mt-4 text-gray-900 font-medium">No tienes conexiones</h3>
                      <p className="mt-2 text-gray-500 max-w-md mx-auto">
                        Añade tu primera conexión de WhatsApp gratis.
                      </p>
                      <div className="mt-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-3">
                        {!isGoHighLevelConnected && (
                          <button
                            onClick={handleConnectGoHighLevel}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                          >
                            <LinkIcon className="h-5 w-5 mr-2" />
                            Conectar Go High Level
                          </button>
                        )}
                        <button
                          onClick={handleAddSession}
                          className={`px-4 py-2 ${
                            isGoHighLevelConnected
                              ? "bg-[#0b3f41] hover:bg-[#124e50]"
                              : "bg-gray-400 cursor-not-allowed"
                          } text-white rounded-lg transition duration-200 flex items-center`}
                          disabled={!isGoHighLevelConnected}
                        >
                          <Plus className="h-5 w-5 mr-2" />
                          Añadir conexión
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {sessions.map((session) => (
                        <div
                          key={session.id}
                          className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between"
                        >
                          <div className="flex items-center mb-4 md:mb-0">
                            <div
                              className={`w-3 h-3 rounded-full mr-3 ${
                                session.status === "connected"
                                  ? "bg-green-500"
                                  : session.status === "pending"
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                            ></div>
                            <div>
                              <h3 className="font-medium text-gray-900">{session.name}</h3>
                              <p className="text-sm text-gray-500">
                                {session.status === "connected"
                                  ? "Conectado"
                                  : session.status === "pending"
                                    ? "Pendiente"
                                    : "Desconectado"}
                                {session.isFree && " • Conexión gratuita"}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            {session.status !== "connected" && (
                              <button
                                onClick={() => handleConnectWhatsApp(session.id)}
                                className={`px-3 py-1.5 ${
                                  isGoHighLevelConnected
                                    ? "bg-[#0b3f41] hover:bg-[#124e50]"
                                    : "bg-gray-400 cursor-not-allowed"
                                } text-white rounded-lg transition duration-200 text-sm`}
                                disabled={!isGoHighLevelConnected}
                              >
                                Conectar WhatsApp
                              </button>
                            )}
                            {session.status === "connected" && (
                              <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 text-sm">
                                Desconectar
                              </button>
                            )}
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={handleAddSession}
                        className={`w-full border-2 border-dashed ${
                          isGoHighLevelConnected
                            ? "border-gray-300 hover:text-[#0b3f41] hover:border-[#0b3f41]"
                            : "border-gray-200 text-gray-400 cursor-not-allowed"
                        } rounded-lg p-4 flex items-center justify-center text-gray-500 transition duration-200`}
                        disabled={!isGoHighLevelConnected}
                      >
                        <Plus className="h-5 w-5 mr-2" />
                        Añadir nueva conexión ($5/mes)
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}

            {activeTab === "connections" && (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h1 className="text-2xl font-bold text-gray-900">Conexiones</h1>
                  <div className="flex space-x-3">
                    {!isGoHighLevelConnected && (
                      <button
                        onClick={handleConnectGoHighLevel}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                      >
                        <LinkIcon className="h-5 w-5 mr-2" />
                        Conectar Go High Level
                      </button>
                    )}
                    <button
                      onClick={handleAddSession}
                      className={`px-4 py-2 ${
                        isGoHighLevelConnected ? "bg-[#0b3f41] hover:bg-[#124e50]" : "bg-gray-400 cursor-not-allowed"
                      } text-white rounded-lg transition duration-200 flex items-center`}
                      disabled={!isGoHighLevelConnected}
                    >
                      <Plus className="h-5 w-5 mr-2" />
                      Añadir conexión
                    </button>
                  </div>
                </div>

                {/* Go High Level Status */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">Estado de Go High Level</h2>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-3 h-3 rounded-full ${isGoHighLevelConnected ? "bg-green-500" : "bg-red-500"}`}
                    ></div>
                    <div>
                      <h3 className="font-medium text-gray-900">
                        {isGoHighLevelConnected ? "Conectado" : "No conectado"}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {isGoHighLevelConnected
                          ? "Tu subcuenta de Go High Level está conectada correctamente."
                          : "Debes conectar tu subcuenta de Go High Level para usar WhatsApp."}
                      </p>
                    </div>
                    {!isGoHighLevelConnected && (
                      <button
                        onClick={handleConnectGoHighLevel}
                        className="ml-auto px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                      >
                        <LinkIcon className="h-5 w-5 mr-2" />
                        Conectar
                      </button>
                    )}
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Todas tus conexiones</h2>

                  {sessions.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                        <Smartphone className="h-8 w-8 text-gray-400" />
                      </div>
                      <h3 className="mt-4 text-gray-900 font-medium">No tienes conexiones</h3>
                      <p className="mt-2 text-gray-500 max-w-md mx-auto">
                        Añade tu primera conexión de WhatsApp gratis.
                      </p>
                      <div className="mt-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-3">
                        {!isGoHighLevelConnected && (
                          <button
                            onClick={handleConnectGoHighLevel}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                          >
                            <LinkIcon className="h-5 w-5 mr-2" />
                            Conectar Go High Level
                          </button>
                        )}
                        <button
                          onClick={handleAddSession}
                          className={`px-4 py-2 ${
                            isGoHighLevelConnected
                              ? "bg-[#0b3f41] hover:bg-[#124e50]"
                              : "bg-gray-400 cursor-not-allowed"
                          } text-white rounded-lg transition duration-200 flex items-center`}
                          disabled={!isGoHighLevelConnected}
                        >
                          <Plus className="h-5 w-5 mr-2" />
                          Añadir conexión
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {sessions.map((session) => (
                        <div
                          key={session.id}
                          className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between"
                        >
                          <div className="flex items-center mb-4 md:mb-0">
                            <div
                              className={`w-3 h-3 rounded-full mr-3 ${
                                session.status === "connected"
                                  ? "bg-green-500"
                                  : session.status === "pending"
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                            ></div>
                            <div>
                              <h3 className="font-medium text-gray-900">{session.name}</h3>
                              <p className="text-sm text-gray-500">
                                {session.status === "connected"
                                  ? "Conectado"
                                  : session.status === "pending"
                                    ? "Pendiente"
                                    : "Desconectado"}
                                {session.isFree && " • Conexión gratuita"}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            {session.status !== "connected" && (
                              <button
                                onClick={() => handleConnectWhatsApp(session.id)}
                                className={`px-3 py-1.5 ${
                                  isGoHighLevelConnected
                                    ? "bg-[#0b3f41] hover:bg-[#124e50]"
                                    : "bg-gray-400 cursor-not-allowed"
                                } text-white rounded-lg transition duration-200 text-sm`}
                                disabled={!isGoHighLevelConnected}
                              >
                                Conectar WhatsApp
                              </button>
                            )}
                            {session.status === "connected" && (
                              <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 text-sm">
                                Desconectar
                              </button>
                            )}
                            <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 text-sm">
                              Editar
                            </button>
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={handleAddSession}
                        className={`w-full border-2 border-dashed ${
                          isGoHighLevelConnected
                            ? "border-gray-300 hover:text-[#0b3f41] hover:border-[#0b3f41]"
                            : "border-gray-200 text-gray-400 cursor-not-allowed"
                        } rounded-lg p-4 flex items-center justify-center text-gray-500 transition duration-200`}
                        disabled={!isGoHighLevelConnected}
                      >
                        <Plus className="h-5 w-5 mr-2" />
                        Añadir nueva conexión ($5/mes)
                      </button>
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Información de precios</h2>

                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="bg-teal-100 rounded-full p-2 mr-3 flex-shrink-0">
                        <Check className="h-4 w-4 text-[#0b3f41]" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Primera conexión gratis</h3>
                        <p className="text-gray-600 text-sm">
                          Tu primera conexión de WhatsApp es completamente gratuita.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-teal-100 rounded-full p-2 mr-3 flex-shrink-0">
                        <CreditCard className="h-4 w-4 text-[#0b3f41]" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Conexiones adicionales</h3>
                        <p className="text-gray-600 text-sm">Cada conexión adicional tiene un costo de $5 al mes.</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-teal-100 rounded-full p-2 mr-3 flex-shrink-0">
                        <Info className="h-4 w-4 text-[#0b3f41]" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Sin límites</h3>
                        <p className="text-gray-600 text-sm">
                          Puedes añadir tantas conexiones como necesites, cuando las necesites.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-blue-100 rounded-full p-2 mr-3 flex-shrink-0">
                        <Globe className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">Requisito de Go High Level</h3>
                        <p className="text-gray-600 text-sm">
                          Para conectar WhatsApp, es necesario tener una subcuenta de Go High Level conectada.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Resto de pestañas (account, settings, help, billing) se mantienen igual */}
            {activeTab === "account" && (
              <>
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Mi cuenta</h1>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Información personal</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                      <input
                        type="text"
                        value={user?.name || ""}
                        readOnly
                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
                      <input
                        type="email"
                        value={user?.email || ""}
                        readOnly
                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de registro</label>
                      <input
                        type="text"
                        value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : ""}
                        readOnly
                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>

                    <div className="pt-4">
                      <button className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200">
                        Editar información
                      </button>
                    </div>
                  </div>
                </div>

                {/* Go High Level Account */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Cuenta de Go High Level</h2>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Estado de conexión</h3>
                        <p className="text-sm text-gray-500">
                          {isGoHighLevelConnected
                            ? "Tu subcuenta de Go High Level está conectada correctamente."
                            : "No tienes una subcuenta de Go High Level conectada."}
                        </p>
                      </div>
                      <div
                        className={`h-3 w-3 rounded-full ${isGoHighLevelConnected ? "bg-green-500" : "bg-red-500"}`}
                      ></div>
                    </div>

                    <div className="pt-4">
                      {isGoHighLevelConnected ? (
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200">
                          Desconectar cuenta
                        </button>
                      ) : (
                        <button
                          onClick={handleConnectGoHighLevel}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                        >
                          <LinkIcon className="h-5 w-5 mr-2" />
                          Conectar Go High Level
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Seguridad</h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
                      <input
                        type="password"
                        value="••••••••"
                        readOnly
                        className="w-full p-2 border border-gray-300 rounded-lg bg-gray-50"
                      />
                    </div>

                    <div className="pt-4">
                      <button className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200">
                        Cambiar contraseña
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "settings" && (
              <>
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Configuración</h1>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Preferencias generales</h2>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Notificaciones por email</h3>
                        <p className="text-sm text-gray-500">Recibe notificaciones sobre tu cuenta por email</p>
                      </div>
                      <div className="relative inline-block w-10 mr-2 align-middle select-none">
                        <input type="checkbox" id="toggle-email" className="sr-only" />
                        <label htmlFor="toggle-email" className="block h-6 rounded-full cursor-pointer bg-gray-300">
                          <span className="absolute left-0 top-0 w-6 h-6 rounded-full bg-white shadow transform transition-transform duration-200"></span>
                        </label>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Tema oscuro</h3>
                        <p className="text-sm text-gray-500">Cambia la apariencia de la aplicación</p>
                      </div>
                      <div className="relative inline-block w-10 mr-2 align-middle select-none">
                        <input type="checkbox" id="toggle-theme" className="sr-only" />
                        <label htmlFor="toggle-theme" className="block h-6 rounded-full cursor-pointer bg-gray-300">
                          <span className="absolute left-0 top-0 w-6 h-6 rounded-full bg-white shadow transform transition-transform duration-200"></span>
                        </label>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Idioma</h3>
                        <p className="text-sm text-gray-500">Selecciona el idioma de la aplicación</p>
                      </div>
                      <select className="p-2 border border-gray-300 rounded-lg">
                        <option value="es">Español</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Go High Level Settings */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Configuración de Go High Level</h2>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Estado de conexión</h3>
                        <p className="text-sm text-gray-500">
                          {isGoHighLevelConnected
                            ? "Tu subcuenta de Go High Level está conectada correctamente."
                            : "No tienes una subcuenta de Go High Level conectada."}
                        </p>
                      </div>
                      <div
                        className={`h-3 w-3 rounded-full ${isGoHighLevelConnected ? "bg-green-500" : "bg-red-500"}`}
                      ></div>
                    </div>

                    <div className="pt-4">
                      {isGoHighLevelConnected ? (
                        <div className="flex space-x-3">
                          <button className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200">
                            Configurar Go High Level
                          </button>
                          <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200">
                            Desconectar cuenta
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={handleConnectGoHighLevel}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 flex items-center"
                        >
                          <LinkIcon className="h-5 w-5 mr-2" />
                          Conectar Go High Level
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Configuración de WhatsApp</h2>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium text-gray-900">Respuesta automática</h3>
                        <p className="text-sm text-gray-500">Responde automáticamente a los mensajes</p>
                      </div>
                      <div className="relative inline-block w-10 mr-2 align-middle select-none">
                        <input type="checkbox" id="toggle-auto-reply" className="sr-only" />
                        <label
                          htmlFor="toggle-auto-reply"
                          className="block h-6 rounded-full cursor-pointer bg-gray-300"
                        >
                          <span className="absolute left-0 top-0 w-6 h-6 rounded-full bg-white shadow transform transition-transform duration-200"></span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Mensaje de respuesta automática
                      </label>
                      <textarea
                        className="w-full p-2 border border-gray-300 rounded-lg"
                        rows={3}
                        placeholder="Gracias por tu mensaje. Te responderé lo antes posible."
                      ></textarea>
                    </div>

                    <div className="pt-4">
                      <button className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200">
                        Guardar configuración
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "help" && (
              <>
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Ayuda</h1>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Preguntas frecuentes</h2>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">¿Por qué necesito conectar Go High Level?</h3>
                      <p className="text-gray-600">
                        Go High Level es necesario para poder conectar y gestionar tus cuentas de WhatsApp. Esta
                        integración permite una comunicación más eficiente y automatizada con tus contactos.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">¿Cómo conecto mi WhatsApp?</h3>
                      <p className="text-gray-600">
                        Para conectar tu WhatsApp, primero debes conectar tu subcuenta de Go High Level. Luego, haz clic
                        en el botón &quot;Conectar WhatsApp&quot; en la sección de conexiones. Se te mostrará un código
                        QR que deberás escanear con tu teléfono.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">¿Cuánto cuesta cada conexión adicional?</h3>
                      <p className="text-gray-600">
                        Tu primera conexión es completamente gratuita. Cada conexión adicional tiene un costo de $5 al
                        mes.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">¿Cómo puedo cancelar una conexión?</h3>
                      <p className="text-gray-600">
                        Para cancelar una conexión, ve a la sección de conexiones y haz clic en &quot;Desconectar&quot;
                        en la conexión que deseas cancelar.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">
                        ¿Puedo usar ChatGame en múltiples dispositivos?
                      </h3>
                      <p className="text-gray-600">
                        Sí, puedes acceder a ChatGame desde cualquier dispositivo con tu cuenta.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Contacto</h2>

                  <div className="space-y-4">
                    <p className="text-gray-600">Si tienes alguna pregunta o problema, no dudes en contactarnos.</p>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Asunto</label>
                      <input
                        type="text"
                        className="w-full p-2 border border-gray-300 rounded-lg"
                        placeholder="Escribe el asunto de tu consulta"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Mensaje</label>
                      <textarea
                        className="w-full p-2 border border-gray-300 rounded-lg"
                        rows={5}
                        placeholder="Escribe tu mensaje aquí..."
                      />
                    </div>

                    <div className="pt-4">
                      <button className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200">
                        Enviar mensaje
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {activeTab === "billing" && (
              <>
                <h1 className="text-2xl font-bold text-gray-900 mb-6">Facturación</h1>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Resumen de facturación</h2>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                      <div>
                        <h3 className="font-medium text-gray-900">Plan actual</h3>
                        <p className="text-sm text-gray-500">
                          {sessions.length > 1 ? `${sessions.length} conexiones` : "1 conexión (gratuita)"}
                        </p>
                      </div>
                      <div className="text-xl font-bold text-gray-900">${(sessions.length - 1) * 5}/mes</div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-gray-700">Primera conexión (gratuita)</p>
                        </div>
                        <div className="text-gray-700">$0/mes</div>
                      </div>

                      {sessions.length > 1 &&
                        Array.from({ length: sessions.length - 1 }).map((_, index) => (
                          <div key={index} className="flex justify-between items-center">
                            <div>
                              <p className="text-gray-700">Conexión adicional {index + 1}</p>
                            </div>
                            <div className="text-gray-700">$5/mes</div>
                          </div>
                        ))}
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                      <div>
                        <h3 className="font-medium text-gray-900">Total</h3>
                      </div>
                      <div className="text-xl font-bold text-gray-900">${(sessions.length - 1) * 5}/mes</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">Método de pago</h2>

                  {/* Si no hay método de pago */}
                  <div className="text-center py-8">
                    <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                      <CreditCard className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="mt-4 text-gray-900 font-medium">No hay método de pago</h3>
                    <p className="mt-2 text-gray-500 max-w-md mx-auto">
                      Añade un método de pago para poder añadir conexiones adicionales.
                    </p>
                    <button className="mt-4 px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200">
                      Añadir método de pago
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>

      {/* Modal para añadir sesión */}
      {showAddSessionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Añadir conexión</h2>
                <button onClick={() => setShowAddSessionModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600">
                  Estás a punto de añadir una nueva conexión de WhatsApp. Esta conexión tendrá un costo de $5 al mes.
                </p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la conexión</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    placeholder="Ej: WhatsApp Trabajo"
                  />
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <AlertCircle className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">Información importante</h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <p>
                          Se te cobrará $5 al mes por esta conexión adicional. Puedes cancelar en cualquier momento.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowAddSessionModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmAddSession}
                  className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200"
                >
                  Añadir conexión
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal para conectar WhatsApp */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Conectar WhatsApp</h2>
                <button onClick={() => setShowConnectModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600">Escanea el siguiente código QR con tu teléfono para conectar WhatsApp.</p>

                <div className="flex justify-center">
                  <div className="bg-white p-4 rounded-lg border border-gray-300">
                    <QrCode className="h-48 w-48 text-gray-900" />
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Info className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">Instrucciones</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <ol className="list-decimal pl-4 space-y-1">
                          <li>Abre WhatsApp en tu teléfono</li>
                          <li>Toca en los tres puntos en la esquina superior derecha</li>
                          <li>Selecciona &quot;WhatsApp Web&quot;</li>
                          <li>Escanea el código QR</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowConnectModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmConnect}
                  className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200"
                >
                  Conectado
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal para conectar Go High Level */}
      {showGoHighLevelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Conectar Go High Level</h2>
                <button onClick={() => setShowGoHighLevelModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <p className="text-gray-600">
                  Para conectar WhatsApp, primero debes conectar tu subcuenta de Go High Level. Completa los siguientes
                  datos:
                </p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ID de Subcuenta</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    placeholder="Ej: 123456789"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg"
                    placeholder="Ej: api_12345abcde..."
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Info className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">¿Dónde encuentro esta información?</h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <ol className="list-decimal pl-4 space-y-1">
                          <li>Inicia sesión en tu cuenta de Go High Level</li>
                          <li>Ve a Configuración &gt; API &amp; Webhooks</li>
                          <li>Copia el ID de Subcuenta y genera una API Key</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowGoHighLevelModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleConfirmGoHighLevelConnect}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200"
                >
                  Conectar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}