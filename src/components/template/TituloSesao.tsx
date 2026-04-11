import { Icon } from "@tabler/icons-react"
import React from "react"

export interface TituloSecaoProps {
  icone?: Icon
  principal: string
  sub?: string
  className?: string
}

export default function TituloSecao(props: TituloSecaoProps) {
  const { icone: Icone, principal, sub, className } = props
  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      {Icone && (
        <div
          className={`
                    text-fg-3
                `}
        >
          <Icone stroke={1} size={sub ? 50 : 24} />
        </div>
      )}
      <div className="flex flex-col">
        <h2 className="text-fg-3 text-2xl font-black">{principal}</h2>
        {sub && <h3 className="text-fg-3 text-sm font-thin -mt-1">{sub}</h3>}
      </div>
    </div>
  )
}
