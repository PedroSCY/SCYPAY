import React, { ReactNode } from "react";

interface AreaProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

export default function Area(props: AreaProps) {
    return (
        <div
            id={props.id ?? ""}
            className={`flex w-full justify-center ${props.className ?? ""}`}
        >
            <div className={`px-7 xl:px-0 w-full container`}>
              {props.children}
            </div>
        </div>
    );
}
