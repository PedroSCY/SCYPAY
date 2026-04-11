import useFormulario from "@/data/hooks/useFormulario"
import { TipoTransacao } from "@/logic/core/financas/TipoTransacao"
import Transacao from "@/logic/core/financas/Transacao"
import Data from "@/logic/utils/Data"
import Dinheiro from "@/logic/utils/Dinheiro"
import { Button, Group, Modal, Radio, Switch, TextInput } from "@mantine/core"
import { DatePicker, DatePickerInput } from "@mantine/dates"
import React, { useEffect, useMemo, useState } from "react"

export interface FormularioTransacaoProps {
  transacao?: Transacao
  transacaoAlterada?: (transacao: Transacao) => Promise<void>
  transacaoExcluida?: (transacao: Transacao) => Promise<void>
  children: any
  className?: string
}

export default function FormularioTransacao(props: FormularioTransacaoProps) {
  const [aberto, setAberto] = useState<boolean>(false)
  const { dados, alterarAtributo, alterarDados } = useFormulario<Transacao>(
    props.transacao ?? ({} as Transacao),
  )

  useEffect(() => {
    if (aberto) {
      alterarDados(
        props.transacao ??
          ({
            descricao: "",
            valor: 0,
            data: new Date(),
            tipo: TipoTransacao.DESPESA,
            consolidada: false,
          } as Transacao),
      )
    }
  }, [aberto, props.transacao, alterarDados])

  async function salvar() {
    await props.transacaoAlterada?.(dados)
    setAberto(false)
  }

  return (
    <>
      <Modal opened={aberto} onClose={() => setAberto(false)} title="Transação Financeira">
        <div key={aberto ? "aberto" : "fechado"} className="flex flex-col gap-3">
          <Radio.Group value={dados.tipo} onChange={alterarAtributo("tipo")}>
            <Group>
              <Radio value={TipoTransacao.RECEITA} label="Receita" />
              <Radio value={TipoTransacao.DESPESA} label="Despesa" />
            </Group>
          </Radio.Group>
          <TextInput
            label="Descrição"
            value={dados.descricao}
            onChange={alterarAtributo("descricao")}
          />
          <TextInput
            label="Valor"
            value={Dinheiro.formatar(dados.valor)}
            onChange={alterarAtributo("valor", Dinheiro.desformatar)}
          />
          <DatePickerInput
            label="Data"
            placeholder="Selecione uma data"
            value={dados.data}
            onChange={alterarAtributo("data", Data.desfazerTimezone)}
            valueFormat="DD/MM/YYYY"
            locale="pt-br"
          />
          <Switch
            label="Consolidado"
            checked={dados.consolidada}
            onChange={alterarAtributo("consolidada")}
          />
          <div className="flex justify-between mt-7">
            <div className="flex gap-2">
              <Button onClick={salvar}>Salvar</Button>
              <Button variant="default" onClick={() => setAberto(false)}>
                Voltar
              </Button>
            </div>
            {props.transacao && (
              <Button
                color="red"
                onClick={async () => {
                  if (props.transacao && props.transacaoExcluida) {
                    await props.transacaoExcluida(props.transacao)
                    setAberto(false)
                  }
                }}
              >
                Excluir
              </Button>
            )}
          </div>
        </div>
      </Modal>

      <div className={`cursor-pointer ${props.className ?? ""}`} onClick={() => setAberto(true)}>
        {props.children}
      </div>
    </>
  )
}
