import {
  collection,
  deleteDoc,
  doc,
  DocumentData,
  DocumentSnapshot,
  getDoc,
  getDocs,
  getFirestore,
  orderBy,
  OrderByDirection,
  query,
  QueryConstraint,
  setDoc,
  where,
  WhereFilterOp,
} from "firebase/firestore"
import app from "../config/app"
import Id from "@/logic/core/shared/Id"

export interface Filtro {
  atributo: string
  op: WhereFilterOp
  valor: any
}

export default class Colecao {
  constructor(private db = getFirestore(app)) {}

  async salvar(entidade: any, caminho: string, id?: string): Promise<any> {
    const idFinal = id ?? entidade.id ?? Id.novo()
    const docRef = doc(this.db, caminho, idFinal)
    await setDoc(docRef, entidade)

    return {
      ...entidade,
      id: entidade.id ?? idFinal,
    }
  }

  async excluir(caminho: string, id?: string): Promise<boolean> {
    if (!id) return false
    const docRef = doc(this.db, caminho, id)
    const itemDoBanco = await getDoc(docRef)
    if (!itemDoBanco.exists()) return false
    await deleteDoc(docRef)
    return true
  }

  async consultarPorId(caminho: string, id: string): Promise<any> {
    if (!id) return null
    const docRef = doc(this.db, caminho, id)
    const resultado = await getDoc(docRef)
    return this._converterDoFirebase(resultado)
  }

  async consultar(caminho: string, ordenarPor?: string, direcao?: OrderByDirection): Promise<any> {
    const colecaoRef = collection(this.db, caminho)
    const filtro: QueryConstraint[] = []
    const ordenacao = ordenarPor ? [orderBy(ordenarPor, direcao)] : []
    const consulta = query(colecaoRef, ...filtro, ...ordenacao)
    const resutlado = await getDocs(consulta)
    return resutlado.docs.map(this._converterDoFirebase) ?? []
  }

  async consultarComFiltros(
    caminho: string,
    filtros: Filtro[],
    ordenarPor?: string,
    direcao?: OrderByDirection,
  ): Promise<any[]> {
    const colecaoRef = collection(this.db, caminho)

    const filtrosWhere = filtros?.map((f) => where(f.atributo, f.op, f.valor)) ?? []
    const ordenacao = ordenarPor ? [orderBy(ordenarPor, direcao)] : []

    const consulta = query(colecaoRef, ...filtrosWhere, ...ordenacao)
    const resultado = await getDocs(consulta)
    return resultado.docs.map(this._converterDoFirebase) ?? []
  }

  private _converterDoFirebase(snapshot: DocumentSnapshot<DocumentData>) {
    if(!snapshot.exists()) return null
    const entidade: any = { ...snapshot.data(), id: snapshot.id }
    if (!entidade) return entidade
    return Object.keys(entidade).reduce((obj: any, atributo: string) => {
      const valor: any = entidade[atributo]
      return { ...obj, [atributo]: valor.toDate?.() ?? valor }
    }, {})
  }
}
