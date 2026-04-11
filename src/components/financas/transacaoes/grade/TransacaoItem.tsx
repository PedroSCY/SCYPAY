import Transacao from "@/logic/core/financas/Transacao"
import FormularioTransacao from "../../formulario"
import { TipoTransacao } from "@/logic/core/financas/TipoTransacao"
import Data from "@/logic/utils/Data"
import Dinheiro from "@/logic/utils/Dinheiro"
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"

interface TransacaoItemProps {
  transacao: Transacao
  transacaoAlterada?: (transacao: Transacao) => Promise<void>
  transacaoExcluida?: (transacao: Transacao) => Promise<void>
}
export default function TransacaoItem(props: TransacaoItemProps) {
  return (
    <FormularioTransacao
      transacao={props.transacao}
      transacaoAlterada={props.transacaoAlterada}
      transacaoExcluida={props.transacaoExcluida}
    >
      <div
        className={`relative flex flex-col justify-between rounded-lg p-4 text-white overflow-hidden h-24`}
      >
        <div
          className={`absolute top-0 left-0 w-full h-full dark:opacity-70 bg-linear-to-r ${
            props.transacao.tipo === TipoTransacao.RECEITA
              ? "from-primary dark:from-primary-light via-primary-dark dark:via-primary to-primary-darker dark:to-primary-dark"
              : "from-rose-600 via-red-600 to-red-800"
          }`}
        ></div>
        <div className="flex justify-between items-center">
          <span className="z-10 font-light opacity-75">{props.transacao.descricao}</span>
          <span className="z-10 font-light opacity-75 text-sm">{Data.diaMes.formatar(props.transacao.data)}</span>
        </div>
        <span className="z-10 text-3xl font-black">
          {Dinheiro.formatar(props.transacao.valor)}
        </span>
        {props.transacao.tipo === TipoTransacao.RECEITA ? (
          <IconTrendingUp size={40} stroke={1} className="absolute bottom-1 right-2 text-white opacity-30"/>
        ): (
          <IconTrendingDown size={40} stroke={1} className="absolute bottom-1 right-2 text-white opacity-30"/>
        )}
      </div>
    </FormularioTransacao>
  )
}
