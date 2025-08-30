import { StatusBar } from 'expo-status-bar'; // controla o status do sistema
import { useState } from 'react'; //permite que o componente funcional mantenha o estado
import { StyleSheet, Text, TextInput, View, Button, Alert } from 'react-native'; //importa os componentes da biblioteca React-native
//Importa os recursos e bibliotecas que serão usados e hooks

export default function App() {
  const [numeroSecreto, setNumeroSecreto] = useState(gerarNumeroAleatorio()); //variavel recebe uma função que gera um número aleatório 
  const [palpite, setPalpite] = useState(''); // armazena o que vai ser o número checado no teste
  const [mensagem, setMensagem] = useState('');//mostra o resultado do teste

  function gerarNumeroAleatorio() {
    return Math.floor(Math.random() * 100) + 1;
  } //função gera um numero aleatório do 0 até o 100, o +1 define que o numero não pode ser zero e tem que ser um número inteiro

  function verificarPalpite() {
    const  numero = parseInt(palpite);// converte a string do palpite em um número inteiro e atribui para a variavel numero

    if(isNaN(numero)) {
    Alert.alert("Por favor, digite um número válido");
    return
    }
    if (numero < numeroSecreto) {
      setMensagem('Número muito baixo');
      setPalpite('');
    }else if (numero > numeroSecreto){
      setMensagem('Número muito alto');
      setPalpite('');
    }else {
      setMensagem('Acertou!!');
      setNumeroSecreto(gerarNumeroAleatorio());
      setPalpite('');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adivinhe o número de 1 a 100</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Digite seu palpite"
        value={palpite}
        onChangeText={setPalpite}
      />

      <Button title="Verificar" onPress={verificarPalpite}/>
      {mensagem !== ' ' && (
        <Text style={styles.feedback}>{mensagem} </Text>
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  title: {
    fontSize: 24,
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    width:'80%',
    padding: 10,
    marginBottom: 10,
    fontSize: 18,
    borderRadius: 8,
  },

  feedback: {
    marginTop: 20,
    

  }
});
