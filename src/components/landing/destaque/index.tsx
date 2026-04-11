import Area from "../shared/Area";
import ImagemResponsiva from "../shared/ImagemResponsiva";
import Slogan from "./Slogan";
import principal from "../../../../public/principal-3.jpg";

export default function Destaque() {
    return (
        <Area id="inicio" className="pt-20">
            <div className={`flex items-center h-125 justify-around`}>
                <Slogan />
                <ImagemResponsiva
                    imagem={principal}
                    className={`
                        dark:mix-blend-plus-lighter
                        hidden md:inline rotate-3
                    `}
                />
            </div>
        </Area>
    );
}
