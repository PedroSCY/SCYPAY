
import SpinnerGradiente from "../ui/dinamic/SpinnerDegrade"


export default function Carregando() {
  return (
    <div className="pagina justify-center items-center gap-10">
      <div className="flex flex-col justify-center items-center text-fg-3/80 text-xl">
        <span>Processando informações...</span>
        <span>Por favor, aguarde.</span>
      </div>
      <SpinnerGradiente style="primary"/>
    </div>
  )
}
