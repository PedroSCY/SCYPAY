"use client"
import Pagina from "../template/Pagina"
import Cabecalho from "../template/Cabecalho"
import Conteudo from "../template/Conteudo"
import useTransacoes from "@/data/hooks/useTransacoes"
import Transacoes from "./transacaoes"
import Resumo from "./resumo"

export default function Financas() {
  const {data, transacoes, salvar, excluir, alterarData } = useTransacoes()

  return (
    <Pagina>
      <Cabecalho />
      <Conteudo>
        <Resumo transacoes={transacoes} className="mb-7" />
        <Transacoes
          data={data}
          transacoes={transacoes}
          dataMudou={alterarData}
          transacaoAlterada={salvar}
          transacaoExcluida={excluir}
        />
      </Conteudo>
    </Pagina>
  )
}
