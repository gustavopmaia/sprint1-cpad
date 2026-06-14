# Cultiva

App mobile para equipes de manutenção de campo da Motiva. Permite visualizar ordens de serviço de roçagem em rodovias, navegar até o trecho e registrar a conclusão.

---

## Time

| Nome | RM |
|------|-----|
| Gabriel Fidalgo | RM563213 |
| Gustavo Maia | RM562240 |
| Gustavo Rossi | RM566075 |
| Pedro Lima | RM565461 |

Turma: 2CCPO — FIAP

---

## Problema

A Motiva gerencia centenas de quilômetros de rodovias em São Paulo e é obrigada contratualmente a manter a vegetação dentro dos limites da ARTESP e ANTT. Hoje, quando um trecho precisa de roçagem, a ordem chega por WhatsApp: sem localização precisa, sem confirmação de execução, sem histórico. O supervisor manda uma mensagem, a equipe vai mais ou menos no km certo, e ninguém sabe ao certo se o serviço foi feito ou quando.

---

## Solução

O Cultiva centraliza as ordens de serviço de roçagem em um app para o operador de campo. Ele abre o app, vê as ordens pendentes com prioridade e localização, navega até o trecho pelo Maps, registra a conclusão com foto e a ordem vai para o histórico. Sem grupo de WhatsApp, sem print de mapa, sem ligação pro escritório.

Nesta Sprint o foco é o lado da execução — o app que o operador usa em campo.

---

## Persona

**Carlos, 38 anos.** Supervisor de manutenção de campo na Motiva, responsável pelo trecho SP-021. Gerencia uma equipe de 6 pessoas. Tem Android fornecido pela empresa, aparelho médio-baixo com sinal instável na rodovia. Recebe as ordens hoje via WhatsApp. Não tem como confirmar formalmente que o serviço foi feito.

O que ele precisa: saber exatamente onde ir, abrir a navegação com um toque, confirmar com foto e seguir em frente.

---

## Stack

**React Native + Expo**, com uma base de código para Android e iOS.

| Lib | Uso |
|-----|-----|
| expo-router | Navegação baseada em arquivos (usa React Navigation internamente) |
| @react-navigation/native | Base de navegação do expo-router |
| react-native-safe-area-context | Respeito às safe areas do dispositivo |
| @expo/vector-icons | Ícones (Ionicons, MaterialCommunityIcons) |
| Context API (React) | Estado de autenticação e ordens em memória, sem biblioteca externa |

---

## Como instalar

```bash
git clone <repo>
cd sprint1-cpad
npm install
```

## Como executar

```bash
npx expo start
```

Escaneie o QR code com o Expo Go (Android/iOS) ou pressione `i` para iOS Simulator / `a` para Android Emulator.

---

## Sprint 2 — App funcional com mock de dados

### Telas implementadas

| Tela | Arquivo |
|------|---------|
| Login | `app/index.tsx` |
| Criar conta | `app/cadastro.tsx` |
| Lista de Ordens | `app/(tabs)/index.tsx` |
| Histórico | `app/(tabs)/history.tsx` |
| Detalhe da Ordem | `app/order/[id].tsx` |

### Estrutura de pastas

```
src/
  components/     # OrderCard, StatusBadge, PrimaryButton
  context/        # AuthContext, OrdersContext
  data/           # mockOrders.ts
  theme/          # colors.ts
  types/          # ServiceOrder e tipos do domínio
app/
  index.tsx       # Login
  cadastro.tsx    # Criar conta
  (tabs)/
    index.tsx     # Lista de Ordens
    history.tsx   # Histórico
  order/
    [id].tsx      # Detalhe da Ordem
```

### Mocks

Toda a Sprint 2 roda com dados em memória, sem API real. O estado é gerenciado via Context API.

**`src/data/mockOrders.ts`** contém dois arrays:

**`initialOrders`** — 4 ordens abertas na rodovia SP-021:

| ID | Extensão | Prioridade | Tipo de roçada | Lado |
|----|----------|------------|----------------|------|
| 001 | km 4–4.5 | CRÍTICO | Apenas manual | NORTE |
| 002 | km 5–5.5 | URGENTE | Mecanizado | SUL |
| 003 | km 6–6.5 | ALERTA | Apenas manual | NORTE |
| 004 | km 7–7.5 | ALERTA | Mecanizado | SUL |

**`initialHistory`** — 3 ordens já concluídas (status FEITO) que aparecem no Histórico desde o início.

Cada ordem tem os campos: `id`, `rodovia`, `kmInicial`, `kmFinal`, `extensaoMetros`, `lado`, `tipoRocada`, `prioridade`, `status` (PENDENTE / EM_ANDAMENTO / FEITO), `observacao`, `coordenadas` (latitude e longitude mockadas), `dataLimite`, `fotoAnexada`, `iniciadoEm` e `concluidoEm`.

O upload de foto é simulado: ao tocar em "Fazer upload", o campo `fotoAnexada` da ordem é marcado como `true` e a interface atualiza sem abrir câmera real. As coordenadas são mockadas mas funcionais — o botão "Abrir no Maps" abre o Google Maps nessa localização via `Linking`.

### Fluxo demonstrado

1. Usuário abre o app na tela de **Login**
2. Cria uma conta em **Criar conta** (validação de e-mail, senha mínima de 6 caracteres, confirmação de senha)
3. Faz login com as credenciais criadas
4. Cai na **Lista de Ordens** com as 4 ordens abertas e badges de prioridade
5. Toca em uma ordem → vai para o **Detalhe da Ordem**
6. Clica em **Abrir no Maps** → abre o Google Maps nas coordenadas mockadas da ordem
7. Clica em **Iniciar atendimento** → confirma no dialog → status vira EM ANDAMENTO e a área de upload aparece
8. Clica em **Fazer upload** → foto marcada como anexada
9. Clica em **Concluir atendimento** → confirma → ordem sai da lista de abertas
10. A ordem aparece na aba **Histórico** com status FEITO e horário de conclusão

### Validações implementadas

- Cadastro: e-mail com formato válido, senha mínima de 6 caracteres, confirmação de senha, e-mail duplicado bloqueado
- Login: credenciais validadas contra os usuários cadastrados na sessão
- Não é possível concluir sem antes iniciar o atendimento (botão só aparece após iniciar)
- Não é possível concluir sem foto — exibe mensagem de erro e bloqueia

---

## Links

- Protótipo Figma: [Sprint 1](https://www.figma.com/proto/fQ6p2iVie2uI1nyRW50ake/Cultiva?node-id=0-1&t=kjZLTczTUfGjgsY3-1)
- Vídeo de demonstração Sprint 2: `<link do vídeo>`
- Documento de requisitos: [REQUISITOS.md](./REQUISITOS.md)
