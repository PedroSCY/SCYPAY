import ForcarAutenticacao from "@/components/auth/ForcarAutenticacao";
import { ReactNode } from "react";

export default function layout(props: { children: ReactNode }) {
  return (
    <ForcarAutenticacao>
      {props.children}
    </ForcarAutenticacao>
  )
}
