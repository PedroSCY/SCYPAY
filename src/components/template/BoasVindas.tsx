import useAuth from "@/data/hooks/useAuth"

export default function BoasVindas() {
  
  const { usuario } = useAuth()

  return (
    <div className={`text-3xl font-black text-fg-1`}>
      Olá <span className="hidden sm:inline">{usuario?.nome?.split(" ")[0]}</span> 👋
    </div>
  )
}
