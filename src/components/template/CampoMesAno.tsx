import Data from "@/logic/utils/Data"
import { Button, NumberInput, Popover } from "@mantine/core"
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react"
import { useState } from "react"

export interface CampoMesAnoProps {
    data?: Date
    dataMudou?: (data: Date) => void
}

export default function CampoMesAno(props: CampoMesAnoProps) {
    const hoje = new Date()

    const [data, setData] = useState<Date>(new Date(
        props.data?.getFullYear() ?? hoje.getFullYear(),
        props.data?.getMonth() ?? hoje.getMonth(),
        1
    ))

    function alterarAno(ano: number | string) {
        if (!ano) return
        const novaData = new Date(data)
        novaData.setFullYear(+ano)
        setData(novaData)
        props.dataMudou?.(novaData)
    }

    function alterarMes(mes: number | string) {
        const novaData = new Date(data)
        novaData.setMonth(+mes)
        setData(novaData)
        props.dataMudou?.(novaData)
    }

    function incrementar() {
        const novaData = new Date(data)
        novaData.setMonth(novaData.getMonth() + 1)
        setData(novaData)
        props.dataMudou?.(novaData)
    }

    function decrementar() {
        const novaData = new Date(data)
        novaData.setMonth(novaData.getMonth() - 1)
        setData(novaData)
        props.dataMudou?.(novaData)
    }

    return (
        <div className="flex items-center gap-2">
            <Button className={`
                text-fg-1!  p-1! border-bg-3!
            `} color="brand" variant="outline" onClick={decrementar}>
                <IconChevronLeft size={14} />
            </Button>
            <Popover withArrow>
                <Popover.Target>
                    <Button className={`
                        gradient-brand!
                        w-20! md:w-44! text-xs! md:text-base! px-0! md:px-3!
                        border-background!
                    `}>
                        <span className="hidden md:inline">{Data.mesAno.formatar(data)}</span>
                        <span className="inline md:hidden">{Data.mesAno.formatar(data, true)}</span>
                    </Button>
                </Popover.Target>
                <Popover.Dropdown>
                    <div className="flex justify-center mb-5">
                        <NumberInput
                            value={data.getFullYear()}
                            onChange={alterarAno}
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                        {Data.meses().map((mes, i) => {
                            const selecionada = data.getMonth() === i
                            return (
                                <Button
                                    key={i}
                                    className={`${selecionada ? 'bg-primary!' : 'bg-accent-dark!'}`}
                                    onClick={() => alterarMes(i)}
                                >{mes}</Button>
                            )
                        })}
                    </div>
                </Popover.Dropdown>
            </Popover>
            <Button className={`
                text-fg-1!  p-1! border-bg-3!
            `} color="brand" variant="outline" onClick={incrementar}>
                <IconChevronRight size={14} />
            </Button>
        </div>
    )
}