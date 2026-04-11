import Dinheiro from "@/logic/utils/Dinheiro"
import { Icon } from "@tabler/icons-react"

export interface ResumoItemProps {
    titulo: string
    valor: number
    icone: Icon
    valorClassName?: string
    iconeClassName?: string
}

export default function ResumoItem({ icone: Icone, ...props}: ResumoItemProps) {
    return (
        <div className={`
            relative flex flex-col bg-black pt-4 pb-3 px-5 rounded-lg
            border border-zinc-800 text-white
        `}>
            <div className="text-sm text-zinc-500">{props.titulo}</div>
            <div className="flex justify-between items-center">
                <span className={`text-3xl font-black ${props.valorClassName ?? ''}`}>
                    {Dinheiro.formatar(props.valor)}
                </span>
                <span>
                  <Icone size={60} stroke={1} className={`${props.iconeClassName ?? ''}`} />
                </span>
            </div>
        </div>
    )
}