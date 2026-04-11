import useFormulario from "@/data/hooks/useFormulario"
import MiniFormulario from "../template/MiniFormulario"
import Usuario from "@/logic/core/usuario/Usuario"
import { TextInput } from "@mantine/core"
import Texto from "@/logic/utils/Texto"
import CPF from "@/logic/utils/CPF"
import Telefone from "@/logic/utils/Telefone"
import useAuth from "@/data/hooks/useAuth"
import { useEffect } from "react"

export default function Formularios() {
  const {usuario, atualizarUsuario} = useAuth()
  const { dados, alterarAtributo, alterarDados } = useFormulario<Usuario>()

  useEffect(() => {
    if(!usuario) return
    alterarDados(usuario)
  }, [usuario, alterarDados])

  async function salvar() {
    if(!usuario) return 
    await atualizarUsuario(dados)
  }

  return (
    <div className=" flex flex-col gap-5">
      <MiniFormulario
        titulo="Seu Nome"
        descricao="Esse é o nome usado pela plataforma em todas as suas interações."
        msgRodape="O nome deve possuir entre 3 e 80 caracteres."
        podeSalvar={Texto.entre(dados.nome, 3, 80)}
        onClick={salvar}
      >
        <TextInput value={dados.nome ?? ""} onChange={alterarAtributo("nome")}/>
      </MiniFormulario>
      <MiniFormulario
        titulo="CPF"
        descricao="Seu CPF é usado internamente pelo sistema."
        msgRodape="Seus dados estão protegidos sob a LGPD (Lei nº 13.709/2018)"
        podeSalvar={CPF.validar(dados.cpf ?? "")}
        onClick={salvar}
      >
        <TextInput value={CPF.formatar(dados.cpf ?? "")} onChange={alterarAtributo("cpf", CPF.desformatar)} placeholder="CPF não cadastrado" />
      </MiniFormulario>
      <MiniFormulario
        titulo="Telefone"
        descricao="Usado para notificações importantes sobre a sua conta."
        msgRodape="A SCYPay não usará o seu telefone para ligações de telemarket ou de qualquer outra natureza."
        podeSalvar={Telefone.validar(dados.telefone ?? '')}
        onClick={salvar}
      >
        <TextInput value={Telefone.formatar(dados.telefone ?? '')} onChange={alterarAtributo("telefone", Telefone.desformatar)} placeholder="Telefone não cadastrado"/>
      </MiniFormulario>
    </div>
  )
}
