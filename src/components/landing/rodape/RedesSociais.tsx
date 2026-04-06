import { IconBrandGithub, IconBrandInstagram, IconBrandLinkedin, IconBrandYoutube } from "@tabler/icons-react";
import RedeSocial from "./RedeSocial";

export default function RedesSociais() {
    return (
        <div className="flex">
            <RedeSocial icone={IconBrandYoutube} url="https://www.youtube.com" />
            <RedeSocial icone={IconBrandInstagram} url="https://www.instagram.com/p.lucasg" />
            <RedeSocial icone={IconBrandLinkedin} url="https://www.linkedin.com/in/scy-pedrolucas/" />
            <RedeSocial icone={IconBrandGithub} url="https://github.com/PedroSCY" />
        </div>
    )
}