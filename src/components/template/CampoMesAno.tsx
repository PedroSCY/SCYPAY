import { ActionIcon, Group } from "@mantine/core"
import { MonthPickerInput } from "@mantine/dates"
import { useMediaQuery } from "@mantine/hooks" // Importe esse hook
import { IconChevronLeft, IconChevronRight, IconCalendar } from "@tabler/icons-react"

export interface CampoMesAnoProps {
    data?: Date
    dataMudou?: (data: Date) => void
}

export default function CampoMesAno(props: CampoMesAnoProps) {

    const matchesMobile = useMediaQuery('(max-width: 768px)')
    
    const dataExibida = props.data ?? new Date()

    function atualizar(novaData: Date | null) {
        if (novaData) {
            const dataNormalizada = new Date(novaData.getFullYear(), novaData.getMonth(), 1)
            props.dataMudou?.(dataNormalizada)
        }
    }

    function navegar(delta: number) {
        const novaData = new Date(dataExibida)
        novaData.setMonth(dataExibida.getMonth() + delta)
        atualizar(novaData)
    }

    return (
        <Group gap="xs" wrap="nowrap">
            <ActionIcon 
                variant="outline" 
                size="lg" 
                onClick={() => navegar(-1)}
                className="border-bg-3! text-fg-1!"
            >
                <IconChevronLeft size={18} />
            </ActionIcon>

            <MonthPickerInput
                leftSection={!matchesMobile && <IconCalendar size={16} stroke={1.5} />}
                value={dataExibida}
                onChange={(val) => atualizar(val as Date | null)}
                locale="pt-br"
                valueFormat={matchesMobile ? "MMM/YYYY" : "MMMM [de] YYYY"}
                className="w-26 md:w-40" 
                styles={{
                    input: {
                        textAlign: 'center',
                        textTransform: 'capitalize',
                        fontWeight: 500,
                        paddingLeft: matchesMobile ? '10px' : undefined
                    }
                }}
            />

            <ActionIcon 
                variant="outline" 
                size="lg" 
                onClick={() => navegar(1)}
                className="border-bg-3! text-fg-1!"
            >
                <IconChevronRight size={18} />
            </ActionIcon>
        </Group>
    )
}