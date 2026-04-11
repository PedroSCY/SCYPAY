import BoasVindas from "./BoasVindas";
import MenuUsuario from "./MenuUsuario";

export default function Cabecalho() {
    return (
        <div className={`
            flex justify-between items-center
            p-7 py-4
        `}>
            <BoasVindas />
            <MenuUsuario/>
        </div>
    )
}