"use client"

import { XIcon } from "lucide-react"
import Image from "next/image"

type Chat = {
  id: string
  name: string
  lastMessage: string
  time: string
  avatar: string
  unread?: number
}

interface ContactInfoModalProps {
  isOpen: boolean
  onClose: () => void
  contact: Chat | undefined
  onExportContact: () => void
}

export default function ContactInfoModal({ isOpen, onClose, contact, onExportContact }: ContactInfoModalProps) {
  if (!isOpen || !contact) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-[#0d3f41]">Información del contacto</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <XIcon size={20} />
          </button>
        </div>

        <div className="flex flex-col items-center mb-6">
          <div className="w-32 h-32 relative mb-4">
            <Image
              src={contact.avatar || "/placeholder.svg"}
              alt="Contacto"
              fill
              className="rounded-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-semibold">{contact.name}</h2>
          <p className="text-gray-500">+1 234 567 890</p>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <h4 className="text-sm font-semibold text-gray-500 mb-2">Acerca de</h4>
          <p className="text-gray-700 mb-4">Disponible</p>
        </div>

        <div className="flex justify-center mt-6">
          <button
            className="flex items-center gap-2 py-2 px-6 bg-[#0d3f41] text-white rounded-md hover:bg-[#0a2f30] transition-colors"
            onClick={onExportContact}
          >
            Exportar contacto
          </button>
        </div>
      </div>
    </div>
  )
}
