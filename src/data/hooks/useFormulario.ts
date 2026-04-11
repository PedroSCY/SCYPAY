"use client"
import { useCallback, useState } from "react"

export default function useFormulario<T = any>(dadosIniciais?: T | null) {
  const [dados, setDados] = useState<T>(dadosIniciais ?? ({} as T))

  const _obterValor = useCallback((v: any) => {
    const target = v?.currentTarget ?? v?.target
    const checkbox = target?.type === "checkbox"
    const valor = checkbox ? target?.checked : target?.value
    return valor ?? v
  }, [])

  const alterarDados = useCallback(function (dados: T) {
    setDados(dados)
  }, [])

  const alterarAtributo = useCallback(
    (atributo: string, fn?: (valor: any) => any) => {
      return (valor: any) => {
        const v = _obterValor(valor)
        setDados((prev) => ({
          ...prev,
          [atributo]: fn?.(v) ?? v,
        }))
      }
    },
    [_obterValor],
  )

  return {
    dados,
    alterarDados,
    alterarAtributo,
  }
}
