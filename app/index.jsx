import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Image source={require('./Imagem foco.png')}/>
      <View style={styles.actions}>
        <Text style={styles.timer}>
          25:00
        </Text>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            Começar
          </Text>
        </Pressable>
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Projeto nao sei oq nao sei oq la
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor:"#021123",
    gap:40,

  },
  actions:{
    paddingHorizontal: 24,
    paddingVertical: 24,
    backgroundColor:'#14448080',
    width: '80%',
    borderRadius: 32,
    borderWidth: 2,
    borderColor:'#144480',
    gap: 32,

  },
  timer:{
    fontSize: 54,
    color:'#FFF',
    textAlign:'center',
    fontWeight:'bold',
  },
  button:{
    backgroundColor:'#b872ff',
    borderRadius:32,
    padding: 8,
  },
  buttonText:{
    textAlign:'center',
    color:'#021123',
    fontSize: 18,
  },
  footer:{
    width:'80%'
  },
  footerText:{
    color:'#98a0a8',
    textAlign:'center',
    fontSize: 12.5,
  }
});