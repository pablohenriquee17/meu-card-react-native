import { StyleSheet, Text, View } from 'react-native';
import { Card } from 'react-native-paper';
import Cria from './components/Cria'
import Botao from './components/Botao';


export default function App() {
  return (
    <View style={styles.container}>
      <Card style = {styles.card}>
        <Card.Content style = {styles.conteudo}>
          <Cria/>
        
          <Text style = {styles.titulo}>Pablo Henrique  </Text>
           <Text style = {styles.descricao}>Profissional de T.I</Text>
          <Botao title = "GitHub" url = "https://github.com/pablohenriquee17"/>
          <Botao title = "Instagram" url = "https://www.instagram.com/pablinhohs"/>
          <Botao title = "LinkedIn" url = "https://www.linkedin.com/in/pablohenrique7/
"/>
        </Card.Content>
      </Card>
    </View>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: "#bae6fd", // azul bebê mais vivo
    padding:5
  },

  card: {
    alignItems: "center",
    backgroundColor: "white",
    padding: 0
  },

  conteudo: {
    alignItems: "center",
    width: "100%",
    padding: 0
  },

  titulo: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: "bold",
    color: "#bae6fd",
    marginVertical: 10
  },
  
  descricao: {
    marginBottom: 15,
    color: "black",
    
  

  }

  
});
