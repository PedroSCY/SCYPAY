import { Button } from "@mantine/core"
import { IconPlus } from "@tabler/icons-react"
import React from "react"
import FormularioTransacao from "../formulario"
import Transacao from "@/logic/core/financas/Transacao"

interface NovaTransacaoProps {
    transacaoAlterada?: (transacao: Transacao) => Promise<void>
}

export default function NovaTransacao(props: NovaTransacaoProps) {
  return (
    <FormularioTransacao transacaoAlterada={props.transacaoAlterada}>
      <Button leftSection={<IconPlus />} className="bg-primary-dark! hover:bg-primary!">
        <span className="hidden sm:inline">Nova transação</span>
        <span className="sm:hidden">Novo</span>
      </Button>
    </FormularioTransacao>
  )
}
