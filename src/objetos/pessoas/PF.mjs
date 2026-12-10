import Pessoa from "./Pessoa.mjs";
import Titulo from "./Titulo.mjs";

export default class PF extends Pessoa {
  #cpf;
  #titulo;
  #dataNascimento;

  setCPF(cpf) {
    if (cpf) {
      this.#cpf = cpf;
      return true;
    }
    return false;
  }

  getCPF() {
    return this.#cpf;
  }

  setTitulo(titulo) {
    if (titulo instanceof Titulo) {
      this.#titulo = titulo;
      titulo.setPF(this);
      return true;
    }
    return false;
  }

  getTitulo() {
    return this.#titulo;
  }

  setDataNascimento(dataNascimento) {
    if (
      typeof dataNascimento === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(dataNascimento)
    ) {
      const data = new Date(`${dataNascimento}T00:00:00.000Z`);
      if (
        !Number.isNaN(data.getTime()) &&
        data.toISOString().slice(0, 10) === dataNascimento
      ) {
        this.#dataNascimento = dataNascimento;
        return true;
      }
    }
    return false;
  }

  getDataNascimento() {
    return this.#dataNascimento;
  }
}