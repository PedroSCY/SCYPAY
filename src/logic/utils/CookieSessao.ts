import Cookies from "js-cookie"
import Usuario from "../core/usuario/Usuario"

export default class CookieSessao {
  private static readonly NOME_COOKIE: string = "UserAuth"

  static criar(conteudo: string, opcoes?: any) {
    Cookies.set(this.NOME_COOKIE, conteudo, opcoes)
  }

  static pegar() {
    return Cookies.get(this.NOME_COOKIE)
  }

  static limpar() {
    Cookies.remove(this.NOME_COOKIE)
  }

  static gerenciar(usuario: Usuario | null) {
    if (usuario) {
      CookieSessao.criar("Logado", {
        expires: 1,
        sameSite: "None",
        secure: true,
      })
    } else {
      CookieSessao.limpar()
    }
  }
}
