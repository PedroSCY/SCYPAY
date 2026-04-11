import CampoMesAno from "@/components/template/CampoMesAno"
import TituloSecao from "@/components/template/TituloSesao"
import useFormulario from "@/data/hooks/useFormulario"
import useTransacoes, { TipoExibicao } from "@/data/hooks/useTransacoes"
import Transacao from "@/logic/core/financas/Transacao"
import { IconArrowsRightLeft, IconLayoutGrid, IconList } from "@tabler/icons-react"
import React, { useState } from "react"
import NovaTransacao from "./NovaTransacao"
import { SegmentedControl } from "@mantine/core"
import NaoEncontrado from "@/components/template/NaoEncontrado"
import TransacoesEmLista from "./lista"
import TransacoesEmGrade from "./grade"

interface TransacoesProps {
  data?: Date
  transacoes: Transacao[]
  dataMudou?: (data: Date) => void
  transacaoAlterada?: (transacao: Transacao) => Promise<void>
  transacaoExcluida?: (transacao: Transacao) => Promise<void>
}

export default function Transacoes(props: TransacoesProps) {
  const { tipoExibicao, alterarTipoExibicao } = useTransacoes()

  return (
    <>
      <TituloSecao
        icone={IconArrowsRightLeft}
        principal="Minhas Transações"
        sub="Suas transações organizadas por Mês!"
        className="mb-5"
      />
      <div className="flex flex-col-reverse gap-y-4 sm:flex-row justify-between items-center mb-5">
        <div className="flex items-center gap-3">
          <CampoMesAno data={props.data} dataMudou={props.dataMudou} />
        </div>
        <div className="flex items-center gap-1 w-full justify-between flex-row-reverse sm:flex-row sm:justify-center sm:w-fit">
          <NovaTransacao transacaoAlterada={props.transacaoAlterada} />
          <SegmentedControl
            value={tipoExibicao}
            onChange={alterarTipoExibicao}
            data={[
              { label: <IconList />, value: "lista" },
              { label: <IconLayoutGrid />, value: "grade" },
            ]}
          />
        </div>
      </div>
      {props.transacoes.length === 0 ? (
        <NaoEncontrado>Nenhuma transação encontrada</NaoEncontrado>
      ) : tipoExibicao === "lista" ? (
        <TransacoesEmLista
          transacoes={props.transacoes}
          transacaoAlterada={props.transacaoAlterada}
          transacaoExcluida={props.transacaoExcluida}
        />
      ) : (
        <TransacoesEmGrade
          transacoes={props.transacoes}
          transacaoAlterada={props.transacaoAlterada}
          transacaoExcluida={props.transacaoExcluida}
        />
      )}
    </>
  )
}
