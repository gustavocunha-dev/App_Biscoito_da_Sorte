import { StyleSheet } from 'react-native';

export const estilos = StyleSheet.create({
  areaFundo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF'
  },

  areaTitulo: {
    marginBottom: 20
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold'
  },

  areaImg: {
    marginBottom: 20
  },

  img: {
    width: 250,
    height: 250
  },

  textoFrase: {
    fontSize: 18,
    color: '#dd7b22',
    margin: 20,
    textAlign: 'center',
    fontStyle: 'italic'
  },

  botao: {
    width: 230,
    height: 50,
    borderWidth: 2,
    borderColor: '#dd7b22',
    borderRadius: 25
  },

  areaBotao: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50
  },

  textoBotao: {
    fontSize: 18,
    color: '#dd7b22',
    fontWeight: 'bold'
  }
});