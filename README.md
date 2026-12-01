# Voltrix – Gestão de Frotas

Controle de frota - Sistema de uma consultoria de TI em que os consultores usam os veículos da empresa e ela precisa de um controle de agendamento dos veículos e lançamento dos KM rodados. Reduzindo custos.

Trabalho final (MVP) da disciplina de Desenvolvimento Web – ADS.

## Documentação

Documento de projeto de interface, requisitos, protótipos e apresentação: [pasta `docs/`](docs/).

## Tecnologias

- HTML, CSS e JavaScript puros
- Layout com **CSS Grid**, **Flexbox** e **Bootstrap 5** (+ Bootstrap Icons)
- **DataTables** nas listas de Carros, Reservas, Usuários e Logs
- **API Ninjas – Cars API**: ficha técnica do modelo no cadastro de carro
- **BrasilAPI – Feriados**: feriados nacionais marcados na Agenda
- Sem servidor nem banco de dados: o sistema simula o uso (só o login e o tema ficam salvos no `localStorage`)

## Como executar

Abra o `index.html` no navegador (ou publique a pasta no GitHub Pages).

Usuários de demonstração (senha `123456` para todos):

| Usuário | Perfil |
|---|---|
| airan | PORSCHE (master) |
| bruno | BMW |
| alexandre | CIVIC |
| maria | ONIX |
| joao | UNO |

### Chave da API Ninjas

Cole a chave em `js/comum.js` (`API_NINJAS_CHAVE`). Como o site é estático, a chave fica visível no código publicado.

### Publicar no GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main` / pasta `/ (root)` → Save.

## Telas

| Tela | Arquivo |
|---|---|
| Login (mostrar/ocultar senha) | `index.html` |
| Analytics | `analytics.html` |
| Agenda (calendário mensal, lista de reservas, carros em uso) | `agenda.html` |
| Agendar carro | `agendar.html` |
| Lançar / editar KM | `lancar-km.html` |
| Carros | `carros.html` |
| Cadastro / edição de carro | `carro-cadastro.html` |
| Notificações | `notificacoes.html` |
| Configurações (tema escuro persistente, sair) | `configuracoes.html` |
| Alterar senha | `alterar-senha.html` |
| Usuários | `usuarios.html` |
| Cadastro / edição de usuário | `usuario-cadastro.html` |
| Logs do sistema | `logs.html` |

## Como o código está organizado

```
index.html, analytics.html, agenda.html ...   uma página HTML para cada tela (com os dados de exemplo)
css/style.css                                 todo o visual (índice no começo do arquivo)
img/                                          logos
js/tema.js                                    tema claro/escuro (carregado no <head>)
js/comum.js                                   funções usadas por todas as telas
js/telas/                                     um arquivo para cada tela, com o mesmo nome do HTML
```

`js/comum.js` tem: endereços das APIs, login (quem está logado), mensagens de sucesso e erro, confirmação de exclusão, mostrar/ocultar senha e a função `ativarTabela()`, que liga o DataTables numa tabela do HTML.

As listas (carros, usuários, reservas, logs), os gráficos do Analytics e as notificações estão escritos direto no HTML. O JavaScript só cuida do que precisa de interação.

## O que funciona e o que é simulado

O enunciado pede que o sistema **simule** o uso da plataforma, então nada é salvo de verdade (não há servidor nem banco de dados).

- **Funciona:** login com mostrar/ocultar senha, menu, calendário da agenda (troca de mês e feriados da BrasilAPI), ficha técnica da API Ninjas, DataTables (pesquisa, ordenação e exclusão de linhas), mensagens de sucesso e de erro, modo escuro persistente e layout responsivo.
- **Simulado:** ao salvar um formulário aparece a mensagem de sucesso, mas o item não entra na lista. Excluir tira a linha só até recarregar a página. Gráficos, logs e notificações são exemplos fixos. Os perfis aparecem no cadastro e no cabeçalho, mas todos os usuários veem todas as telas.
- **Fica salvo no navegador (`localStorage`):** só quem está logado e o tema escolhido.

## Requisitos funcionais (documento de projeto)

- Cadastro de usuários pelo administrador (perfil PORSCHE)
- Controle de permissões por perfil: UNO, ONIX, CIVIC, BMW e PORSCHE
- Cadastro de carros (nome, marca, modelo, ano, KM atual, placa, cor, seguro, última revisão)
- Agendamento de veículos pelo próprio consultor
- Log de todas as operações (criar, editar, excluir, login e logout)
- Agenda completa: reservas futuras, carros em uso no dia e dias livres
- Bloqueio de reserva duplicada para o mesmo carro, dia e horário
- Bloqueio de novos agendamentos com KM pendente
- Alertas no sistema (e-mail simulado): reserva efetuada, cancelada, próxima, KM pendente e concluída
- Alertas para o administrador: revisão próxima (12 meses após a última) e seguro vencendo (30 dias)
- Layout responsivo (mobile)
- Modo Escuro / Claro persistente
- Login com opção de ocultar/exibir a senha
- Integração com API Ninjas (Cars) e com BrasilAPI (Feriados)
- Listas com DataTables
