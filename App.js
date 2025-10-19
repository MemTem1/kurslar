import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import CourseInput from './component/CourseInput';

export default function App() {
  const [modalIsVisible, setModalIsVisible] = useState(false)
  const startModal = () => {
    setModalIsVisible(true)

  }
  return (
    <>
      <StatusBar style="light" />
      <View style={styles.container}>
        <TouchableOpacity
          onPress={startModal}
          style={styles.button}
          activeOpacity={0.5}>

          <Text style={styles.buttonText}>Kurs Ekle Alanı</Text>
        </TouchableOpacity>
        <CourseInput visible={modalIsVisible} />

      </View >
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8eaeaff',
    alignItems: 'center',
    padding: 20,
  },
  button: {
    marginTop: 50,
    width: "80%", // ekranın %80’i
    backgroundColor: "#6C63FF", // şık bir mor ton (modern ve profesyonel)
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5, // Android gölge efekti
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
