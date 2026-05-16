# Cultiva

Monitoramento de vegetação em rodovias — da detecção à execução da manutenção.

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

A Motiva gerencia milhares de quilômetros de rodovias no estado de São Paulo. Manter a vegetação dentro dos limites exigidos pela ARTESP e ANTT é obrigação contratual — altura de grama acima do permitido gera multa. O problema é escala: a inspeção hoje é manual, lenta e não cobre tudo. Uma equipe de fiscalização não consegue vistoriar a malha inteira com frequência suficiente para evitar irregularidades.

Quando um trecho é identificado como problemático, a comunicação com as equipes de campo ainda é feita via WhatsApp. Não tem localização precisa, não tem confirmação de execução, não tem histórico. O supervisor manda uma mensagem, a equipe vai mais ou menos no trecho certo, e ninguém sabe ao certo se o serviço foi feito ou quando.

---

## Escopo

O Cultiva tem três fontes de dados para detecção de vegetação fora do padrão: sensores IoT instalados em postes, câmeras em viaturas de patrulha e imagens do satélite Sentinel-2. A partir dessas leituras, o sistema gera ordens de serviço automaticamente quando um segmento precisa de corte.

O foco deste sprint é o **app mobile para equipes de campo** — o lado da execução. É o que os operadores de manutenção usam no dia a dia para receber ordens de serviço, navegar até o trecho correto e confirmar a conclusão com foto.

---

## Persona

**Carlos, 38 anos.** Supervisor de manutenção de campo na Motiva, responsável pelo trecho SP-021. Gerencia uma equipe de 6 pessoas. Tem Android fornecido pela empresa — aparelho médio-baixo, com sinal instável em boa parte da rodovia. Recebe as ordens de serviço hoje via WhatsApp, às vezes com print de mapa, às vezes só com texto descrevendo o km aproximado. Quando tem dúvida sobre a localização, liga pro escritório. Não tem como confirmar formalmente que o serviço foi feito além de mandar foto no grupo.

O que Carlos precisa: saber exatamente onde ir, abrir a navegação com um toque, confirmar o serviço feito com foto e seguir em frente. Sem treinamento longo, sem interface complicada.

---

## Solução

App mobile para equipes de campo da Motiva com as seguintes funcionalidades principais:

- **Ordens de serviço geo-localizadas** — cada OS tem o segmento exato (km inicial e final), tipo de corte e urgência
- **Navegação integrada** — abre Google Maps ou Waze direto no trecho, sem precisar copiar endereço
- **Confirmação com foto** — o operador registra o serviço concluído com foto tirada no local
- **Modo offline** — ações ficam em fila local e sincronizam automaticamente quando a conexão volta
- **Notificações para urgentes** — OSs de alta prioridade chegam como push notification

---

## Stack

**React Native + Expo**
Cross-platform com uma base de código só. O Expo acelera o desenvolvimento e já tem suporte nativo a câmera, GPS e armazenamento local — exatamente o que esse app precisa.

| Lib | Uso |
|-----|-----|
| React Navigation | Navegação entre telas |
| expo-location | GPS para confirmar posição e abrir navegação |
| expo-camera | Captura de foto como prova de conclusão |
| AsyncStorage | Fila offline de ações pendentes |
| axios | Comunicação com a API |

---

## Links

- Protótipo Figma: [PROTOTIPO FIGMA](https://www.figma.com/proto/fQ6p2iVie2uI1nyRW50ake/Cultiva?node-id=0-1&t=kjZLTczTUfGjgsY3-1)
- Documento de requisitos completo: [REQUISITOS.md](./REQUISITOS.md)
