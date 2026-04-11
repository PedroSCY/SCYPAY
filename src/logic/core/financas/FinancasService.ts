import Colecao from "@/logic/firebase/db/Colecao"
import Usuario from "../usuario/Usuario"
import Transacao from "./Transacao"

export default class FinancasService {
  private _colecao = new Colecao()

  async salvar(usuario: Usuario, transacao: Transacao) {
    return await this._colecao.salvar(transacao, this._montarCaminho(usuario))
  }

  async excluir(usuario: Usuario, transacao: Transacao) {
    if (!transacao.id) return
    await this._colecao.excluir(this._montarCaminho(usuario), transacao.id!)
  }

  async consultar(usuario: Usuario) {
    const caminho = this._montarCaminho(usuario)
    return await this._colecao.consultar(caminho, "data", "asc")
  }

  async consultarPorMes(usuario: Usuario, data: Date) {
    const primeiro = new Date(data.getFullYear(), data.getMonth(), 1)
    const ultimo = new Date(data.getFullYear(), data.getMonth() + 1, 0, 23, 59, 59)

    const caminho = this._montarCaminho(usuario)
    return await this._colecao.consultarComFiltros(caminho, [
      { atributo: "data", op: ">=", valor: primeiro },
      { atributo: "data", op: "<=", valor: ultimo },
    ])
  }


  private _montarCaminho(usuario: Usuario): string {
    const caminho = `financas/${usuario.email}/transacoes`
    return caminho
  }
}
