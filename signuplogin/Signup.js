import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';


export default function SignUp({ navigation }) {


  const handleSignUp = () => {
    navigation.navigate("Login");
  };


  return (
    <View style={styles.container}>
   
      <Text style={styles.title}>Create Account</Text>
      <View style={styles.card}>
        <TextInput placeholder="Full Name" placeholderTextColor="#94a3b8" style={styles.input} />
        <TextInput placeholder="Email" placeholderTextColor="#94a3b8" style={styles.input} />
        <TextInput placeholder="Password" placeholderTextColor="#94a3b8" secureTextEntry style={styles.input} />


        <TouchableOpacity style={styles.button} onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign Up</Text>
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
    fontSize: 24,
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
    backgroundColor: '#3b82f6',
    padding: 12,
    borderRadius: 10,
    marginTop: 10
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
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


