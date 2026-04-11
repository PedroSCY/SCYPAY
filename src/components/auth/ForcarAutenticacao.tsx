"use client"
import useAuth from "@/data/hooks/useAuth"
import { ReactNode, useEffect } from "react"
import Carregando from "../template/Carregando"
import { useRouter } from "next/navigation"
import { PATH_LANDING } from "@/data/constants/Rotas"

export default function ForcarAutenticacao(props: { children: ReactNode }) {
  const router = useRouter()
  const { carregando, usuario } = useAuth()

  useEffect(() => {
    if (!carregando && !usuario) {
      router.push(PATH_LANDING)
    }
  }, [carregando, usuario, router])

  if (carregando || !usuario) {
    return <Carregando />
  }
  return props.children
}
