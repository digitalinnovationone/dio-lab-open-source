# Caio Câmara Moreira

Sou psicólogo e editor do [Studio Lobo Branco](https://studiolobobranco.com.br/), um portal sobre jogos. Desenvolvo projetos de front-end e UX/UI. Uma das perguntas que orientam meu trabalho é simples. O que acontece quando alguém precisa interromper a leitura?

## Ler depois, sem perder a notícia

Um jogador encontra uma matéria sobre *Starfield* no caminho para o trabalho. Quer ler com calma à noite. Quando volta ao portal, a manchete já é outra. **Como reencontrar a notícia sem precisar lembrar o título?**

No Studio, defino pautas, escolho a direção visual e avalio cada versão do portal. Para este estudo, escolhi o recurso **Salvos**. Com apoio da Athena, no Codex, documentei as decisões de interface e os testes automatizados desse percurso.

[Ler o estudo em PDF](https://github.com/caiomoreirapsicanalista-debug/dio-lab-open-source/blob/08787b6b1adb8240bffae28d2adb54d9f17d3602/Studio-Lobo-Branco-Salvos.pdf) · [Ver a matéria sobre Starfield](https://studiolobobranco.com.br/starfield-shattered-space-game-pass-como-comecar.html) · [Conhecer o portal](https://studiolobobranco.com.br/) · [Consultar o código da versão testada](https://github.com/caiomoreirapsicanalista-debug/studio-lobo-branco/blob/61c5172aab87dbc758ee283a70f735b5dad17f1e/app.js#L415-L427)

![Matéria de Starfield no computador. O marcador está à direita da assinatura de Caio, acima da imagem de abertura.](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/computador-01-materia.png)

### Duas decisões antes do primeiro parágrafo

**Ajudar a escolher o que ler.** O título anuncia a chegada da expansão a três planos do Game Pass. Logo abaixo, a matéria esclarece que atingir o nível 35 é uma recomendação. O leitor já sabe se o texto trata de uma dúvida dele.

**Dar a opção de guardar.** Ao lado da assinatura, antes da imagem, há um marcador com o nome acessível “Salvar para ler”. Ao acioná-lo, o ícone fica preenchido, o nome muda para “Remover dos salvos” e aparece a mensagem “Adicionado aos salvos”. A mensagem some, mas a marcação continua visível.

| 1. Encontrar | 2. Salvar | 3. Voltar |
| --- | --- | --- |
| ![Marcador vazio ao lado da assinatura.](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/celular-01-materia.png) | ![Marcador preenchido e confirmação na base da tela.](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/celular-02-confirmacao.png) | ![Lista de Salvos com a capa e o mesmo título de Starfield após recarregar a página.](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/celular-03-salvos.png) |

### O que fica no navegador

O **HTML** usa um botão para mudar a seleção e um link no cabeçalho para abrir a lista. O **CSS** diferencia o marcador vazio do preenchido. O **JavaScript** guarda os identificadores selecionados no `localStorage`, na chave `replay:salvos`.

Neste teste, a seleção passou de `[]` para `["06"]`. Ao abrir **Salvos**, o portal cruza esse identificador com as matérias publicadas. Isso explica por que trocar a manchete não impede a consulta enquanto a notícia continuar no catálogo. A lista fica naquele perfil do navegador, sem sincronização entre aparelhos ou cópia do texto para leitura offline.

[Como o botão recebe seu nome](https://github.com/caiomoreirapsicanalista-debug/studio-lobo-branco/blob/61c5172aab87dbc758ee283a70f735b5dad17f1e/app.js#L181-L186) · [Como a lista é montada](https://github.com/caiomoreirapsicanalista-debug/studio-lobo-branco/blob/61c5172aab87dbc758ee283a70f735b5dad17f1e/app.js#L274-L280) · [Como a seleção é gravada](https://github.com/caiomoreirapsicanalista-debug/studio-lobo-branco/blob/61c5172aab87dbc758ee283a70f735b5dad17f1e/app.js#L415-L427)

### Como conferi o percurso

Em 22 de dezembro de 2026, foram executados testes automatizados no Chrome, em uma cópia local do portal. Os cinco arquivos comparados com o site público eram idênticos, incluindo a página da matéria, o JavaScript e a folha de estilos. Cada cenário começou com um perfil limpo. Os links das duas últimas colunas abrem as capturas de cada etapa.

| Ação | O que deveria acontecer | O que aconteceu nos dois cenários | Computador¹ | Celular² |
| --- | --- | --- | --- | --- |
| Abrir a matéria | Oferecer a opção de salvar | Lista vazia e marcador disponível | [Ver início](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/computador-01-materia.png) | [Ver início](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/celular-01-materia.png) |
| Acionar o marcador | Confirmar a escolha | Ícone preenchido e mensagem de confirmação | [Ver aviso](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/computador-02-confirmacao.png) | [Ver aviso](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/celular-02-confirmacao.png) |
| Recarregar e abrir Salvos | Manter a seleção | Um item com o título de *Starfield* | [Ver lista](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/computador-03-salvos.png) | [Ver lista](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/celular-03-salvos.png) |
| Abrir o item | Voltar à mesma notícia | Título e endereço iguais aos iniciais | [Ver matéria](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/computador-04-reabertura.png) | [Ver matéria](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/celular-04-reabertura.png) |
| Remover e recarregar | Manter a lista vazia | A página exibiu “Sua lista está vazia” | [Ver remoção](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/computador-05-remocao.png) | [Ver remoção](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/celular-05-remocao.png) |

¹ Janela de 1440 × 900, com mouse.  
² Tela de 390 × 844 com toque emulado no Chrome. Não houve teste em aparelho físico.

Com a matéria ainda salva no primeiro perfil, o teste abriu um segundo perfil no mesmo navegador. A lista dele estava vazia.

### Um detalhe que o teste com mouse não mostrou

O teste de teclado usou **Tab** para chegar ao marcador e **Enter** para salvar. A notícia entrou na lista, mas o foco saiu do botão e passou para o corpo da página. Nas imagens, o preenchimento indica que a matéria está salva. Já o contorno indica onde o teclado está atuando.

| Antes de Enter | Depois de Enter |
| --- | --- |
| ![Marcador vazio com anel azul de foco.](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/teclado-antes.png) | ![Marcador azul preenchido, sem anel de foco.](https://raw.githubusercontent.com/caiomoreirapsicanalista-debug/dio-lab-open-source/08787b6b1adb8240bffae28d2adb54d9f17d3602/imagens/teclado-depois.png) |

O [trecho que atualiza o marcador](https://github.com/caiomoreirapsicanalista-debug/studio-lobo-branco/blob/61c5172aab87dbc758ee283a70f735b5dad17f1e/app.js#L420-L425) substitui o botão inteiro. Minha proposta é manter o botão e atualizar o ícone e o nome acessível. Para validar, eu salvaria e removeria a notícia com dois acionamentos de Enter, sem precisar procurar o controle de novo.

**O que ainda quero descobrir.** Os testes confirmam o funcionamento do percurso. Para descobrir se o ícone comunica bem a ação, eu pediria a um leitor que guardasse a matéria para mais tarde e depois a reencontrasse partindo da capa, sem indicar onde clicar. Observaria o primeiro clique e se ele consegue completar a tarefa sem ajuda.

*Capturas do Studio Lobo Branco. A matéria credita a imagem de Starfield à Bethesda Game Studios, com divulgação via Xbox Wire.*
