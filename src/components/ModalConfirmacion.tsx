import type { Patient } from '../types'

type ModalConfirmacionProps = {
  paciente: Patient | null
  onConfirmar: () => void
  onCancelar: () => void
}

const ModalConfirmacion = ({
  paciente,
  onConfirmar,
  onCancelar,
}: ModalConfirmacionProps) => {
  if (!paciente) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h3 className="text-2xl font-black text-center mb-4 text-gray-800">
          Confirmar eliminación
        </h3>

        <p className="text-center text-gray-600 mb-6">
          ¿Estás seguro de que deseas eliminar al paciente{' '}
          <span className="font-bold text-indigo-600">{paciente.name}</span>?
        </p>

        <div className="flex flex-col md:flex-row gap-3">
          <button
            type="button"
            onClick={onCancelar}
            className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-lg transition-colors cursor-pointer"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={onConfirmar}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-colors cursor-pointer"
          >
            Sí, eliminar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalConfirmacion