import { Button } from "@mantine/core"
import { ReactNode } from "react"

interface MiniFormularioProps {
  titulo: string
  descricao: string
  msgRodape: string
  textoBotao?: string
  podeSalvar?: boolean
  children: ReactNode
  onClick?: ()=> void
}

export default function MiniFormulario(props: MiniFormularioProps) {
  return (
    <div className="flex flex-col overflow-hidden border border-border-lv1 rounded-lg shadow bg-bg-1">
      <div className="flex flex-col p-7">
        <div className="text-3xl font-black">{props.titulo}</div>
        <div className="mt-4 text-fg-3">{props.descricao}</div>
        <div className="mt-3">{props.children}</div>
      </div>
      <div className="
      flex justify-end sm:justify-between  items-center bg-bg-2 px-7 py-5">
        <span className="hidden md:inline text-fg-3">{props.msgRodape}</span>
        <Button
        disabled={!props.podeSalvar}
        onClick={()=> props.podeSalvar? props.onClick?.() : undefined}
        >{props.textoBotao ?? "Salvar"}</Button>
      </div>
    </div>
  )
}
