import { useContext } from "react";
import CentralDeAcessoContext from "../contexts/CentralDeAcessoContext";

const useAuth = () => useContext(CentralDeAcessoContext)

export default useAuth;