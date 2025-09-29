import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';

export default function App() {
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [resultado, setResultado] = useState(null);

  function calcularIMC() {
    if (peso && altura) {
      let imc = parseFloat(peso) / (parseFloat(altura) * parseFloat(altura));
      setResultado(imc.toFixed(2));
    }
  }

  return (
    <View style={styles.app}>
      <Text style={styles.titulo}>Calcule seu IMC</Text>

      <View>
        <TextInput
          style={styles.input}
          placeholder="Digite seu peso"
          keyboardType="numeric"
          value={peso}
          onChangeText={setPeso}
        />
      </View>

      <View>
        <TextInput
          style={styles.input}
          placeholder="Digite sua altura"
          keyboardType="numeric"
          value={altura}
          onChangeText={setAltura}
        />
      </View>

      <View>
        <Pressable
          style={({ pressed }) => [
            styles.btn,
            pressed && { opacity: 0.8, backgroundColor: "#8a2f2e" }
          ]}
          onPress={calcularIMC}
        >
          <Text style={styles.textoBtn}>Clique aqui</Text>
        </Pressable>
      </View>

      {resultado && (
        <View>
          <Text style={{ fontSize: 40 }}>Resultado: {resultado}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ecf0f1',
    padding: 8,
  },
  titulo: {
    fontSize: 34,
    color: '#f7a29e',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: 300,
    borderColor: 'black',
    borderWidth: 2,
    height: 50,
    fontSize: 20,
    marginBottom: 20,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  btn: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f7a29e',
    height: 50,
    width: 140,
    borderRadius: 8,
    marginTop: 20,
  },
  textoBtn: {
    color: '#8a2f2e',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
