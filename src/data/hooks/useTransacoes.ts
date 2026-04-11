import { useCallback, useEffect, useState } from "react"
import useAuth from "./useAuth"
import Transacao from "@/logic/core/financas/Transacao"
import servicos from "@/logic/core"

export type TipoExibicao = "lista" | "grade"

export default function useTransacoes() {
  const { usuario } = useAuth()
  const [data, setData] = useState<Date>(new Date())
  const [tipoExibicao, setTipoExibicao] = useState<TipoExibicao>("lista")
  const [transacoes, setTransacoes] = useState<Transacao[]>([])
  const [transacao, setTransacao] = useState<Transacao | null>(null)

  const buscarTransacoes = useCallback(async () => {
    if (!usuario) return
    const transacoes = await servicos.financas.consultarPorMes(usuario,data)
    setTransacoes(transacoes)
  }, [usuario, data])

  async function salvarTransacao(transacao: Transacao) {
    if (!usuario) return
    await servicos.financas.salvar(usuario, transacao)
    setTransacao(null)
    await buscarTransacoes()
  }

  async function excluirTransacao(transacao: Transacao) {
    if (!usuario) return
    servicos.financas.excluir(usuario, transacao)
    setTransacao(null)
    await buscarTransacoes()
  }

  useEffect(() => {
    ;(async () => {
      await buscarTransacoes()
    })()
  }, [buscarTransacoes])

  return {
    data,
    transacao,
    transacoes,
    tipoExibicao,
    salvar: salvarTransacao,
    excluir: excluirTransacao,
    selecionar: setTransacao,
    alterarData: setData,
    alterarTipoExibicao: setTipoExibicao

  }
}
