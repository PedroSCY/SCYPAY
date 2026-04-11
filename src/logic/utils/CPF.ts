export default class CPF {
  
  private static _padrao = "###.###.###-##"

  private static validarDigito(digitos: number[]): number {
    const peso = digitos.length + 1
    const soma = digitos.reduce((acumulador, numero, index) => acumulador + numero * (peso - index), 0)
    const resto = soma % 11
    return resto < 2 ? 0 : 11 - resto
  }

  static formatar(valor: string): string {
    const nums = CPF.desformatar(valor).split("")
    return nums
      .reduce((formatado: string, num: string) => {
        return formatado.replace("#", num)
      }, CPF._padrao)
      .split("#")[0]
      .replace(/[-.]$/, "")
  }

  static desformatar(valor: string): string {
    return valor.replace(/[^0-9]+/g, "")
  }

  static validar(valor: string): boolean {
    const cpf = CPF.desformatar(valor)

    if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) return false

    const digitos = cpf.split("").map(Number)
    const d1 = CPF.validarDigito(digitos.slice(0, 9))
    const d2 = CPF.validarDigito(digitos.slice(0, 10))

    return d1 === digitos[9] && d2 === digitos[10]
  }
}
