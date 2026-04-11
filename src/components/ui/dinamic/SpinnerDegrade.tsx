interface SpinnerRastroProps {
  tamanho?: 6 | 8 | 10 | 12 | 16 | 20
  style?: "primary" | "secondary" | "accent" | "gray"
}

export default function SpinnerRastro({ tamanho = 16, style = "primary" }: SpinnerRastroProps) {
  const corVar = `var(--color-${style})`

  const estiloDegrade = {
    backgroundImage: `conic-gradient(from 0deg, transparent 40%, ${corVar})`,
    WebkitMaskImage: "radial-gradient(transparent 62%, black 70%)",
    maskImage: "radial-gradient(transparent 62%, black 70%)",
  }

  const tamanhos: Record<number, string> = {
    10: "h-10 w-10",
    12: "h-12 w-12",
    16: "h-16 w-16",
    20: "h-20 w-20",
  }

  const tamanhoClass = tamanhos[tamanho] || "h-16 w-16"

  return (
    <div className={`flex items-center justify-center ${tamanhoClass}`}>
      <div
        className={`${tamanhoClass} animate-spin rounded-full relative shadow-md`}
        style={estiloDegrade}
        role="status"
      >
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-sm"
          style={{
            backgroundColor: corVar,
            width: "12%",
            height: "12%",
            border: `1px solid rgba(0,0,0,0.05)`,
          }}
        />
        <span className="sr-only">Carregando...</span>
      </div>
    </div>
  )
}
