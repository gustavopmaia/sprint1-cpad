# Requisitos — Cultiva

App mobile para equipes de manutenção de campo da Motiva.

---

## Persona

Carlos tem 38 anos, é supervisor de manutenção no trecho SP-021 e gerencia uma equipe de 6 operadores. Chega cedo, distribui as tarefas do dia baseado nas mensagens que recebeu no WhatsApp da noite anterior, pega a viatura e vai para a rodovia. Passa boa parte do dia sem sinal ou com sinal fraco. Usa o celular Android fornecido pela empresa — tela rachada na borda, bateria que não dura o dia todo.

Suas principais frustrações hoje: não saber o ponto exato do trecho que precisa cortar (o km vem arredondado na mensagem), não ter como provar formalmente que o serviço foi feito, e receber OSs urgentes tarde demais porque não viu a mensagem a tempo.

Ele não é avesso a tecnologia — usa WhatsApp, Google Maps e YouTube sem problema. Mas não tem paciência pra app que trava, tela que não dá pra ler no sol ou fluxo de 5 passos pra fazer algo simples.

---

## Requisitos Funcionais

**RF1 — Login com email**
O operador faz login com email e senha. O token de autenticação fica salvo localmente para não precisar fazer login toda vez.

**RF2 — Lista de ordens de serviço**
Tela principal mostra as OSs atribuídas ao operador (ou à equipe, se for supervisor), ordenadas por urgência. Cada item mostra: trecho, tipo de serviço e status atual.

**RF3 — Detalhe da ordem de serviço**
Ao abrir uma OS, o operador vê: segmento exato (km inicial e final), tipo de corte, score de urgência, data-limite e observações relevantes.

**RF4 — Navegação até o segmento**
Botão na tela de detalhe abre Google Maps ou Waze com as coordenadas do segmento. O sistema usa o app de navegação que o operador tiver instalado.

**RF5 — Marcar OS como "em andamento"**
Antes de começar o serviço, o operador marca a OS como em andamento. Fica registrado com timestamp e localização GPS.

**RF6 — Histórico de OSs concluídas**
Tela de histórico com as OSs já concluídas pelo operador, com data, foto e tempo de execução.

**RF7 — Notificações push para OSs urgentes**
OSs com score de urgência acima do threshold disparam push notification mesmo com o app fechado.

**RF8 — Concluir OS com foto**
Após finalizar o serviço, o operador deve tirar uma foto do trecho atendido e marcar a OS como concluída. O sistema registra foto, timestamp, localização GPS e status final.

---

## Requisitos Não Funcionais

**RNF1 — Precisão GPS suficiente para segmentos de 500m**
O GPS deve conseguir determinar em qual segmento de 500m o operador está, mesmo em área aberta de rodovia.

**RNF2 — Compressão de foto antes do upload**
Fotos são comprimidas para no máximo 800KB antes de ser enviadas, para não consumir a franquia de dados da empresa.

**RNF3 — Token de autenticação persistido localmente**
O operador não deve precisar fazer login toda manhã. O token fica salvo.

**RNF4 — Interface em português brasileiro**
Todo o texto do app, incluindo mensagens de erro e notificações, em pt-BR.

**RNF5 — Tamanho de fonte legível em uso externo**
Fontes mínimas de 16sp nas telas principais. O app não deve exigir boa iluminação para ser usado — Carlos trabalha na rua, com sol direto na tela.

---

## Restrições Técnicas

- Muitos trechos da rodovia não têm cobertura 3G/4G. O app não pode depender de internet para funcionar.
- Os aparelhos fornecidos pela empresa são antigos, com pouca RAM. Sem animações pesadas, sem libs grandes desnecessárias.
- A câmera precisa funcionar em condições de luz forte (sol direto). Confirmar que `expo-camera` lida bem com isso.
- A navegação deve abrir com coordenadas, não com endereço textual — endereço de trecho de rodovia não é pesquisável.
