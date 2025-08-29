"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { MessageSquare, CreditCard, Check, AlertCircle, ArrowLeft, Plus, X } from "lucide-react"

interface PaymentMethod {
  id: string
  brand: string
  last4: string
  expMonth: number
  expYear: number
  isDefault: boolean
}

interface Connection {
  id: string
  name: string
  status: "active" | "pending" | "inactive"
  isFree: boolean
  createdAt: string
}

export default function TestPayments() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([])
  const [connections, setConnections] = useState<Connection[]>([])
  const [showAddCardModal, setShowAddCardModal] = useState(false)
  const [showAddConnectionModal, setShowAddConnectionModal] = useState(false)
  const [newConnectionName, setNewConnectionName] = useState("")
  const [monthlyTotal, setMonthlyTotal] = useState(0)

  // Datos de tarjeta de prueba
  const [cardNumber, setCardNumber] = useState("")
  const [cardExpiry, setCardExpiry] = useState("")
  const [cardCvc, setCardCvc] = useState("")
  const [cardName, setCardName] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  // ✅ FUNCIÓN SIMPLIFICADA SIN AUTENTICACIÓN PARA TESTING
  const testFetch = async (url: string, options: RequestInit = {}) => {
    return fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        "Content-Type": "application/json",
      },
    })
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true)

        // ✅ USAR ENDPOINTS DE PRUEBA SIN AUTH
        // Obtener métodos de pago (endpoint de prueba)
        const paymentResponse = await testFetch(`http://localhost:3001/api/payment-methods/test`)

        if (!paymentResponse.ok) {
          throw new Error("Error al cargar métodos de pago")
        }

        const paymentData = await paymentResponse.json()
        setPaymentMethods(paymentData.data || [])

        // Obtener conexiones (endpoint de prueba)
        const connectionsResponse = await testFetch(`http://localhost:3001/api/connections/test`)

        if (!connectionsResponse.ok) {
          throw new Error("Error al cargar conexiones")
        }

        const connectionsData = await connectionsResponse.json()

        // Transformar los datos de conexiones al formato que necesitamos
        const formattedConnections = (connectionsData.data?.sessions || []).map((session: any) => ({
          id: session.id,
          name: session.name || `Conexión ${session.id?.substring(0, 5) || "test"}`,
          status: session.status || "inactive",
          isFree: session.isFree || false,
          createdAt: session.createdAt || new Date().toISOString(),
        }))

        setConnections(formattedConnections)

        // Calcular costo mensual
        const paidConnections = formattedConnections.filter((conn: Connection) => !conn.isFree).length
        setMonthlyTotal(paidConnections * 5) // $5 por conexión de pago

        setIsLoading(false)
      } catch (err: any) {
        console.error("Error al cargar datos:", err)
        setError(err.message || "Error al cargar datos")
        setIsLoading(false)
      }
    }

    fetchData()
  }, [router])

  // ✅ FUNCIÓN CORREGIDA PARA USAR ENDPOINT SIN AUTH
  const handleAddCard = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validación básica
    if (!cardNumber || !cardExpiry || !cardCvc || !cardName) {
      setError("Por favor completa todos los campos de la tarjeta")
      return
    }

    try {
      setIsProcessing(true)
      setError("") // Limpiar errores previos

      // Extraer mes y año de la fecha de expiración (formato MM/YY)
      const [expMonth, expYear] = cardExpiry.split("/").map((part) => Number.parseInt(part.trim(), 10))

      console.log("🎭 Enviando datos de tarjeta:", {
        cardNumber: cardNumber.replace(/\s/g, ""),
        expMonth,
        expYear,
        cvc: cardCvc,
        name: cardName,
      })

      // ✅ USAR ENDPOINT DE PRUEBA SIN AUTH - /test
      const response = await testFetch(`http://localhost:3001/api/payment-methods/test`, {
        method: "POST",
        body: JSON.stringify({
          cardNumber: cardNumber.replace(/\s/g, ""), // Remover espacios
          expMonth,
          expYear,
          cvc: cardCvc,
          name: cardName,
        }),
      })

      console.log("🎭 Respuesta del servidor:", response.status)

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Error al agregar tarjeta")
      }

      const data = await response.json()
      console.log("✅ Tarjeta creada exitosamente:", data)

      // Agregar la nueva tarjeta a la lista
      const newCard: PaymentMethod = {
        id: data.data.id || `card_${Date.now()}`,
        brand: data.data.card.brand || (cardNumber.startsWith("4") ? "visa" : "mastercard"),
        last4: data.data.card.last4 || cardNumber.slice(-4),
        expMonth: data.data.card.exp_month || expMonth,
        expYear: data.data.card.exp_year || 2000 + expYear,
        isDefault: paymentMethods.length === 0, // Primera tarjeta es la predeterminada
      }

      setPaymentMethods([...paymentMethods, newCard])
      setShowAddCardModal(false)
      setSuccess("Tarjeta agregada correctamente")

      // Limpiar campos
      setCardNumber("")
      setCardExpiry("")
      setCardCvc("")
      setCardName("")

      // Limpiar mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSuccess("")
      }, 5000)
    } catch (err: any) {
      console.error("❌ Error al agregar tarjeta:", err)
      setError(err.message || "Error al agregar tarjeta")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleAddConnection = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!newConnectionName) {
      setError("Por favor ingresa un nombre para la conexión")
      return
    }

    try {
      setIsProcessing(true)

      // Verificar si hay al menos un método de pago para conexiones de pago
      const hasFreeConnection = connections.some((conn: Connection) => conn.isFree)

      if (hasFreeConnection && paymentMethods.length === 0) {
        setError("Necesitas agregar un método de pago para crear conexiones adicionales")
        setIsProcessing(false)
        return
      }

      // ✅ USAR ENDPOINT DE PRUEBA SIN AUTH
      const response = await testFetch(`http://localhost:3001/api/connections/test`, {
        method: "POST",
        body: JSON.stringify({
          name: newConnectionName,
          isFree: !hasFreeConnection, // Primera conexión es gratis
        }),
      })

      if (!response.ok) {
        throw new Error("Error al crear conexión")
      }

      const data = await response.json()

      // Agregar la nueva conexión a la lista
      const newConnection: Connection = {
        id: data.data?.id || `conn_${Date.now()}`,
        name: newConnectionName,
        status: "inactive",
        isFree: !hasFreeConnection, // Primera conexión es gratis
        createdAt: new Date().toISOString(),
      }

      const updatedConnections = [...connections, newConnection]
      setConnections(updatedConnections)

      // Actualizar costo mensual
      const paidConnections = updatedConnections.filter((conn: Connection) => !conn.isFree).length
      setMonthlyTotal(paidConnections * 5)

      setShowAddConnectionModal(false)
      setSuccess(`Conexión "${newConnectionName}" creada correctamente${!hasFreeConnection ? " (gratuita)" : ""}`)

      // Limpiar campos
      setNewConnectionName("")

      // Limpiar mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSuccess("")
      }, 5000)
    } catch (err: any) {
      console.error("Error al crear conexión:", err)
      setError(err.message || "Error al crear conexión")
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDeleteConnection = async (connectionId: string) => {
    try {
      // ✅ USAR ENDPOINT DE PRUEBA SIN AUTH
      const response = await testFetch(`http://localhost:3001/api/connections/${connectionId}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        throw new Error("Error al eliminar conexión")
      }

      // Eliminar la conexión de la lista
      const updatedConnections = connections.filter((conn) => conn.id !== connectionId)
      setConnections(updatedConnections)

      // Actualizar costo mensual
      const paidConnections = updatedConnections.filter((conn: Connection) => !conn.isFree).length
      setMonthlyTotal(paidConnections * 5)

      setSuccess("Conexión eliminada correctamente")

      // Limpiar mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSuccess("")
      }, 5000)
    } catch (err: any) {
      console.error("Error al eliminar conexión:", err)
      setError(err.message || "Error al eliminar conexión")
    }
  }

  const formatCardNumber = (value: string) => {
    // Eliminar espacios y caracteres no numéricos
    const cleaned = value.replace(/\D/g, "")

    // Limitar a 16 dígitos
    const limited = cleaned.substring(0, 16)

    // Agregar espacios cada 4 dígitos
    const formatted = limited.replace(/(\d{4})(?=\d)/g, "$1 ")

    return formatted
  }

  const formatExpiry = (value: string) => {
    // Eliminar caracteres no numéricos
    const cleaned = value.replace(/\D/g, "")

    // Limitar a 4 dígitos
    const limited = cleaned.substring(0, 4)

    // Formatear como MM/YY
    if (limited.length > 2) {
      return `${limited.substring(0, 2)}/${limited.substring(2)}`
    }

    return limited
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
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <div className="container mx-auto max-w-6xl">
          {/* Back to dashboard link */}
          <Link
            href="/dashboard"
            className="inline-flex items-center text-[#0b3f41] hover:text-teal-700 mb-6 transition duration-300"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al dashboard
          </Link>

          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Test de Pagos</h1>
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
              🧪 Modo de Prueba - Sin Autenticación
            </div>
          </div>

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

          {/* Resumen de facturación */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Resumen de facturación</h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                <div>
                  <h3 className="font-medium text-gray-900">Plan actual</h3>
                  <p className="text-sm text-gray-500">
                    {connections.length > 0
                      ? `${connections.length} ${connections.length === 1 ? "conexión" : "conexiones"}`
                      : "Sin conexiones"}
                  </p>
                </div>
                <div className="text-xl font-bold text-gray-900">${monthlyTotal}/mes</div>
              </div>

              <div className="space-y-2">
                {connections.map((connection) => (
                  <div key={connection.id} className="flex justify-between items-center">
                    <div className="flex items-center">
                      <p className="text-gray-700">{connection.name}</p>
                      {connection.isFree && (
                        <span className="ml-2 px-2 py-0.5 bg-teal-100 text-teal-800 text-xs rounded-full">Gratis</span>
                      )}
                    </div>
                    <div className="text-gray-700">${connection.isFree ? "0" : "5"}/mes</div>
                  </div>
                ))}

                {connections.length === 0 && (
                  <div className="text-center py-4 text-gray-500">No tienes conexiones activas</div>
                )}
              </div>

              <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                <div>
                  <h3 className="font-medium text-gray-900">Total</h3>
                </div>
                <div className="text-xl font-bold text-gray-900">${monthlyTotal}/mes</div>
              </div>
            </div>
          </div>

          {/* Conexiones */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Tus conexiones</h2>
              <button
                onClick={() => setShowAddConnectionModal(true)}
                className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200 flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Añadir conexión
              </button>
            </div>

            {connections.length === 0 ? (
              <div className="text-center py-8">
                <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                  <MessageSquare className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="mt-4 text-gray-900 font-medium">No tienes conexiones</h3>
                <p className="mt-2 text-gray-500 max-w-md mx-auto">Añade tu primera conexión de WhatsApp gratis.</p>
                <button
                  onClick={() => setShowAddConnectionModal(true)}
                  className="mt-4 px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200 flex items-center mx-auto"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Añadir conexión
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {connections.map((connection) => (
                  <div
                    key={connection.id}
                    className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between"
                  >
                    <div className="flex items-center mb-4 md:mb-0">
                      <div
                        className={`w-3 h-3 rounded-full mr-3 ${
                          connection.status === "active"
                            ? "bg-green-500"
                            : connection.status === "pending"
                              ? "bg-yellow-500"
                              : "bg-red-500"
                        }`}
                      ></div>
                      <div>
                        <h3 className="font-medium text-gray-900">{connection.name}</h3>
                        <p className="text-sm text-gray-500">
                          {connection.status === "active"
                            ? "Activa"
                            : connection.status === "pending"
                              ? "Pendiente"
                              : "Inactiva"}
                          {connection.isFree && " • Conexión gratuita"}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleDeleteConnection(connection.id)}
                        className="px-3 py-1.5 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition duration-200 text-sm"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}

                <button
                  onClick={() => setShowAddConnectionModal(true)}
                  className="w-full border-2 border-dashed border-gray-300 hover:border-[#0b3f41] hover:text-[#0b3f41] rounded-lg p-4 flex items-center justify-center text-gray-500 transition duration-200"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Añadir nueva conexión {connections.some((c: Connection) => c.isFree) ? "($5/mes)" : "(gratis)"}
                </button>
              </div>
            )}
          </div>

          {/* Métodos de pago */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Métodos de pago</h2>
              <button
                onClick={() => setShowAddCardModal(true)}
                className="px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200 flex items-center"
              >
                <Plus className="h-5 w-5 mr-2" />
                Añadir tarjeta
              </button>
            </div>

            {paymentMethods.length === 0 ? (
              <div className="text-center py-8">
                <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                  <CreditCard className="h-8 w-8 text-gray-400" />
                </div>
                <h3 className="mt-4 text-gray-900 font-medium">No hay métodos de pago</h3>
                <p className="mt-2 text-gray-500 max-w-md mx-auto">
                  Añade un método de pago para poder añadir conexiones adicionales.
                </p>
                <button
                  onClick={() => setShowAddCardModal(true)}
                  className="mt-4 px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200 flex items-center mx-auto"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Añadir tarjeta
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <div
                    key={method.id}
                    className="border border-gray-200 rounded-lg p-4 flex flex-col md:flex-row md:items-center justify-between"
                  >
                    <div className="flex items-center mb-4 md:mb-0">
                      <div className="mr-3">
                        <CreditCard className="h-6 w-6 text-gray-500" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {method.brand.charAt(0).toUpperCase() + method.brand.slice(1)} •••• {method.last4}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Expira: {method.expMonth}/{method.expYear}
                          {method.isDefault && " • Predeterminada"}
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="px-3 py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200 text-sm">
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
              <h3 className="font-medium text-yellow-800 mb-2">Tarjetas de prueba</h3>
              <p className="text-sm text-yellow-700 mb-2">
                Puedes usar estas tarjetas de prueba para simular diferentes escenarios:
              </p>
              <ul className="list-disc pl-5 text-sm text-yellow-700 space-y-1">
                <li>
                  <span className="font-medium">Pago exitoso:</span> 4242 4242 4242 4242
                </li>
                <li>
                  <span className="font-medium">Fondos insuficientes:</span> 4000 0000 0000 9995
                </li>
                <li>
                  <span className="font-medium">Requiere autenticación:</span> 4000 0025 0000 3155
                </li>
              </ul>
              <p className="text-sm text-yellow-700 mt-2">
                Para cualquier tarjeta, usa una fecha futura y cualquier CVC de 3 dígitos.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Modal para añadir tarjeta */}
      {showAddCardModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Añadir tarjeta</h2>
                <button onClick={() => setShowAddCardModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleAddCard} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre en la tarjeta</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                    placeholder="Juan Pérez"
                    disabled={isProcessing}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Número de tarjeta</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                    placeholder="4242 4242 4242 4242"
                    disabled={isProcessing}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Fecha de expiración</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                      placeholder="MM/YY"
                      disabled={isProcessing}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, "").substring(0, 3))}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                      placeholder="123"
                      disabled={isProcessing}
                    />
                  </div>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAddCardModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                    disabled={isProcessing}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className={`px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200 flex items-center justify-center ${
                      isProcessing ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Procesando...
                      </>
                    ) : (
                      "Añadir tarjeta"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Modal para añadir conexión */}
      {showAddConnectionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900">Añadir conexión</h2>
                <button onClick={() => setShowAddConnectionModal(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleAddConnection} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la conexión</label>
                  <input
                    type="text"
                    value={newConnectionName}
                    onChange={(e) => setNewConnectionName(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0b3f41] focus:border-[#0b3f41] transition duration-200 outline-none"
                    placeholder="Ej: WhatsApp Trabajo"
                    disabled={isProcessing}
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
                          {connections.some((c: Connection) => c.isFree)
                            ? "Se te cobrará $5 al mes por esta conexión adicional. Puedes cancelar en cualquier momento."
                            : "Tu primera conexión es completamente gratuita."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowAddConnectionModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                    disabled={isProcessing}
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className={`px-4 py-2 bg-[#0b3f41] text-white rounded-lg hover:bg-[#124e50] transition duration-200 flex items-center justify-center ${
                      isProcessing ? "opacity-70 cursor-not-allowed" : ""
                    }`}
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Procesando...
                      </>
                    ) : (
                      "Añadir conexión"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
