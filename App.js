import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Calculadora() {
  const [tela, setTela] = useState('0');
  const [valorAnterior, setValorAnterior] = useState(null);
  const [operacao, setOperacao] = useState(null);
  const [aguardandoNovoValor, setAguardandoNovoValor] = useState(false);

  const inserirNumero = (numero) => {
    if (aguardandoNovoValor) {
      setTela(String(numero));
      setAguardandoNovoValor(false);
    } else {
      setTela(tela === '0' ? String(numero) : tela + numero);
    }
  };

  const inserirOperacao = (novaOperacao) => {
    const valorAtual = parseFloat(tela);

    if (valorAnterior === null) {
      setValorAnterior(valorAtual);
    } else if (operacao) {
      const resultado = calcular(valorAnterior, valorAtual, operacao);
      setTela(String(resultado));
      setValorAnterior(resultado);
    }

    if (!aguardandoNovoValor) {
      setTela((telaAtual) => telaAtual + novaOperacao);
    }

    setAguardandoNovoValor(true);
    setOperacao(novaOperacao);
  };

  const calcular = (primeiro, segundo, op) => {
    switch (op) {
      case '+':
        return primeiro + segundo;
      case '-':
        return primeiro - segundo;
      case '×':
        return primeiro * segundo;
      case '÷':
        return segundo !== 0 ? primeiro / segundo : 0;
      default:
        return segundo;
    }
  };

  const calcularResultado = () => {
    const valorAtual = parseFloat(tela);
    if (valorAnterior !== null && operacao) {
      const resultado = calcular(valorAnterior, valorAtual, operacao);
      setTela(String(resultado));
      setValorAnterior(null);
      setOperacao(null);
      setAguardandoNovoValor(true);
    }
  };

  const limpar = () => {
    setTela('0');
    setValorAnterior(null);
    setOperacao(null);
    setAguardandoNovoValor(false);
  };

  const inserirDecimal = () => {
    if (aguardandoNovoValor) {
      setTela('0.');
      setAguardandoNovoValor(false);
    } else if (!tela.includes('.')) {
      setTela(tela + '.');
    }
  };

  const Botao = ({ aoPressionar, titulo, cor = '#333', corTexto = 'white', flex = 1 }) => (
    <TouchableOpacity
      onPress={aoPressionar}
      style={[estilos.botao, { backgroundColor: cor, flex }]}
      activeOpacity={0.7}
    >
      <Text style={[estilos.textoBotao, { color: corTexto }]}>{titulo}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={estilos.container}>
      {/* Visor */}
      <View style={estilos.visor}>
        <Text style={estilos.textoVisor}>
          {tela.length > 10 ? parseFloat(tela).toExponential(3) : tela}
        </Text>
      </View>

      {/* Botões */}
      <View style={estilos.containerBotoes}>
        {/* Linha 1 */}
        <View style={estilos.linha}>
          <Botao titulo="Limpar" cor="#A6A6A6" corTexto="black" aoPressionar={limpar} />

        </View>

        {/* Linha 2 */}
        <View style={estilos.linha}>
          <Botao titulo="7" aoPressionar={() => inserirNumero(7)} />
          <Botao titulo="8" aoPressionar={() => inserirNumero(8)} />
          <Botao titulo="9" aoPressionar={() => inserirNumero(9)} />
          <Botao titulo="×" cor="#FF9500" aoPressionar={() => inserirOperacao('×')} />
        </View>

        {/* Linha 3 */}
        <View style={estilos.linha}>
          <Botao titulo="4" aoPressionar={() => inserirNumero(4)} />
          <Botao titulo="5" aoPressionar={() => inserirNumero(5)} />
          <Botao titulo="6" aoPressionar={() => inserirNumero(6)} />
          <Botao titulo="−" cor="#FF9500" aoPressionar={() => inserirOperacao('-')} />
        </View>

        {/* Linha 4 */}
        <View style={estilos.linha}>
          <Botao titulo="1" aoPressionar={() => inserirNumero(1)} />
          <Botao titulo="2" aoPressionar={() => inserirNumero(2)} />
          <Botao titulo="3" aoPressionar={() => inserirNumero(3)} />
          <Botao titulo="+" cor="#FF9500" aoPressionar={() => inserirOperacao('+')} />
        </View>

        {/* Linha 5 */}
        <View style={estilos.linha}>
          <Botao titulo="0" flex={2} aoPressionar={() => inserirNumero(0)} />
          <Botao titulo="," aoPressionar={inserirDecimal} />
          <Botao titulo="=" cor="#FF9500" aoPressionar={calcularResultado} />
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
    justifyContent: 'flex-end',
  },
  visor: {
    height: 120,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    padding: 20,
    backgroundColor: '#000',
  },
  textoVisor: {
    color: 'white',
    fontSize: 48,
    fontWeight: '200',
  },
  containerBotoes: {
    marginTop: 20,
  },
  linha: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  botao: {
    marginHorizontal: 4,
    borderRadius: 50,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotao: {
    fontSize: 28,
    fontWeight: '300',
  },
});