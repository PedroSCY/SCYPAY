import Area from "../shared/Area";
import Depoimento from "./Depoimento";

export default function Depoimentos() {
    return (
        <Area
            id="depoimentos"
            className={`
            bg-linear-160 from-emerald-100 to-zinc-100 dark:bg-linear-to-b dark:from-zinc-950 dark:to-zinc-900
            py-10 sm:py-20 scroll-smooth
        `}
        >
            <div className={`flex flex-col justify-center items-center`}>
                <h2 className="font-thin text-foreground/60 text-2xl sm:text-4xl mb-11 text-center">
                    As pessoas estão dizendo...
                </h2>
                <div className="flex justify-center xl:justify-between items-center justify-items-center gap-7 w-full flex-wrap">
                    <Depoimento
                        avatar="https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2376&q=80"
                        nome="Gabriel Junior"
                        titulo="Desenvolvedor de Software"
                        texto="Estava sempre devendo dinheiro na bodega da esquina. Hoje estou conseguindo pagar tudo em dia e até juntar um pouco de dinheiro."
                    />
                    <Depoimento
                        avatar="https://images.unsplash.com/photo-1628890923662-2cb23c2e0cfe?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80"
                        nome="Juliana Moraes"
                        titulo="Empreendedora"
                        texto="Quem tem algum tipo de negocio sabe como é dificil adminstrar o pessoal e juridico. Ter uma ferramenta que me auxilia tão bem foi uma mão na roda."
                        destaque
                    />
                    <Depoimento
                        avatar="https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2334&q=80"
                        nome="Rafaela Vieira"
                        titulo="Estudante"
                        texto="Vez ou outra me perguntava onde foi parar o meu dinheiro, agora consigo controlar todos os meus gastos. A plataforma é super simples e intuitiva."
                    />
                </div>
            </div>
        </Area>
    );
}
