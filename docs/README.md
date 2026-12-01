# Documentação – Voltrix Gestão de Frotas

Documentação do Trabalho Final (MVP) de Desenvolvimento Web – ADS.

## Arquivos

- [Documento de Projeto de Interface (Word)](Voltrix%20-%20Documento%20de%20Projeto%20de%20Interface.docx): nome, logo, problema com referências ABNT, solução, público-alvo, requisitos, wireframes e implementação.
- [Documento de Projeto de Interface (PDF)](Voltrix%20-%20Documento%20de%20Projeto%20de%20Interface.pdf)
- [Apresentação (PowerPoint)](Voltrix%20-%20Apresenta%C3%A7%C3%A3o.pptx)
- [Logo](Logo%20Voltrix.png)
- [Protótipos (wireframes)](prototipos/)

## Requisitos funcionais

RF12 a RF16 são os itens obrigatórios do enunciado.

| ID | Requisito | Tela(s) |
|---|---|---|
| RF01 | Cadastro de usuários pelo administrador do sistema. | Usuários; Cadastrar usuário |
| RF02 | Controle de permissões pelos perfis UNO, ONIX, CIVIC, BMW e PORSCHE. | Todas |
| RF03 | Cadastro de carros com nome, marca, modelo, ano de fabricação, KM atual, placa, cor, data do seguro e data da última revisão. | Carros; Cadastrar carro |
| RF04 | Os consultores agendam veículos sozinhos. | Agenda; Agendar carro |
| RF05 | Lançamento dos KM rodados ao final de cada reserva. | Lançar KM |
| RF06 | Armazenamento dos logs de todas as operações (CRUD). | Logs do sistema |
| RF07 | Visualização completa da agenda por todos: agendas futuras, veículos em uso no dia e dias livres. | Agenda |
| RF08 | Impedir lançamento duplicado para o mesmo veículo, dia e horário. | Agendar carro |
| RF09 | Bloquear agendamento de novas datas com KM pendente de reservas anteriores. | Agendar carro |
| RF10 | Alertas via sistema e e-mail para os usuários: reserva efetuada, cancelada, próxima, pendência de KM e concluída. | Notificações |
| RF11 | Alertas via sistema e e-mail para administradores: revisão futura e seguro próximo do vencimento. | Notificações |
| RF12 | Alternar entre Modo Escuro e Modo Claro, com a escolha salva (Dark Mode persistente). | Configurações |
| RF13 | Tela de login com opção de ocultar/exibir a senha. | Login |
| RF14 | Ficha técnica do modelo do veículo pela Cars API da **API Ninjas** no cadastro do carro. | Cadastrar carro |
| RF15 | Feriados nacionais na agenda pela API gratuita **BrasilAPI**. | Agenda |
| RF16 | Listagens com **DataTables** (pesquisa, ordenação e paginação). | Carros; Agenda (lista); Usuários; Logs |
| RF17 | Sistema responsivo para a versão mobile. | Todas |
| RF18 | O usuário altera a própria senha. | Alterar senha |
| RF19 | Gráficos de uso dos carros, carros mais usados, KM lançados e usuários que mais agendam. | Analytics |

### Perfis de permissão

| Perfil | Permissões |
|---|---|
| UNO | Lança somente a própria reserva; exclui a própria reserva que ainda não ocorreu; vê a agenda; lança o próprio KM. |
| ONIX | UNO + lança agenda para outros usuários; exclui reservas que ainda não ocorreram de outros usuários. |
| CIVIC | UNO + ONIX + lança os KM de outros usuários. |
| BMW | UNO + ONIX + CIVIC + exclui reservas efetuadas e edita KM lançados. |
| PORSCHE | Usuário master: tudo o que os demais fazem + cadastra usuários. |

## Fluxos

### Fluxo de uma reserva

![Fluxo de uma reserva](prototipos/fluxo-reserva.png)

### Fluxo de navegação

![Fluxo de navegação](prototipos/fluxo-navegacao.png)

## Protótipos (wireframes)

Desenhados no [Whimsical](https://whimsical.com/). Todas as telas seguem o padrão cabeçalho, menu lateral, conteúdo e rodapé.

### 01. Login

![Login](prototipos/Carro%20-%20Prototipo%2001.png)

### 02. Agenda

![Agenda](prototipos/Carro%20-%20Prototipo%2002.png)

### 03. Analytics

![Analytics](prototipos/Carro%20-%20Prototipo%2003.png)

### 04. Carros

![Carros](prototipos/Carro%20-%20Prototipo%2004.png)

### 05. Configurações

![Configurações](prototipos/Carro%20-%20Prototipo%2005.png)

### 06. Agendar carro

![Agendar carro](prototipos/Carro%20-%20Prototipo%2006%20-%20Agendar%20carro.png)

### 07. Lançar KM

![Lançar KM](prototipos/Carro%20-%20Prototipo%2007%20-%20Lan%C3%A7ar%20KM.png)

### 08. Cadastrar carro

![Cadastrar carro](prototipos/Carro%20-%20Prototipo%2008%20-%20Cadastrar%20carro.png)

### 09. Notificações

![Notificações](prototipos/Carro%20-%20Prototipo%2009%20-%20Notifica%C3%A7%C3%B5es.png)

### 10. Alterar senha

![Alterar senha](prototipos/Carro%20-%20Prototipo%2010%20-%20Alterar%20senha.png)

### 11. Usuários

![Usuários](prototipos/Carro%20-%20Prototipo%2011%20-%20Usu%C3%A1rios.png)

### 12. Cadastrar usuário

![Cadastrar usuário](prototipos/Carro%20-%20Prototipo%2012%20-%20Cadastrar%20usu%C3%A1rio.png)

### 13. Logs do sistema

![Logs do sistema](prototipos/Carro%20-%20Prototipo%2013%20-%20Logs%20do%20sistema.png)
