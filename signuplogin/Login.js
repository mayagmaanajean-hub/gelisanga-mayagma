import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';


export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  const handleLogin = () => {
    if (
      email === "gelisangamayagma@gmail.com" &&
      password === "12345"
    ) {
      navigation.navigate("Main");
    } else {
      alert("Wrong credentials");
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>


      <View style={styles.card}>
        <TextInput placeholder="Email" placeholderTextColor="#94a3b8" style={styles.input} onChangeText={setEmail} />
        <TextInput placeholder="Password" placeholderTextColor="#94a3b8" secureTextEntry style={styles.input} onChangeText={setPassword} />


        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>


        {/* RED HINT */}
        <Text style={styles.hint}>
          Hint: GelisangaMayagma / 12345
        </Text>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    color: '#fff',
    fontSize: 26,
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: 'bold'
  },
  card: {
    backgroundColor: '#0f172a',
    padding: 20,
    borderRadius: 15
  },
  input: {
    backgroundColor: '#1e293b',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    color: '#fff'
  },
  button: {
    backgroundColor: '#38bdf8',
    padding: 12,
    borderRadius: 10
  },
  buttonText: {
    textAlign: 'center',
    color: '#000',
    fontWeight: 'bold'
  },
  hint: {
    marginTop: 15,
    textAlign: 'center',
    color: 'red',   // ✅ FULL RED
    fontSize: 13,
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
    paddingTop: 10,
    fontWeight: 'bold'
  }
});
