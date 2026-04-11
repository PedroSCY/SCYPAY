import Id from "@/logic/core/shared/Id";
import Usuario from "@/logic/core/usuario/Usuario";

export const usuarioMock: Usuario = {
    id: Id.novo(),
    nome: "Pedro Lucas",
    email: "usuario@user.com",
    provedor: "Google",
    imagemUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
}