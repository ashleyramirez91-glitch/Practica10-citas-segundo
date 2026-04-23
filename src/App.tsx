import Formulario from './components/Formulario'
import ListadoPacientes from './components/ListadoPacientes'

function App() {
  return (
    <div className="container mx-auto mt-10">
      <h1 className="font-black text-5xl text-center md:w-2/3 mx-auto">
        Administrador de Pacientes de{' '}
        <span className="text-indigo-600">Veterinaria</span>
      </h1>

      <div className="mt-12 md:flex">
        <Formulario />
        <ListadoPacientes />
      </div>
    </div>
  )
}

export default App