import Area from "../shared/Area";
import Logo from "../shared/Logo";
import Menu from "./Menu";

export default function Cabecalho() {
    return (
        <Area className="bg-zinc-100 fixed dark:bg-black z-50">
            <div className="flex items-center justify-between h-20">
                <Logo />
                <Menu />
            </div>
        </Area>
    );
}
