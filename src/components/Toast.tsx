type ToastProps = {
  mensaje: string
}

const Toast = ({ mensaje }: ToastProps) => {
  return (
    <div className="fixed top-5 right-5 bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg z-50">
      <p className="font-bold">{mensaje}</p>
    </div>
  )
}

export default Toast