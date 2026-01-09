import cadastroPage from '../pages/cadastroPage/index'
import { dadosNovoUsuario } from '../factories/criarNovoUsuario'
import { elements as elMinhaConta } from '../pages/minhaContaPage/elements';
import { elements as elCadastro } from '../pages/cadastroPage/elements';

describe('Cadastro de usuário', () => {

    //Give - pré-consições
    context('Dado que o usuário não possui cadastro', () => {


        beforeEach(() => {
            // Estado inicial: Usuário sem conta
            cadastroPage.acessarPaginaCadastro()
        });
        // When - Ação principal
        context('Quando preencher formulário com dados válidos', () => {
            it('Deve registar com sucesso', () => {
                // Arrange (Preparar dados)
                const dadosUsuario = dadosNovoUsuario()
                // Act (executar)
                cadastroPage.realizarRegistroNovoUsuario({email: dadosUsuario.email, senha: dadosUsuario.senha})
                cadastroPage.clicarRegistro()
                // Asserts
                cy.get(elMinhaConta.mensagemOlaUsuarioLogin)
                    .should('be.visible')
                    .and('contain', 'Olá, ')
            });
        });

        context('Quando  deixar o email em branco e preencher a senha', () => {
            it('Deve exibir de erro de validação', () => {
                // Arrange (Preparar dados)
                const dadosUsuario = dadosNovoUsuario()
                // Act (executar)
                cadastroPage.realizarRegistroNovoUsuario({senha: dadosUsuario.senha})
                cadastroPage.clicarRegistro()
                // Asserts
                cy.get(elMinhaConta.mensagemMinhaConta)
                    .should('be.visible')
                    .and('contain', 'Erro: Informe um endereço de e-mail válido.')
            });
        });
        context('Quando preencher com a senha fraca', () => {
            it('Deve exibir erro de senha fraca', () => {
                // Arrange (Preparar dados)
                const dadosUsuario = dadosNovoUsuario()
                // Act (executar)
                cadastroPage.realizarRegistroNovoUsuario({email: dadosUsuario.email, senha: '123'})
                cadastroPage.clicarRegistro()
                // Asserts
                cy.get(elMinhaConta.mensagemMinhaConta)
                    .should('be.visible')
                    .and('contain', 'Erro: Senha fraca.')
            });
        });
        context('Quando não preencher email e senha', () => {
            it('Deve exibir erro informa e-mail válido', () => {
                // Arrange (Preparar dados)
                const dadosUsuario = dadosNovoUsuario()
                // Act (executar)
                cadastroPage.realizarRegistroNovoUsuario({})
                cy.get(elCadastro.botaoRegistro).click()
                // Asserts
                    cy.get(elMinhaConta.mensagemMinhaConta)
                    .should('be.visible')
                    .and('contain', 'Erro: Informe um endereço de e-mail válido.')
            });
        });
    });
});
