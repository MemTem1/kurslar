import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { useState } from 'react';
import CourseInput from './component/CourseInput';

export default function App() {
  const [modalIsVisible, setModalIsVisible] = useState(false)
  const [courses, setCourses] = useState([])
  const startModal = () => {
    setModalIsVisible(true)

  }
  const endModal = () => {
    setModalIsVisible(false)

  }

  const addCourse = (courseTitle) => {
    console.log(courseTitle)
    setCourses((curresntCourses) => [
      ...curresntCourses,
      {
        text: courseTitle,
        id: Math.random().toString()
      }
    ])
    endModal()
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

      </View >

      <CourseInput visible={modalIsVisible} onAddCourse={addCourse} onCancel={endModal} />

      <View style={styles.coursesList}>

        <FlatList
          style={{ width: "100%", }}
          data={courses}
          renderItem={({ item }) => (
            <View style={{ marginBottom: 10, alignItems: "center" }}>
              <Text style={styles.button1} >{item.text}</Text>
            </View>
          )}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(22, 22, 22, 0.85)", // koyu arka plan
    alignItems: "center",
  },
  button: {
    width: "80%",
    backgroundColor: "#2C2F36", // sarı ton (altın rengi)
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    alignItems: "center",
    marginTop: 50,
    borderWidth: 1,
    borderColor: "yellow"
  },
  button1: {
    width: "80%",
    backgroundColor: "#FFCC33", // Logo sarısı
    color: "#1C1E23", // Koyu metin
    fontWeight: "bold",
    fontSize: 16,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginRight: 10,
    textAlign: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonText: {
    color: "#fff", // koyu zemin üzerinde okunaklı yazı
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  coursesList: {

    flex: 1,
    backgroundColor: "#1C1E23", // Koyu arka plan
    paddingVertical: 20,
    paddingLeft: 10,
  },
});
