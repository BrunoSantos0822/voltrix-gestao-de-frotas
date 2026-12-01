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
- Dados salvos no `localStorage` do navegador (não há servidor/banco de dados)

## Como executar

Abra o `index.html` no navegador (ou publique a pasta no GitHub Pages).

Usuários de demonstração (senha `123456` para todos):

| Usuário | Perfil |
|---|---|
| airan | PORSCHE (master) |
| bruno | BMW |
| alexandre | CIVIC |
| maria | ONIX |
| joao | UNO (tem um KM pendente, para demonstrar o bloqueio de agendamento) |

### Onde os dados ficam salvos

O trabalho usa só HTML, CSS e JavaScript (sem servidor nem banco de dados), então o sistema **simula** o uso da plataforma. Carros, reservas e usuários cadastrados ficam no `localStorage`, uma memória do próprio navegador. Por isso, o que uma pessoa cadastra aparece só no navegador dela, e não para os colegas.

Para recomeçar com os dados de demonstração, limpe os dados do site no navegador.

### Chave da API Ninjas

Cole a chave em `js/comum/config.js` (`API_NINJAS_CHAVE`). Como o site é estático, a chave fica visível no código publicado.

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
index.html, analytics.html, agenda.html ...   uma página HTML para cada tela
css/style.css                                 todo o visual (índice no começo do arquivo)
img/                                          logos
js/comum/                                     funções usadas por várias telas
js/telas/                                     um arquivo para cada tela, com o mesmo nome do HTML
```

Arquivos de `js/comum/`, na ordem em que as páginas carregam:

| Arquivo | O que tem |
|---|---|
| `tema.js` | Tema claro/escuro (carregado no `<head>` para a página já abrir com o tema certo) |
| `config.js` | Chave e endereços das APIs |
| `datas.js` | Funções para formatar e converter datas |
| `banco.js` | Dados de exemplo, notificações de exemplo, carregar e salvar no `localStorage` e sessão (quem está logado) |
| `permissoes.js` | Descrição dos perfis (UNO a PORSCHE) e quem é administrador |
| `regras.js` | Regras das reservas: situação, reserva duplicada e KM pendente |
| `interface.js` | Partes comuns das telas: login obrigatório, cabeçalho, mensagens, confirmação de exclusão e DataTables |

Cada arquivo de `js/telas/` segue o mesmo formato:

1. pega o usuário logado (`verificarLogin()`);
2. funções da tela;
3. `iniciarTela()`, que preenche a página e liga os botões;
4. no fim, chama `iniciarTela()` se o usuário puder ver a tela.

O cabeçalho, o menu e o rodapé estão escritos no HTML de cada página. O JavaScript só preenche o nome, o perfil e o número de notificações.

## O que funciona e o que é simulado

Funciona de verdade: login com mostrar/ocultar senha, menu, mensagens de sucesso e de erro, cadastro de carros, reservas e usuários, lançamento de KM, bloqueio de reserva duplicada e de agendamento com KM pendente, DataTables, API Ninjas, BrasilAPI, modo escuro persistente e layout responsivo.

É simulado (dados fixos de exemplo): gráficos do Analytics, logs, notificações e envio de e-mail, e a troca de senha (mostra a mensagem de sucesso, mas a senha continua a mesma). Dos perfis, a única regra aplicada é que somente o PORSCHE vê as telas de Usuários e Logs.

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
