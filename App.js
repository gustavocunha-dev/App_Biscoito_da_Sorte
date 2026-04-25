import React, { useState } from 'react';
import { Image, Text, View, TouchableOpacity } from 'react-native';
import { estilos } from './src/styleSheet/estilos';

function App() {
  let ArrayFrases = [
    'Siga as boas pessoas e aprenda com elas',
    'O bom-senso vale mais do que muito conhecimento',
    'O riso é a maior distância entre duas pessoas',
    'Deixe de lado as preocupações e seja feliz',
    'Realize o óbvio, pense no improvável e conquiste o impossível',
    'Acredite em milagres, mas não dependa deles',
    'A maior barreira para o sucesso é o medo do fracasso'
  ];

  const [textoBotao, setTextoBotao] = useState('Quebrar Biscoito...');
  const [frase, setFrase] = useState('');
  const [imgBiscoito, setImgBiscoito] = useState(
    require('./img/BS02_biscoito.png')
  );

  function alteraStatusBiscoito() {
    let numeroAleatorio = Math.floor(Math.random() * ArrayFrases.length);

    setFrase('"' + ArrayFrases[numeroAleatorio] + '"');
    setTextoBotao('Quebrar novamente');
    setImgBiscoito(require('./img/BS01_biscoitoAberto.png'));
  }

  return (
    <View style={estilos.areaFundo}>
      <View style={estilos.areaTitulo}>
        <Text style={estilos.titulo}>App Biscoito da Sorte</Text>
      </View>

      <View style={estilos.areaImg}>
        <Image source={imgBiscoito} style={estilos.img} />
      </View>

      <Text style={estilos.textoFrase}>{frase}</Text>

      <TouchableOpacity style={estilos.botao} onPress={alteraStatusBiscoito}>
        <View style={estilos.areaBotao}>
          <Image
            source={require('./img/BS03_Btn_icone_01.png')}
            style={{ width: 40, height: 40, marginRight: 10 }}
          />
          <Text style={estilos.textoBotao}>{textoBotao}</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

export default App;