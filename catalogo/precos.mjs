function valorNaoNegativo(valor, campo) {
  if (!Number.isFinite(valor) || valor < 0) throw new Error(`Valor inválido para ${campo}: ${valor}`);
  return valor;
}

function precoComercial(custo, acrescimo) {
  const minimo = Math.ceil(custo * (100 + acrescimo) - 1e-6);
  const maximo = Math.floor(custo * 200 + 1e-6);
  const faixa = minimo < 10000 ? 500 : 1000;

  // Trabalha em centavos: o próximo degrau de R$ 5 ou R$ 10, menos R$ 0,10.
  const precoNaFaixa = Math.ceil((minimo + 10) / faixa) * faixa - 10;
  if (precoNaFaixa <= maximo) return precoNaFaixa / 100;

  // Peças baratas podem precisar de um degrau menor para respeitar o teto.
  const proximoFinal90 = Math.ceil((minimo + 10) / 100) * 100 - 10;
  return (proximoFinal90 <= maximo ? proximoFinal90 : minimo) / 100;
}

export function calcularPreco(produto, { custos, acrescimoPercentual }) {
  if (!produto.filamentos.length) throw new Error(`${produto.nome} precisa de pelo menos um filamento`);
  const filamento = produto.filamentos.reduce((total, { tipo, gramas }) => {
    const porKg = valorNaoNegativo(custos.filamentosPorKg[tipo], `filamento ${tipo} por kg`);
    return total + valorNaoNegativo(gramas, `gramas de ${tipo}`) / 1000 * porKg;
  }, 0);
  const minutosImpressaoConsiderados = valorNaoNegativo(produto.minutosImpressao, 'tempo de impressão');
  const horas = minutosImpressaoConsiderados / 60;
  const energia = horas * valorNaoNegativo(custos.potenciaMediaWatts, 'potência média') / 1000
    * valorNaoNegativo(custos.energiaPorKwh, 'energia por kWh');
  const maquina = horas * valorNaoNegativo(custos.maquinaPorHora, 'máquina por hora');
  const reserva = (filamento + energia + maquina)
    * valorNaoNegativo(custos.reservaProducaoPercentual, 'reserva de produção') / 100;
  const maoDeObra = valorNaoNegativo(produto.minutosTrabalho, 'tempo de trabalho manual') / 60
    * valorNaoNegativo(custos.maoDeObraPorHora, 'mão de obra por hora');
  const embalagem = valorNaoNegativo(produto.embalagem ?? custos.embalagem, 'embalagem');
  const extras = valorNaoNegativo(produto.custoExtra ?? 0, 'custo extra');
  const custo = filamento + energia + maquina + reserva + maoDeObra + embalagem + extras;
  const acrescimo = valorNaoNegativo(produto.acrescimoPercentual ?? acrescimoPercentual, 'acréscimo');
  const preco = valorNaoNegativo(produto.precoFixo ?? precoComercial(custo, acrescimo), 'preço de venda');
  return { filamento, energia, maquina, reserva, maoDeObra, embalagem, extras, custo, preco, minutosImpressaoConsiderados };
}
