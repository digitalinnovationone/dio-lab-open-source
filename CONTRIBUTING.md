<h1>
  <a href="https://www.dio.me/">
    <img align="center" width="40px" alt="Logo da DIO" src="https://hermes.digitalinnovation.one/assets/diome/logo-minimized.png"></a>
  <span>Guia de Contribuição</span>
</h1>
 
[![Star](https://img.shields.io/github/stars/digitalinnovationone/dio-lab-open-source?style=social)](https://github.com/digitalinnovationone/dio-lab-open-source/stargazers)
[![Forks](https://img.shields.io/github/forks/digitalinnovationone/dio-lab-open-source?style=social)](https://github.com/digitalinnovationone/dio-lab-open-source/forks)
[![GitHub Issues](https://img.shields.io/github/issues/digitalinnovationone/dio-lab-open-source?style=social)](https://github.com/digitalinnovationone/dio-lab-open-source/issues/)
 
Este projeto é feito para a comunidade, então sinta-se livre para contribuir! A principal contribuição é criar o seu **Profile README** na pasta [`community`](https://github.com/digitalinnovationone/dio-lab-open-source/tree/main/community). Ela também é uma das formas de completar o desafio do lab **"Contribuindo em um Projeto Open Source no GitHub"**, da [DIO](https://www.dio.me/).
 
**Resumo do fluxo:** Fork → Clone → Branch → Arquivo → Commit → Push → Pull Request
 
## Sumário
 
- [Antes de começar](#antes-de-começar)
- [Caminho 1: pelo navegador](#caminho-1-pelo-navegador)
- [Caminho 2: pelo terminal](#caminho-2-pelo-terminal)
- [Seu Profile README](#seu-profile-readme)
- [Pull Request](#pull-request)
- [Convenção de Commits](#convenção-de-commits)
- [Outras formas de contribuir](#outras-formas-de-contribuir)
- [Dúvidas e convivência](#dúvidas-e-convivência)
 
## Antes de começar
 
Você vai precisar de uma conta no [GitHub](https://github.com/). Para o caminho pelo terminal, também precisa do [Git](https://git-scm.com/downloads) instalado e configurado:
 
```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```
 
> [!TIP]
> O e-mail aparece no histórico público de commits. Para não expor o seu, use o e-mail `noreply` disponível nas configurações de e-mail do GitHub.
 
Nos exemplos abaixo, substitua `SEU_USERNAME` pelo seu nome de usuário no GitHub.
 
## Caminho 1: pelo navegador
 
Ideal para quem está começando. Não exige instalar nada.
 
1. Na [página do repositório](https://github.com/digitalinnovationone/dio-lab-open-source), clique em **Fork**.
2. No seu fork, abra a pasta `community`.
3. Clique em **Add file** → **Create new file**.
4. Nomeie o arquivo como `SEU_USERNAME.md` e escreva o seu [Profile README](#seu-profile-readme).
5. Clique em **Commit changes**, use a mensagem `feat: add SEU_USERNAME profile` e escolha criar uma nova branch chamada `feat/community/SEU_USERNAME`.
6. Abra o seu [Pull Request](#pull-request).
 
## Caminho 2: pelo terminal
 
Use o terminal (ou o Git Bash, no Windows).
 
### 1) Faça um fork
 
Na [página do repositório](https://github.com/digitalinnovationone/dio-lab-open-source), clique em **Fork**, no canto superior direito.
 
> [!NOTE]
> Um fork é uma cópia do repositório na sua conta. Saiba mais em [Criar fork de um repositório](https://docs.github.com/pt/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo).
 
### 2) Clone o seu fork e entre na pasta
 
```bash
git clone https://github.com/SEU_USERNAME/dio-lab-open-source.git
cd dio-lab-open-source
```
 
### 3) Crie uma branch
 
```bash
git checkout -b feat/community/SEU_USERNAME
```
 
### 4) Crie o seu arquivo
 
Dentro da pasta `community`, crie o arquivo `SEU_USERNAME.md` e escreva o seu [Profile README](#seu-profile-readme).
 
### 5) Confira e adicione as alterações
 
```bash
git status
git add community/SEU_USERNAME.md
```
 
O `git status` deve mostrar apenas o seu arquivo como alteração.
 
### 6) Crie um commit
 
```bash
git commit -m "feat: add SEU_USERNAME profile"
```
 
### 7) Envie para o GitHub
 
```bash
git push origin feat/community/SEU_USERNAME
```
 
## Seu Profile README
 
Compartilhe o que quiser que a comunidade conheça sobre você, por exemplo:
 
- uma breve apresentação;
- badges com suas habilidades;
- cards com suas estatísticas no GitHub;
- projetos que você criou, colaborou ou quer que outras pessoas colaborem;
- links para seus desafios de projeto e artigos na DIO.
 
Inspire-se nos exemplos da pasta [`community`](https://github.com/digitalinnovationone/dio-lab-open-source/tree/main/community) e nos utilitários da pasta [`utils`](https://github.com/digitalinnovationone/dio-lab-open-source/tree/main/utils).
 
> [!CAUTION]
> O seu perfil será público. Não inclua telefone, endereço, documentos, senhas ou outros dados sensíveis.
 
## Pull Request
 
No seu fork, clique em **Compare & pull request** (ou abra a aba **Pull requests** e clique em **New pull request**). Veja [como criar uma solicitação de pull](https://docs.github.com/pt/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request).
 
Antes de enviar, confira:
 
- [ ] O PR modifica **apenas** o arquivo `community/SEU_USERNAME.md` (veja a aba **Files changed**).
- [ ] O nome do arquivo é **exatamente** igual ao seu usuário no GitHub, respeitando maiúsculas e minúsculas.
- [ ] O arquivo não contém dados sensíveis.
 
Depois de criado o PR, nossa automação valida a submissão. Se estiver tudo certo, você receberá uma mensagem indicando a aprovação.
 
### Meu PR foi reprovado. E agora?
 
Leia a mensagem da automação e corrija o arquivo **na mesma branch**. Não é preciso abrir outro PR, pois ele é atualizado automaticamente.
 
Pelo terminal:
 
```bash
git add community/SEU_USERNAME.md
git commit -m "fix: correct SEU_USERNAME profile"
git push origin feat/community/SEU_USERNAME
```
 
Pelo navegador, edite o arquivo na branch `feat/community/SEU_USERNAME` e faça um novo commit.
 
Se o problema for o nome do arquivo, renomeie-o (pelo terminal, o `git mv` já registra a mudança):
 
```bash
git mv community/NOME_ERRADO.md community/SEU_USERNAME.md
git commit -m "fix: rename SEU_USERNAME profile"
git push origin feat/community/SEU_USERNAME
```
 
## Convenção de Commits
 
| Tipo       | Descrição                                        | Exemplo                               |
|------------|--------------------------------------------------|---------------------------------------|
| `feat`     | Adiciona uma nova funcionalidade ou conteúdo.    | `feat: add SEU_USERNAME profile`      |
| `fix`      | Corrige um bug ou problema.                      | `fix: resolve issue #123`             |
| `docs`     | Altera a documentação.                           | `docs: update README.md`              |
| `style`    | Muda a aparência, sem alterar a funcionalidade.  | `style: adjust search page layout`    |
| `refactor` | Muda o código sem alterar a funcionalidade.      | `refactor: simplify search function`  |
| `test`     | Adiciona ou modifica testes.                     | `test: add tests for search function` |
 
## Outras formas de contribuir
 
- ⚠️ Resolver, responder ou indicar [issues](https://github.com/digitalinnovationone/dio-lab-open-source/issues).
- 🛠️ Adicionar utilitários à pasta [`utils`](https://github.com/digitalinnovationone/dio-lab-open-source/tree/main/utils).
- 🔎 Melhorar a página de pesquisa dos READMEs, na pasta [`docs`](https://github.com/digitalinnovationone/dio-lab-open-source/tree/main/docs).
- ⭐ Favoritar o repositório (**star**).
 
Essas contribuições devem ir em um PR separado do seu perfil.
 
## Dúvidas e convivência
 
Ficou com alguma dúvida? Procure nas [issues](https://github.com/digitalinnovationone/dio-lab-open-source/issues) ou abra uma nova. Trate todas as pessoas com respeito e gentileza, seguindo como referência o [Contributor Covenant](https://www.contributor-covenant.org/pt-br/version/2/1/code_of_conduct/).
 
## Referências
 
- [Contributing to Angular](https://github.com/angular/angular/blob/22b96b9/CONTRIBUTING.md)
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
- [GitHub: diretrizes para contribuidores](https://docs.github.com/pt/communities/setting-up-your-project-for-healthy-contributions/setting-guidelines-for-repository-contributors)
  
 
