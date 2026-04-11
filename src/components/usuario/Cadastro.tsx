"use client"
import Pagina from '../template/Pagina'
import Cabecalho from '../template/Cabecalho'
import Conteudo from '../template/Conteudo'
import TituloSecao from '../template/TituloSesao'
import { IconForms } from '@tabler/icons-react'
import Formularios from './Formularios'
import useAuth from '@/data/hooks/useAuth'

export default function CadastroUsuario() {

  const {usuario} = useAuth()

  return (
    <Pagina>
      <Cabecalho/>
      <Conteudo className='gap-7'>
        <TituloSecao icone={IconForms} principal='Dados Cadastrais' sub={`Imformações de ${usuario?.nome?.split(" ").slice(0,2).join(" ")}`}/>
        <Formularios/>
      </Conteudo>
    </Pagina>
  )
}
