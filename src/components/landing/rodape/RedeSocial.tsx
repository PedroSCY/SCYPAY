import { Icon } from "@tabler/icons-react"
import Link from "next/link"
import React from "react"

interface RedeSocialProps {
    icone: Icon,
    url: string
}

export default function RedeSocial({icone: Icone, url}: RedeSocialProps) {
    return (
        <Link href={url} target="_blank">
            <div className="bg-emerald-500 dark:bg-zinc-800 rounded-lg p-1 mr-3 cursor-pointer">
                <Icone size={35} stroke={1} className="text-white dark:text-emerald-500"></Icone>
            </div>
        </Link>
    )
}