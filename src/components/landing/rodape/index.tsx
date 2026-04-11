import Area from "../shared/Area";
import Logo from "../shared/Logo";
import LinkExterno from "./LinkExterno";
import Links from "./Links";
import RedesSociais from "./RedesSociais";

export default function Rodape() {
    return (
        <Area className="bg-background text-foreground py-10 sm:pt-15">
            <div className="flex flex-col items-center md:items-stretch">
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-7 sm:gap-0 text-center sm:text-left">
                    <div className="flex flex-col items-center sm:items-start mb-7 sm:mb-0">
                        <Logo />
                        <div className="mt-3 text-zinc-400">
                            <div>Plataforma financeira</div>
                            <div className="flex gap-1.5">
                                que{" "}
                                <span className="font-black text-transparent bg-clip-text bg-linear-to-r from-emerald-500 to-cyan-600">
                                    simplifica
                                </span>{" "}
                                sua vida
                            </div>
                        </div>
                    </div>
                    <Links titulo="Produtos">
                        <LinkExterno texto="Saas Barbearias" url="" />
                        <LinkExterno texto="Portal Kino" url="" />
                        <LinkExterno texto="Eventos" url="" />
                    </Links>
                    <Links titulo="SCY">
                        <LinkExterno texto="Sobre" url="" />
                        <LinkExterno texto="Curriculo" url="" />
                        <LinkExterno texto="Portfólio" url="" />
                    </Links>
                    <Links titulo="Contato">
                        <LinkExterno
                            texto="pedrolucasgprata@gmail.com"
                            url="mailto:suporte@cod3r.com.br"
                        />
                        <LinkExterno texto="Dúvidas" url="" />
                        <LinkExterno texto="WhatsApp" url="" />
                    </Links>
                </div>

                <div className="flex flex-col md:flex-row md:justify-between items-center mt-14">
                    <RedesSociais />
                    <p className="text-foreground/80 mt-7 md:mt-0 text-center">
                        <span className="font-bold text-emerald-500">SCY</span>{" "}
                        ® {new Date().getFullYear()} - Todos os direitos
                        reservados
                    </p>
                </div>
            </div>
        </Area>
    );
}
