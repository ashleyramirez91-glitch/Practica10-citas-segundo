import { useState } from 'react'
import { usePacienteStore } from '../store/store'
import type { Patient } from '../types'
import ModalConfirmacion from './ModalConfirmacion'
import Toast from './Toast'

type PacienteProps = {
  paciente: Patient
}

const Paciente = ({ paciente }: PacienteProps) => {
  const establecerPacienteActivo = usePacienteStore(
    (state) => state.establecerPacienteActivo
  )
  const eliminarPaciente = usePacienteStore((state) => state.eliminarPaciente)

  const [modalAbierto, setModalAbierto] = useState(false)
  const [mostrarToast, setMostrarToast] = useState(false)

  const handleClickEditar = () => {
    establecerPacienteActivo(paciente)
  }

  const handleAbrirModal = () => {
    setModalAbierto(true)
  }

  const handleCerrarModal = () => {
    setModalAbierto(false)
  }

  const handleEliminarPaciente = () => {
    eliminarPaciente(paciente.id)
    setModalAbierto(false)
    setMostrarToast(true)

    setTimeout(() => {
      setMostrarToast(false)
    }, 3000)
  }

  return (
    <>
      {modalAbierto && (
        <ModalConfirmacion
          paciente={paciente}
          onConfirmar={handleEliminarPaciente}
          onCancelar={handleCerrarModal}
        />
      )}

      {mostrarToast && <Toast mensaje="Paciente eliminado exitosamente" />}

      <div className="bg-white shadow-md px-5 py-10 rounded-xl mb-5">
        <p className="font-bold mb-3 text-gray-700 uppercase">
          Nombre:{' '}
          <span className="font-normal normal-case">{paciente.name}</span>
        </p>

        <p className="font-bold mb-3 text-gray-700 uppercase">
          Propietario:{' '}
          <span className="font-normal normal-case">{paciente.caretaker}</span>
        </p>

        <p className="font-bold mb-3 text-gray-700 uppercase">
          Email:{' '}
          <span className="font-normal normal-case">{paciente.email}</span>
        </p>

        <p className="font-bold mb-3 text-gray-700 uppercase">
          Fecha Alta:{' '}
          <span className="font-normal normal-case">{paciente.date}</span>
        </p>

        <p className="font-bold mb-3 text-gray-700 uppercase">
          Síntomas:{' '}
          <span className="font-normal normal-case">{paciente.symptoms}</span>
        </p>

        <div className="flex flex-col lg:flex-row gap-3 mt-5">
          <button
            type="button"
            className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
            onClick={handleClickEditar}
          >
            Editar
          </button>

          <button
            type="button"
            className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
            onClick={handleAbrirModal}
          >
            Eliminar
          </button>
        </div>
      </div>
    </>
  )
}

export default Paciente