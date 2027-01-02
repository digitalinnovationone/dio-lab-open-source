# Guia de Boas Práticas de Segurança da Informação no GitHub

A segurança da informação deve ser uma preocupação em qualquer projeto, inclusive nos projetos Open Source. Embora o GitHub seja uma plataforma voltada ao compartilhamento e à colaboração, é necessário ter cuidado com os dados e arquivos publicados nos repositórios.

Pequenos descuidos podem resultar na exposição de informações pessoais, credenciais de acesso e até comprometer a segurança de sistemas e serviços.

Este guia reúne algumas práticas importantes para quem está começando a utilizar Git e GitHub e deseja contribuir com projetos de maneira mais segura.

## 1. A importância da Confidencialidade, Integridade e Disponibilidade (CID)

A segurança da informação é baseada em três princípios fundamentais: confidencialidade, integridade e disponibilidade. Esses princípios também são importantes no desenvolvimento e na colaboração em projetos hospedados no GitHub.

### 🔒 Confidencialidade

A confidencialidade garante que as informações sejam acessadas apenas por pessoas autorizadas.

Em um projeto, isso significa proteger senhas, tokens, chaves de API e outros dados que não devem ser compartilhados publicamente.

**Como aplicar:**
- Evite publicar informações de acesso nos repositórios.
- Utilize variáveis de ambiente para armazenar credenciais.
- Restrinja o acesso a arquivos e informações que sejam confidenciais.

### 🛡️ Integridade

A integridade garante que os dados permaneçam corretos e não sejam modificados indevidamente.

Em projetos colaborativos, é importante que as alterações realizadas no código sejam identificáveis e possam ser verificadas. Isso ajuda a evitar modificações não autorizadas e problemas causados por alterações incorretas.

**Como aplicar:**
- Utilize commits para registrar as alterações realizadas.
- Revise as modificações antes de aceitar um Pull Request.
- Trabalhe com branches para organizar o desenvolvimento.
- Utilize revisões de código para identificar possíveis problemas.

### 🌐 Disponibilidade

A disponibilidade garante que informações, sistemas e recursos estejam acessíveis quando necessário.

Em projetos Open Source, manter a disponibilidade significa permitir que os colaboradores consigam acessar o repositório e utilizar seus arquivos e recursos sem interrupções indevidas.

**Como aplicar:**
- Mantenha cópias de segurança de arquivos importantes.
- Evite alterações que possam comprometer o funcionamento do projeto.
- Utilize permissões de acesso adequadas.
- Documente procedimentos importantes para facilitar a manutenção.

Os três princípios trabalham juntos. Não adianta proteger uma informação contra acessos indevidos se ela pode ser alterada sem autorização ou ficar indisponível quando alguém precisar utilizá-la.

## 2. Nunca compartilhe senhas

Evite armazenar ou publicar senhas em arquivos, códigos, comentários, documentação ou repositórios públicos.

**Boas práticas:**

- Não utilize senhas reais em exemplos de código.
- Não compartilhe credenciais de acesso.
- Utilize gerenciadores de senhas para armazenar suas credenciais.
- Não reutilize a mesma senha em diferentes serviços.

## 3. Proteja seus tokens de acesso e chaves de API

Tokens de acesso e chaves de API podem permitir que outras pessoas acessem serviços e recursos em seu nome. Caso sejam expostos, podem ser utilizados indevidamente.

**Boas práticas:**

- Nunca publique tokens ou chaves de API.
- Utilize variáveis de ambiente para armazenar informações sensíveis.
- Adicione arquivos como `.env` ao `.gitignore`.
- Utilize arquivos de exemplo, como `.env.example`, sem credenciais reais.
- Conceda apenas as permissões necessárias aos tokens utilizados.

## 4. Entenda a diferença entre chave pública e chave privada

As chaves públicas e privadas fazem parte de mecanismos de criptografia assimétrica e também são utilizadas na autenticação de usuários em serviços como o GitHub.

Elas funcionam em conjunto, mas possuem finalidades diferentes.

**Chave pública:**
- Pode ser compartilhada.
- É cadastrada no GitHub para autenticação SSH.
- Permite que o serviço verifique se você possui a chave privada correspondente.

**Chave privada:**
- Deve permanecer protegida e sob controle do proprietário.
- Não deve ser compartilhada ou publicada em repositórios.
- É utilizada para comprovar sua identidade durante a autenticação.

Por exemplo, ao configurar o acesso SSH ao GitHub, você gera um par de chaves. A chave pública é adicionada à sua conta, enquanto a chave privada permanece armazenada no seu computador.

**Atenção:** Nunca envie sua chave privada para outras pessoas ou adicione arquivos de chave privada ao repositório.

## 5. Cuidado com informações pessoais

Antes de publicar arquivos ou realizar contribuições, verifique se eles contêm informações pessoais que não deveriam ser compartilhadas.

**Evite expor:**

- CPF e RG.
- Endereços residenciais.
- Telefones pessoais.
- E-mails particulares.
- Dados de terceiros sem autorização.

Lembre-se de que um repositório público pode ser acessado por qualquer pessoa. Por isso, é importante revisar os arquivos antes de disponibilizá-los.

## 6. Utilize o arquivo .gitignore

O `.gitignore` permite indicar arquivos e pastas que não devem ser adicionados ao controle de versão do Git.

Exemplo:

```gitignore
# Arquivos de configuração
.env
.env.local

# Credenciais e certificados
*.pem
*.key

# Arquivos temporários
*.log
```

**Atenção:** O `.gitignore` não remove arquivos que já foram adicionados ou enviados ao repositório. Por isso, confira os arquivos antes de realizar um commit.

## 7. Revise seus arquivos antes de publicar

Antes de realizar um commit ou abrir um Pull Request:

- Verifique os arquivos que serão enviados.
- Confira se não existem senhas ou credenciais.
- Analise imagens e capturas de tela.
- Verifique se os arquivos não contêm informações pessoais.
- Utilize ferramentas de detecção de segredos quando possível.

Essa revisão ajuda a evitar que informações importantes sejam expostas acidentalmente.

## 8. O que fazer se publicar uma informação sensível por engano?

Se uma senha, token, chave de API ou chave privada for exposta:

1. Revogue ou invalide imediatamente a credencial.
2. Gere uma nova credencial, se necessário.
3. Verifique possíveis acessos não autorizados.
4. Remova a informação exposta do repositório e do histórico, quando necessário.
5. Verifique se existem cópias ou registros em outros locais.

**Importante:** Apagar o arquivo ou o commit não torna uma credencial exposta segura novamente. A primeira medida deve ser revogar ou substituir a credencial.

## 9. Referências e materiais de apoio

- [GitHub Docs – Sobre arquivos .gitignore](https://docs.github.com/pt/get-started/git-basics/ignoring-files)
- [GitHub Docs – Remover dados confidenciais de um repositório](https://docs.github.com/pt/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
- [GitHub Docs – Secret Scanning](https://docs.github.com/pt/code-security/secret-scanning/introduction/about-secret-scanning)
- [GitHub Docs – Conectar-se ao GitHub com SSH](https://docs.github.com/pt/authentication/connecting-to-github-with-ssh)

---

**Contribuir com a segurança também é contribuir com a comunidade!** 🔒

O objetivo deste guia é incentivar boas práticas de segurança da informação entre pessoas que estão começando a utilizar Git e GitHub, ajudando a construir um ambiente de colaboração mais seguro e responsável.
