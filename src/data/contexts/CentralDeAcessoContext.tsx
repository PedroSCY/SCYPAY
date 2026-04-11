"use client"
import servicos from "@/logic/core"
import Usuario from "@/logic/core/usuario/Usuario"
import CookieSessao from "@/logic/utils/CookieSessao"
import { useRouter } from "next/navigation"
import { createContext, ReactNode, useEffect, useState } from "react"
import { PATH_FINANCAS } from "../constants/Rotas"

interface CentralDeAcessoContextProps {
  carregando: boolean
  usuario: Usuario | null
  atualizarUsuario: (usuario: Usuario) => Promise<void>
  loginGoogle: () => Promise<Usuario | null>
  logout: () => Promise<void>
}

const CentralDeAcessoContext = createContext<CentralDeAcessoContextProps>({
  carregando: false,
  usuario: null,
  atualizarUsuario: async () => {},
  loginGoogle: async () => null,
  logout: async () => {},
})

export function CentralDeAcessoProvider(props: { children: ReactNode }) {
  const [carregando, setCarregando] = useState<boolean>(true)
  const [usuario, setUsuario] = useState<Usuario | null>(null)

  const router = useRouter()

  async function atualizarUsuario(novoUsuario: Usuario) {
    if (usuario && usuario.email !== novoUsuario.email) return logout()
    if (usuario && novoUsuario && usuario.email === novoUsuario.email) {
      await servicos.usuario.salvar(novoUsuario)
      setUsuario(novoUsuario)
    }
  }

  async function loginGoogle() {
    const usuario = await servicos.usuario.loginGoogle()
    if (!usuario) return null
    _autenticar(usuario)
    router.push(PATH_FINANCAS)
    return usuario
  }

  async function logout() {
    await servicos.usuario.logout()
    _autenticar(null)
  }

  function _autenticar(usuario: Usuario | null) {
    if (usuario) {
      setUsuario(usuario)
      _configurarSessao(true)
      return usuario
    } else {
      setUsuario(null)
      _configurarSessao(false)
      return null
    }
  }

  function _configurarSessao(logado: boolean) {
    if (!logado) return CookieSessao.limpar()
    CookieSessao.criar("Logado", {
      expires: 1,
      sameSite: "None",
      secure: true,
    })
  }

  useEffect(() => {
    const cancelar = servicos.usuario.monitorarAutenticacao((usuario) => {
      _autenticar(usuario)
      setCarregando(false)
    })

    return () => cancelar()
  }, [])

  return (
    <CentralDeAcessoContext.Provider value={{ carregando, usuario, atualizarUsuario,loginGoogle, logout }}>
      {props.children}
    </CentralDeAcessoContext.Provider>
  )
}

export default CentralDeAcessoContext
