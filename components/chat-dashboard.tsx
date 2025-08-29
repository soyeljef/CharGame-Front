"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Search, ArrowLeft, MoreVertical, Paperclip, Smile, Send, Mic } from "lucide-react"
import Image from "next/image"
import ContactInfoModal from "./contact-info-modal"

type Message = {
  id: string
  content: string
  sender: "user" | "contact"
  timestamp: string
}

type Chat = {
  id: string
  name: string
  lastMessage: string
  time: string
  avatar: string
  unread?: number
}

export default function ChatDashboard() {
  const [activeChat, setActiveChat] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [showMenu, setShowMenu] = useState(false)
  const [showContactInfo, setShowContactInfo] = useState(false)

  // Datos de ejemplo
  const chats: Chat[] = [
    {
      id: "1",
      name: "David",
      lastMessage: "Hola, David",
      time: "10:56",
      avatar: "/media/avatar-default.jpg",
    },
    {
      id: "2",
      name: "Cena de Navidad",
      lastMessage: "Para a recoger ese grupo, chicos",
      time: "09:15",
      avatar: "/media/avatar-default.jpg",
    },
    {
      id: "3",
      name: "Mascotas",
      lastMessage: "🐶",
      time: "08:10",
      avatar: "/media/avatar-default.jpg",
    },
  ]

  const messages: Record<string, Message[]> = {
    "1": [
      {
        id: "1",
        content: "Hola, ¿cómo estás?",
        sender: "contact",
        timestamp: "10:30",
      },
      {
        id: "2",
        content: "¡Bien! ¿Y tú?",
        sender: "user",
        timestamp: "10:32",
      },
      {
        id: "3",
        content: "Todo bien por aquí",
        sender: "contact",
        timestamp: "10:33",
      },
      {
        id: "4",
        content: "¿Nos vemos mañana?",
        sender: "user",
        timestamp: "10:35",
      },
      {
        id: "5",
        content: "21 DE ENERO DE 2023",
        sender: "user",
        timestamp: "",
      },
      {
        id: "6",
        content: "Hola, David",
        sender: "contact",
        timestamp: "10:56",
      },
    ],
    "2": [
      {
        id: "1",
        content: "Hola a todos",
        sender: "contact",
        timestamp: "09:10",
      },
      {
        id: "2",
        content: "¿A qué hora es la cena?",
        sender: "user",
        timestamp: "09:12",
      },
      {
        id: "3",
        content: "Para a recoger ese grupo, chicos",
        sender: "contact",
        timestamp: "09:15",
      },
    ],
    "3": [
      {
        id: "1",
        content: "Miren mi nuevo perrito",
        sender: "contact",
        timestamp: "08:05",
      },
      {
        id: "2",
        content: "¡Qué lindo!",
        sender: "user",
        timestamp: "08:07",
      },
      {
        id: "3",
        content: "🐶",
        sender: "contact",
        timestamp: "08:10",
      },
    ],
  }

  // Obtener el chat activo
  const activeContactInfo = activeChat ? chats.find((c) => c.id === activeChat) : undefined

  // Desplazarse al final de los mensajes cuando cambia el chat activo
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [activeChat])

  const handleSendMessage = () => {
    if (!message.trim() || !activeChat) return

    // Aquí implementarías la lógica para enviar el mensaje
    console.log("Mensaje enviado:", message)
    setMessage("")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleExportContact = () => {
    // Aquí iría la lógica para exportar el contacto
    alert("Contacto exportado")
    setShowContactInfo(false)
  }

  // Cerrar el menú cuando se hace clic fuera de él
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showMenu && !(event.target as Element).closest(".menu-container")) {
        setShowMenu(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showMenu])

  return (
    <div className="flex h-[calc(100vh-2rem)] w-full max-w-6xl mx-auto overflow-hidden rounded-lg shadow-lg">
      {/* Panel lateral de chats */}
      <div className="w-1/3 flex flex-col border-r border-gray-200 bg-white">
        {/* Cabecera del panel lateral */}
        <div className="bg-[#0d3f41] text-white p-3 flex items-center justify-between">
          <div className="flex items-center">
            <Image src="/media/avatar-default.jpg" alt="Perfil" width={40} height={40} className="rounded-full" />
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-1 rounded-full hover:bg-[#0a2f30]">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>

        {/* Barra de búsqueda */}
        <div className="p-2 bg-gray-100">
          <div className="relative">
            <input
              type="text"
              placeholder="Busca o empieza un chat nuevo"
              className="w-full py-2 pl-10 pr-4 rounded-lg bg-white text-sm focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
          </div>
        </div>

        {/* Lista de chats */}
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div
              key={chat.id}
              className={`flex items-center p-3 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                activeChat === chat.id ? "bg-gray-100" : ""
              }`}
              onClick={() => setActiveChat(chat.id)}
            >
              <Image
                src={chat.avatar || "/placeholder.svg"}
                alt={chat.name}
                width={50}
                height={50}
                className="rounded-full mr-3"
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between">
                  <h3 className="text-sm font-semibold truncate">{chat.name}</h3>
                  <span className="text-xs text-gray-500">{chat.time}</span>
                </div>
                <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
              </div>
              {chat.unread && (
                <div className="ml-2 bg-[#0d3f41] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {chat.unread}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Panel principal de chat */}
      <div className="flex-1 flex flex-col bg-[#e5ddd5] bg-opacity-30">
        {activeChat ? (
          <>
            {/* Cabecera del chat */}
            <div className="bg-[#0d3f41] text-white p-3 flex items-center justify-between">
              <div className="flex items-center">
                <button className="p-1 mr-2 rounded-full hover:bg-[#0a2f30] md:hidden">
                  <ArrowLeft size={20} />
                </button>
                <Image
                  src={chats.find((c) => c.id === activeChat)?.avatar || ""}
                  alt="Chat"
                  width={40}
                  height={40}
                  className="rounded-full mr-3"
                />
                <div>
                  <h2 className="font-semibold">{chats.find((c) => c.id === activeChat)?.name}</h2>
                  <p className="text-xs">En línea</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button className="p-1 rounded-full hover:bg-[#0a2f30]">
                  <Search size={20} />
                </button>
                <div className="relative">
                  <button className="p-1 rounded-full hover:bg-[#0a2f30]" onClick={() => setShowMenu(!showMenu)}>
                    <MoreVertical size={20} />
                  </button>

                  {/* Menú desplegable */}
                  {showMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 menu-container">
                      <ul className="py-1">
                        <li>
                          <button
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => {
                              setShowContactInfo(true)
                              setShowMenu(false)
                            }}
                          >
                            Información del contacto
                          </button>
                        </li>
                        <li>
                          <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            Silenciar notificaciones
                          </button>
                        </li>
                        <li>
                          <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                            Vaciar chat
                          </button>
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Mensajes */}
            <div
              className="flex-1 p-4 overflow-y-auto"
              style={{
                backgroundImage: "url('/chat-background-pattern.png')",
                backgroundSize: "30%",
                backgroundRepeat: "repeat",
              }}
            >
              {messages[activeChat]?.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} mb-4`}>
                  {msg.content === "21 DE ENERO DE 2023" ? (
                    <div className="bg-white bg-opacity-70 text-gray-500 text-xs py-1 px-3 rounded-lg mx-auto">
                      {msg.content}
                    </div>
                  ) : (
                    <div
                      className={`max-w-[70%] p-2 rounded-lg relative ${
                        msg.sender === "user" ? "bg-[#dcf8c6] text-gray-800" : "bg-white text-gray-800"
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      {msg.timestamp && (
                        <span className="text-[10px] text-gray-500 float-right mt-1 ml-2">{msg.timestamp}</span>
                      )}
                    </div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Entrada de mensaje */}
            <div className="bg-gray-100 p-3 flex items-center">
              <button className="p-2 text-gray-500 hover:text-gray-700">
                <Smile size={24} />
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700">
                <Paperclip size={24} />
              </button>
              <div className="flex-1 mx-2">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Escribe un mensaje"
                  className="w-full p-2 rounded-lg resize-none focus:outline-none"
                  rows={1}
                />
              </div>
              {message.trim() ? (
                <button className="p-2 text-[#0d3f41] hover:text-[#0a2f30]" onClick={handleSendMessage}>
                  <Send size={24} />
                </button>
              ) : (
                <button className="p-2 text-[#0d3f41] hover:text-[#0a2f30]">
                  <Mic size={24} />
                </button>
              )}
            </div>
          </>
        ) : (
          // Estado cuando no hay chat seleccionado
          <div className="flex-1 flex flex-col items-center justify-center bg-gray-50">
            <div className="text-center p-8">
              <div className="w-64 h-64 mx-auto mb-6 opacity-20">
                <Image src="/chat-illustration.png" alt="Chat" width={256} height={256} />
              </div>
              <h2 className="text-2xl font-semibold text-[#0d3f41] mb-2">ChatGame</h2>
              <p className="text-gray-500 mb-6">Selecciona un chat para comenzar a enviar mensajes</p>
            </div>
          </div>
        )}
      </div>

      {/* Modal de información del contacto (ahora como componente separado) */}
      <ContactInfoModal
        isOpen={showContactInfo}
        onClose={() => setShowContactInfo(false)}
        contact={activeContactInfo}
        onExportContact={handleExportContact}
      />
    </div>
  )
}
