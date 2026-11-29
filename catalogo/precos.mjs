function valorNaoNegativo(valor, campo) {
  if (!Number.isFinite(valor) || valor < 0) throw new Error(`Valor inválido para ${campo}: ${valor}`);
  return valor;
}

export function calcularPreco(produto, { custos, acrescimoPercentual, minutosExtrasPlaBranco = 0 }) {
  if (!produto.filamentos.length) throw new Error(`${produto.nome} precisa de pelo menos um filamento`);
  const filamento = produto.filamentos.reduce((total, { tipo, gramas }) => {
    const porKg = valorNaoNegativo(custos.filamentosPorKg[tipo], `filamento ${tipo} por kg`);
    return total + valorNaoNegativo(gramas, `gramas de ${tipo}`) / 1000 * porKg;
  }, 0);
  const usaPlaBranco = produto.filamentos.some(({ tipo, cor, gramas }) =>
    gramas > 0 && /^PLA(?:\s|$)/i.test(tipo.trim()) && cor.trim().toLowerCase() === 'branco'
  );
  const minutosExtras = usaPlaBranco ? valorNaoNegativo(minutosExtrasPlaBranco, 'tempo extra para PLA branco') : 0;
  const minutosImpressaoConsiderados = valorNaoNegativo(produto.minutosImpressao, 'tempo de impressão') + minutosExtras;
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
  const precoCalculado = Math.ceil(custo * (1 + acrescimo / 100) - 1e-8);
  const preco = valorNaoNegativo(produto.precoFixo ?? precoCalculado, 'preço de venda');
  return { filamento, energia, maquina, reserva, maoDeObra, embalagem, extras, custo, preco, minutosImpressaoConsiderados };
}
