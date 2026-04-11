import FinancasService from "./financas/FinancasService"
import UsuarioService from "./usuario/UsuarioService"

class Servicos {
    get financas() { return new FinancasService() }
    get usuario() { return new UsuarioService() }
}

const servicos = new Servicos()
export default servicos