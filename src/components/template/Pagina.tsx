import React, { ReactNode } from "react";

interface PaginaProps {
    externa?: boolean;
    children: ReactNode;
    className?: string;
}

export default function Pagina(props: PaginaProps) {
    return (
      <div className={`flex flex-col min-h-screen gradient-base ${props.className ?? ''}`}>
        {props.children}
      </div>
    );
}
