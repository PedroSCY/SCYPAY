import useAuth from "@/data/hooks/useAuth"
import Logo from "../shared/Logo"

export default function BoasVindas() {
  const { usuario } = useAuth()

  return (
    <div className="flex items-center px-2">
      <Logo />
      <div className="flex items-center mx-3 ">
        <div className="border-r-0 border-l h-6 border-border-lv2"/>
      </div>
      <div className={`text-xs font-light text-fg-3 items-center`}>Olá {usuario?.nome?.split(" ")[0]}</div>
    </div>
  )
}
