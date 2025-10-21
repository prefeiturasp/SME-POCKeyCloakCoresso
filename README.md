POC Keycloak com Next.js
========================

Este é um projeto de Prova de Conceito (POC) que integra autenticação com Keycloak a uma aplicação Next.js. A solução demonstra um fluxo seguro de login e logout com controle de acesso baseado em roles, estilizado com um design limpo inspirado na paleta de cores azul e laranja do Microsoft Teams. Foi projetado para fins de desenvolvimento e apresentação, com um layout responsivo adequado para dispositivos desktop e móveis.

Funcionalidades
---------------

*   Autenticação usando Keycloak (realm: DEV, client: AUTOSSERVICO).
*   Controle de acesso baseado em roles (ex.: roles COPED e COGED).
*   Design responsivo com layout centralizado em uma caixa (card).
*   Funcionalidade de copiar para a área de transferência tokens de acesso e roles.
*   Constantes configuráveis para personalização fácil (ex.: cores, tamanhos, URLs).

Pré-requisitos
--------------

*   Node.js (versão 18.x ou superior recomendada).
*   npm (incluído com o Node.js).
*   Servidor Keycloak em execução (configurado com o realm DEV e client AUTOSSERVICO).

Instalação
----------

1.  **Clone o Repositório**
    
    bash
    
        git clone https://github.com/seu-usuario/keycloak-nextjs-poc.git
        cd keycloak-nextjs-poc
    
2.  **Instale as Dependências** Certifique-se de ter o Node.js e o npm instalados, então execute:
    
    bash
    
        npm install
    
3.  **Configure as Variáveis de Ambiente**
    *   Crie um arquivo .env.local na raiz do diretório.
    *   Adicione o seguinte, substituindo os placeholders pela sua configuração do Keycloak:
        
        text
        
            NEXTAUTH_URL=http://localhost:3000
            NEXTAUTH_SECRET=sua-chave-secreta
            KEYCLOAK_CLIENT_ID=AUTOSSERVICO
            KEYCLOAK_CLIENT_SECRET=sua-chave-secreta-do-cliente
            KEYCLOAK_ISSUER=http://seu-servidor-keycloak:8080/realms/DEV
        
    *   Nota: A NEXTAUTH_SECRET pode ser gerada usando openssl rand -hex 32.
4.  **Execute o Servidor de Desenvolvimento** Inicie a aplicação com:
    
    bash
    
        npm run dev
    
    Abra [http://localhost:3000](http://localhost:3000) no seu navegador para visualizar o resultado.
5.  **Configure o Keycloak**
    *   Certifique-se de que seu servidor Keycloak está rodando em http://seu-servidor-keycloak:8080.
    *   No realm DEV, configure o client AUTOSSERVICO com a URI de redirecionamento http://localhost:3000/api/auth/callback/keycloak.
    *   Crie usuários com roles (ex.: COPED, COGED) para testar as rotas protegidas.

Uso
---

*   Faça login usando o botão Keycloak na página inicial.
*   Após o login, visualize seus dados de usuário, token de acesso e roles.
*   Use os botões "Copiar Token" e "Copiar Roles" para copiar os valores para a área de transferência.
*   Acesse as páginas protegidas (/protected-coped e /protected-coged) com as roles correspondentes.
*   Faça logout para retornar à página inicial.

Estrutura do Projeto
--------------------

*   src/config/constants.ts: Contém as constantes configuráveis (cores, tamanhos, URLs).
*   src/pages/: Páginas da aplicação (index, protected-coped, protected-coged, etc.).
*   src/lib/: Componentes e lógica de autenticação.
*   src/styles/global.css: Estilos globais em CSS puro.
*   .env.local: Variáveis de ambiente para configuração.

Licença
-------

Este projeto está licenciado sob a MIT License. Veja o arquivo LICENSE para mais detalhes.

Contribuição
------------

Sinta-se à vontade para abrir issues ou pull requests no repositório GitHub. Sugestões e melhorias são bem-vindas!
