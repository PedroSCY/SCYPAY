import Image from "next/image"

interface DepoimentoProps {
    avatar: string
    nome: string
    titulo: string
    texto: string
    destaque?: boolean
}

export default function Depoimento(props: DepoimentoProps) {
    return (
        <div className={`
            flex flex-col justify-center items-center gap-3 shadow-2xl
            bg-zinc-50 dark:bg-zinc-800 p-7 rounded-xl w-87.5
            ${props.destaque ? 'h-75 xl:h-87.5' : 'h-75'}
        `}>
            <Image
                src={props.avatar}
                alt="Avatar"
                width={80}
                height={80}
                className={`
                    max-w-20 max-h-20 object-cover
                    rounded-tl-xl rounded-b-xl
                `}
            />
            <div className="flex flex-col items-center">
                <span className={`
                    text-xl text-foreground font-black
                `}>{props.nome}</span>
                <span className={`
                    text-sm text-foreground/80 font-thin
                `}>{props.titulo}</span>
            </div>
            <p className="text-center text-foreground/60">
                {props.texto}
            </p>
        </div>
    )
}