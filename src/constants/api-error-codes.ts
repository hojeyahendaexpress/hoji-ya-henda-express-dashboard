export const API_ERROR_CODES = {
  100: 'Usuário não encontrado',
  110: 'Número de telefone já registrado',
  120: 'Email já registrado',
  130: 'Usuário não verificado',
  140: 'Usuário bloqueado',
  150: 'Usuário suspenso',
  160: 'Credenciais inválidas',
  170: 'OTP inválido',
  180: 'OTP já utilizado',
  190: 'OTP já revogado',
  200: 'OTP expirado',
  210: 'Limite de tentativas do OTP excedido',
  220: 'Senhas não coincidem',
  230: 'Senha atual incorreta',
  240: 'Senha atual igual à nova senha',

  1000: 'Loja não encontrada',
  1010: 'Loja já existe',
  1020: 'Slug da loja já existe',
  1030: 'Loja já está ativa',
  1040: 'Loja já está deletada',
  1050: 'Status da loja inválido',
  1060: 'Falha no upload da thumbnail da loja',
  1070: 'Falha no upload da capa da loja',
  1080: 'Falha ao deletar thumbnail da loja',
  1090: 'Falha ao deletar capa da loja',
  1100: 'Falha ao recuperar loja',

  2000: 'Loja não encontrada',
  2010: 'Horário de funcionamento não encontrado',
  2020: 'Horário de funcionamento já definido para esse dia',
  2030: 'Falha ao atualizar horário de funcionamento',
  2040: 'Falha ao deletar horário de funcionamento',

  3000: 'Banner não encontrado',
  3100: 'Loja não encontrada',

  4000: 'Perfil não encontrado',

  5000: 'Loja não encontrada',
  5100: 'Categoria não encontrada',
  5200: 'Produto já existe na loja com a mesma categoria',
  5300: 'Produto não encontrado',

  6000: 'Atributos inválidos para esta categoria',
  6100: 'Atributos obrigatórios em falta',
  6200: 'Variante de produto já existe',
  6300: 'Produto não encontrado',
  6400: 'Variante não encontrada',

  7000: 'Variante de produto não encontrada',
  7100: 'Atributo da variante não encontrado',

  8000: 'Produto não encontrado',
  8100: 'Ficheiro do produto não encontrado',
  8200: 'Alguns ficheiros não existem',
  8300: 'Alguns ficheiros não pertencem ao produto',
  8400: 'Variante não encontrada',

  9000: 'Categoria pai não encontrada',
  9100: 'Categoria já existe',
  9200: 'Categoria não encontrada',
  9300: 'Categoria já existe com este nome',

  10000: 'Categoria não encontrada',
  10100: 'Atributo já existe nesta categoria',
  10200: 'Tipo de atributo não encontrado',

  11000: 'Endereço não encontrado',
  11100: 'O usuário já possui o tipo de endereço que está a ser enviado',

  12000: 'Carrinho não encontrado',

  13000: 'Produto do carrinho não encontrado',
  13100: 'Stock insuficiente para quantidade selecionada',

  14000: 'Produto do carrinho não encontrado',
  14100: 'Atributo da variante de produto não encontrado',
  14200:
    'Stock insuficiente para quantidade selecionada da variante de produto',

  15000: 'Cart não encontrado',
  15100: 'Carrinho já pago',
  15200: 'Carrinho cancelado',
  15300: 'Método de pagamento não encontrado',
  15400: 'Endereço não encontrado',
  15500: 'Carrinho sem produtos',

  16000: 'Cart não encontrado',
  16100: 'Carrinho não disponível para entrega',
  16200: 'Já existe uma entrega para este carrinho',
  16300: 'Usuário não elegível para realizar entrega',
  16400: 'Pagamento não disponível para entrega',
  16500: 'Entrega não encontrada',
  16600: 'Esta entrega não pode mais ser atualizada',
} as const;
