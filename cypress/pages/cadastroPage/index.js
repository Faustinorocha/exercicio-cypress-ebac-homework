import { dadosNovoUsuario } from "../../factories/criarNovoUsuario";
import { elements as el } from "../cadastroPage/elements"


class CadastroPage {

    acessarPaginaCadastro() {
        cy.visit('/');
        cy.get(el.iconeAcessarLogin).click()
    }

    realizarRegistroNovoUsuario(dados = {}) {
       if (dados.email) cy.get(el.campoEmailRegistro).type(dados.email)
       if (dados.senha) cy.get(el.campoSenhaRegistro).type(dados.senha)
        
    }
    clicarRegistro() {
        cy.get(el.botaoRegistro).click()
    }
    deixarEmailVazio() {

    }
    deixarSenhaVazio() {

    }

}

export default new CadastroPage();


