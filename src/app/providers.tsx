"use client"
import Carregando from "@/components/template/Carregando"
import { CentralDeAcessoProvider } from "@/data/contexts/CentralDeAcessoContext"
import { theme } from "@/theme/theme"
import { MantineProvider } from "@mantine/core"
import { ReactNode, Suspense } from "react"

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <MantineProvider theme={theme} defaultColorScheme="auto">
        <CentralDeAcessoProvider>
          <div id="recaptcha"></div>
          {children}
        </CentralDeAcessoProvider>
      </MantineProvider>
    </Suspense>
  )
}
