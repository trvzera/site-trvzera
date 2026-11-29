function valorNaoNegativo(valor, campo) {
  if (!Number.isFinite(valor) || valor < 0) throw new Error(`Valor inválido para ${campo}: ${valor}`);
  return valor;
}

function precoComercial(custo, acrescimo) {
  const precoBaseCentavos = Math.ceil(custo * (100 + acrescimo) - 1e-6);
  // Arredonda só até o próximo final ,90, sem saltos de R$ 5 ou R$ 10.
  const final90Centavos = Math.ceil((precoBaseCentavos + 10) / 100) * 100 - 10;
  return final90Centavos / 100;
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
  const maoDeObra = valorNaoNegativo(custos.maoDeObraPorUnidade, 'mão de obra por unidade');
  const embalagem = valorNaoNegativo(produto.embalagem ?? custos.embalagem, 'embalagem');
  const extras = valorNaoNegativo(produto.custoExtra ?? 0, 'custo extra');
  const custo = filamento + energia + maquina + reserva + maoDeObra + embalagem + extras;
  const acrescimo = valorNaoNegativo(acrescimoPercentual, 'acréscimo');
  const preco = valorNaoNegativo(produto.precoFixo ?? precoComercial(custo, acrescimo), 'preço de venda');
  return { filamento, energia, maquina, reserva, maoDeObra, embalagem, extras, custo, preco, minutosImpressaoConsiderados };
}
