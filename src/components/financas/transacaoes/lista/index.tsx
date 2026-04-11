import Transacao from "@/logic/core/financas/Transacao"
import Data from "@/logic/utils/Data"
import Dinheiro from "@/logic/utils/Dinheiro"
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react"
import TransacaoItem from "./TransacaoItem"

interface ListaProps {
  transacoes: Transacao[]
  transacaoAlterada?: (transacao: Transacao) => Promise<void>
  transacaoExcluida?: (transacao: Transacao) => Promise<void>
}

export default function TransacoesEmLista(props: ListaProps) {
  function renderizarTransacoes() {
    return props.transacoes.map((transacao, i) => {
      return (
        <TransacaoItem
          key={transacao.id}
          indice={i}
          transacao={transacao}
          transacaoAlterada={props.transacaoAlterada}
          transacaoExcluida={props.transacaoExcluida}
        />
      )
    })
  }

  return (
    <div className={`flex flex-col border border-border-lv1 rounded-xl overflow-hidden`}>
      <div className="flex items-center gap-3 bg-background text-foreground p-3">
        <div className=" w-10 h-9"></div>
        <div className="font-black w-1/3">Descrição</div>
        <div className="flex justify-center font-black w-1/3">Data</div>
        <div className="flex justify-center font-black w-1/3">Valor</div>
        <div className="hidden sm:block w-11"></div>
      </div>
      {renderizarTransacoes()}
    </div>
  )
}
