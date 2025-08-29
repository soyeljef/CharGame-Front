"use client"

import { useState, useEffect } from "react"
import { QrCodeIcon, XIcon, LogOutIcon } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"

// URL del servidor de WhatsApp
const WHATSAPP_SERVER_URL = process.env.NEXT_PUBLIC_WHATSAPP_SERVER_URL || "http://localhost:3001"

export default function WhatsAppConnectModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [qrCode, setQrCode] = useState<string | null>(null)
  const [connectionState, setConnectionState] = useState<"disconnected" | "qr" | "connected">("disconnected")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  // ID de usuario temporal (en producción, usarías un ID de usuario real)
  const userId = "user123"
  const sessionId = "session1"

  const openModal = () => {
    setIsOpen(true)
    initWhatsAppClient()
  }

  const closeModal = () => {
    setIsOpen(false)
    setQrCode(null)
    setConnectionState("disconnected")
  }

  const initWhatsAppClient = async () => {
    try {
      setIsLoading(true)
      setError(null)

      // Inicializar cliente de WhatsApp en el servidor dedicado
      const response = await fetch(`${WHATSAPP_SERVER_URL}/api/whatsapp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "init",
          userId,
          sessionId,
        }),
      })

      if (!response.ok) {
        throw new Error("Error al inicializar cliente de WhatsApp")
      }

      // Comenzar a verificar el QR y el estado
      checkQrAndState()
    } catch (err) {
      console.error("Error:", err)
      setError("Error al conectar con WhatsApp. Inténtalo de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  const checkQrAndState = async () => {
    try {
      const response = await fetch(`${WHATSAPP_SERVER_URL}/api/whatsapp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "getQR",
          userId,
          sessionId,
        }),
      })

      if (!response.ok) {
        throw new Error("Error al obtener QR")
      }

      const data = await response.json()

      if (data.success) {
        setQrCode(data.qrCode)
        setConnectionState(data.state)

        // Si está conectado, redirigir al dashboard de chat
        if (data.state === "connected") {
          setTimeout(() => {
            closeModal()
            router.push("/dashboard/chat")
          }, 2000)
        } else {
          // Si aún no está conectado, seguir verificando
          setTimeout(checkQrAndState, 2000)
        }
      }
    } catch (err) {
      console.error("Error al verificar QR:", err)
    }
  }

  const logoutWhatsApp = async () => {
    try {
      setIsLoading(true)
      const response = await fetch(`${WHATSAPP_SERVER_URL}/api/whatsapp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "logout",
          userId,
          sessionId,
        }),
      })

      if (!response.ok) {
        throw new Error("Error al cerrar sesión")
      }

      setConnectionState("disconnected")
      setQrCode(null)
    } catch (err) {
      console.error("Error al cerrar sesión:", err)
      setError("Error al cerrar sesión. Inténtalo de nuevo.")
    } finally {
      setIsLoading(false)
    }
  }

  // Verificar estado periódicamente cuando el modal está abierto
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (isOpen && connectionState === "connected") {
      interval = setInterval(async () => {
        try {
          const response = await fetch(`${WHATSAPP_SERVER_URL}/api/whatsapp`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              action: "getState",
              userId,
              sessionId,
            }),
          })

          if (response.ok) {
            const data = await response.json()
            setConnectionState(data.state)
          }
        } catch (err) {
          console.error("Error al verificar estado:", err)
        }
      }, 5000) // Verificar cada 5 segundos
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isOpen, connectionState])

  return (
    <>
      <button
        onClick={openModal}
        className="w-full py-2 px-4 bg-[#0d3f41] text-white rounded-md hover:bg-[#0a2f30] transition-colors"
      >
        Conectar WhatsApp
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-[#0d3f41]">
                {connectionState === "connected" ? "WhatsApp Conectado" : "Conectar WhatsApp"}
              </h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                <XIcon size={20} />
              </button>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{error}</div>
            )}

            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0d3f41] mx-auto"></div>
                <p className="mt-4 text-gray-600">Cargando...</p>
              </div>
            ) : connectionState === "connected" ? (
              <div className="text-center py-8">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-green-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">¡Has entrado correctamente!</h3>
                <p className="text-gray-600 mb-6">Tu WhatsApp está conectado y listo para usar.</p>
                <p className="text-gray-600 mb-6">Redirigiendo al chat...</p>
                <button
                  onClick={logoutWhatsApp}
                  className="flex items-center justify-center gap-2 w-full py-2 px-4 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                >
                  <LogOutIcon size={18} />
                  Cerrar sesión
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                {qrCode ? (
                  <div className="mx-auto w-64 h-64 relative mb-4">
                    <Image
                      src={qrCode || "/placeholder.svg"}
                      alt="Código QR de WhatsApp"
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                ) : (
                  <div className="mx-auto w-48 h-48 bg-gray-100 flex items-center justify-center mb-4">
                    <QrCodeIcon className="w-24 h-24 text-gray-400" />
                  </div>
                )}
                <p className="text-gray-600 mb-4">Escanea este código QR con tu WhatsApp para conectar tu cuenta</p>
                <p className="text-sm text-gray-500">
                  Abre WhatsApp en tu teléfono &gt; Menú &gt; WhatsApp Web &gt; Escanear código QR
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
