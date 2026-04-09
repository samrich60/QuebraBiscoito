import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [frase, setFrase] = useState("");
  const [bloqueado, setBloqueado] = useState(false);
  const [tempoRestante, setTempoRestante] = useState("");
  const [quebrado, setQuebrado] = useState(false);

  const frases = [
    "Grandes oportunidades estão a caminho.",
    "A persistência leva ao sucesso.",
    "Você terá um dia incrível.",
    "Boas notícias virão em breve.",
    "Seu esforço será recompensado.",
    "Algo inesperado vai te surpreender.",
    "Confie no seu potencial.",
    "Hoje é um ótimo dia para começar algo novo."
  ];

  const verificarTempo = async () => {
    const ultimo = await AsyncStorage.getItem("ultimo_biscoito");

    if (ultimo) {
      const agora = new Date().getTime();
      const diferenca = agora - parseInt(ultimo);
      const seisHoras = 6 * 60 * 60 * 1000;

      if (diferenca < seisHoras) {
        setBloqueado(true);
        setQuebrado(true);

        const restante = seisHoras - diferenca;
        const horas = Math.floor(restante / (1000 * 60 * 60));
        const minutos = Math.floor((restante % (1000 * 60 * 60)) / (1000 * 60));

        setTempoRestante(`${horas}h ${minutos}m`);
      } else {
        setBloqueado(false);
        setTempoRestante("");
        setQuebrado(false);
      }
    }
  };

  useEffect(() => {
    verificarTempo();
  }, []);

  const quebrarBiscoito = async () => {
    const indice = Math.floor(Math.random() * frases.length);
    setFrase(frases[indice]);
    setQuebrado(true);

    const agora = new Date().getTime();
    await AsyncStorage.setItem("ultimo_biscoito", agora.toString());

    verificarTempo();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🍪 Quebra Biscoito</Text>

      <Image
        source={
          quebrado
            ? require("../assets/biscoito_quebrado.png")
            : require("../assets/biscoito.png")
        }
        style={styles.imagem}
      />

      {frase !== "" && <Text style={styles.frase}>{frase}</Text>}

      <TouchableOpacity
        style={[styles.botao, bloqueado && styles.botaoDesabilitado]}
        onPress={quebrarBiscoito}
        disabled={bloqueado}
      >
        <Text style={styles.textoBotao}>
          {bloqueado ? "Aguarde..." : "Quebrar Biscoito"}
        </Text>
      </TouchableOpacity>

      {bloqueado && (
        <Text style={styles.tempo}>
          Tente novamente em {tempoRestante}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },
  titulo: {
    fontSize: 28,
    color: "#fff",
    marginBottom: 30
  },
  imagem: {
    width: 200,
    height: 200,
    marginBottom: 20
  },
  frase: {
    fontSize: 18,
    color: "#ddd",
    textAlign: "center",
    marginBottom: 30
  },
  botao: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10
  },
  botaoDesabilitado: {
    backgroundColor: "#555"
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16
  },
  tempo: {
    color: "#aaa",
    marginTop: 20
  }
});