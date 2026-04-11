import { TipoTransacao } from "@/logic/core/financas/TipoTransacao"
import Transacao from "@/logic/core/financas/Transacao"
import Data from "@/logic/utils/Data"
import Dinheiro from "@/logic/utils/Dinheiro"
import { Switch } from "@mantine/core"
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"
import FormularioTransacao from "../../formulario"


interface TransacaoProps {
  indice: number
  transacao: Transacao
  transacaoAlterada?: (transacao: Transacao) => Promise<void>
  transacaoExcluida?: (transacao: Transacao) => Promise<void>
}

export default function TransacaoItem(props: TransacaoProps) {
  const receita = props.transacao.tipo === TipoTransacao.RECEITA

  return (
    <div className={`relative flex items-center gap-3 text-fg-1 p-3 ${props.indice % 2 === 0 ? "bg-bg-1" : "bg-bg-2"}`}>
      <FormularioTransacao 
        transacao={props.transacao}
        transacaoAlterada={props.transacaoAlterada}
        transacaoExcluida={props.transacaoExcluida}
        className="flex items-center gap-3 w-full"
      >
        <div
          className={`flex justify-center items-center min-w-9 min-h-9 rounded-full ${props.transacao.tipo === "receita" ? "bg-success" : "bg-error"}`}
        >
          {props.transacao.tipo === "receita" ? <IconTrendingUp /> : <IconTrendingDown />}
        </div>
        <span className="w-1/3">{props.transacao.descricao}</span>
        <span className="hidden sm:flex justify-center w-1/3">{Data.diaMes.formatar(props.transacao.data)}</span>
        <span className="flex sm:hidden justify-center w-1/3">{Data.diaMes.formatar(props.transacao.data, true)}</span>
        <span className={`flex justify-center w-1/3 font-bold ${receita ? "text-success" : "text-error"}`}>
          {Dinheiro.formatar(props.transacao.valor)}
        </span>
      </FormularioTransacao>
      <span className="hidden sm:block w-11">
        <Switch
          className="flex"
          checked={props.transacao.consolidada}
          onChange={(e) => {
            e.stopPropagation()
            e.preventDefault()
            const consolidada = e.currentTarget.checked
            props.transacaoAlterada?.({ ...props.transacao, consolidada })
          }}
        />
      </span>
    </div>
  )
}
