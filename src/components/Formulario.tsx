import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { usePacienteStore } from '../store/store'
import type { DraftPatient } from '../types'

const Formulario = () => {
  const agregarPaciente = usePacienteStore((state) => state.agregarPaciente)
  const pacienteActivo = usePacienteStore((state) => state.pacienteActivo)
  const actualizarPaciente = usePacienteStore((state) => state.actualizarPaciente)
  const limpiarPacienteActivo = usePacienteStore((state) => state.limpiarPacienteActivo)

  const [paciente, setPaciente] = useState<DraftPatient>({
    name: '',
    caretaker: '',
    email: '',
    date: '',
    symptoms: '',
  })

  const [error, setError] = useState('')

  useEffect(() => {
    if (pacienteActivo) {
      setPaciente({
        name: pacienteActivo.name,
        caretaker: pacienteActivo.caretaker,
        email: pacienteActivo.email,
        date: pacienteActivo.date,
        symptoms: pacienteActivo.symptoms,
      })
    }
  }, [pacienteActivo])

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setPaciente({
      ...paciente,
      [e.target.name]: e.target.value,
    })
  }

  const limpiarFormulario = () => {
    setPaciente({
      name: '',
      caretaker: '',
      email: '',
      date: '',
      symptoms: '',
    })
    setError('')
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (Object.values(paciente).includes('')) {
      setError('Todos los campos son obligatorios')
      return
    }

    if (pacienteActivo) {
      actualizarPaciente(paciente)
    } else {
      agregarPaciente(paciente)
    }

    limpiarFormulario()
  }

  const handleCancelar = () => {
    limpiarPacienteActivo()
    limpiarFormulario()
  }

  return (
    <div className="md:w-1/2 lg:w-2/5 mx-5">
      <h2 className="font-black text-3xl text-center">Seguimiento Pacientes</h2>

      <p className="text-lg mt-5 text-center mb-10">
        {pacienteActivo ? 'Edita el Paciente y ' : 'Añade Pacientes y '}
        <span className="text-indigo-600 font-bold">
          {pacienteActivo ? 'Actualiza su Información' : 'Administralos'}
        </span>
      </p>

      {error && (
        <p className="bg-red-600 text-white text-center p-3 uppercase font-bold mb-5 rounded-md">
          {error}
        </p>
      )}

      <form
        className="bg-white shadow-md rounded-lg py-10 px-5 mb-10"
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="mb-5">
          <label htmlFor="name" className="text-sm uppercase font-bold">
            Nombre Mascota
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Nombre de la Mascota"
            className="w-full p-3 border border-gray-100"
            value={paciente.name}
            onChange={handleChange}
          />
        </div>

        <div className="mb-5">
          <label htmlFor="caretaker" className="text-sm uppercase font-bold">
            Nombre Propietario
          </label>
          <input
            id="caretaker"
            name="caretaker"
            type="text"
            placeholder="Nombre del Propietario"
            className="w-full p-3 border border-gray-100"
            value={paciente.caretaker}
            onChange={handleChange}
          />
        </div>

        <div className="mb-5">
          <label htmlFor="email" className="text-sm uppercase font-bold">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email de Registro"
            className="w-full p-3 border border-gray-100"
            value={paciente.email}
            onChange={handleChange}
          />
        </div>

        <div className="mb-5">
          <label htmlFor="date" className="text-sm uppercase font-bold">
            Alta
          </label>
          <input
            id="date"
            name="date"
            type="date"
            className="w-full p-3 border border-gray-100"
            value={paciente.date}
            onChange={handleChange}
          />
        </div>

        <div className="mb-5">
          <label htmlFor="symptoms" className="text-sm uppercase font-bold">
            Síntomas
          </label>
          <textarea
            id="symptoms"
            name="symptoms"
            placeholder="Describe los síntomas"
            className="w-full p-3 border border-gray-100"
            value={paciente.symptoms}
            onChange={handleChange}
          />
        </div>

        <input
          type="submit"
          className="bg-indigo-600 w-full p-3 text-white uppercase font-bold hover:bg-indigo-700 cursor-pointer transition-colors"
          value={pacienteActivo ? 'Actualizar Paciente' : 'Guardar Paciente'}
        />

        {pacienteActivo && (
          <button
            type="button"
            className="bg-gray-600 w-full p-3 text-white uppercase font-bold hover:bg-gray-700 cursor-pointer transition-colors mt-3"
            onClick={handleCancelar}
          >
            Cancelar Edición
          </button>
        )}
      </form>
    </div>
  )
}

export default Formulario