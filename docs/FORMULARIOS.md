# Formulários e caminho de compra (v8)

## Canal de envio por formulário
Os formulários não têm servidor: abrem o WhatsApp ou o email do visitante com a mensagem já escrita. O canal vem de `FASTER_REGIONS` em `js/config.js`.

| Formulário | 1.º canal | 2.º canal | Sem canal nenhum |
|---|---|---|---|
| Pedido rápido | `whatsapp` | `email` | Cartão "Encomende por telefone" com botões `tel:` para cada número em `phones` |
| Parceria | `email` | `whatsapp` | Cartão "Fale connosco sobre parcerias" com botões `tel:` |
| Contacto | `email` | `whatsapp` | Aviso "Formulário em preparação" (os telefones já aparecem na lista ao lado) |

Se o mercado também não tiver `phones` (hoje: África do Sul), os três mostram "Ainda não disponível" sem botões que não funcionem.
Ao preencher `whatsapp` ou `email` em `config.js`, os formulários voltam a aparecer sem mais alterações.

"Comprar Agora" leva sempre à secção Pedido, que mostra o formulário ou a alternativa por telefone.

## Validação
- Erro por campo, por baixo do campo, ligado com `aria-describedby` e `aria-invalid`; o foco vai para o primeiro erro.
- Regras: obrigatório; email `nome@dominio.tld`; telefone com 9 a 15 dígitos (aceita `+`, espaços, parênteses, hífen); quantidade inteira ≥ 1 (sem máximo definido: a confirmar com a FASTER).
- O erro desaparece assim que o campo fica válido; erros e avisos mudam de idioma com o site.

## Estado de envio
Botão desativado com indicador de progresso e aviso "A abrir…" durante ~1,2 s; depois, a nota diz que o WhatsApp/email abriu com a mensagem pronta e que falta carregar em Enviar (o site não sabe se a mensagem foi realmente enviada).

## Áreas de toque
Todos os controlos têm pelo menos 44×44 px. No telemóvel (≤600 px) o seletor de mercado sai do cabeçalho e passa para o fim do menu; continua também no rodapé.
