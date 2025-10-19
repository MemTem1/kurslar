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

      <ScrollView style={styles.coursesList}>

        <FlatList
          nestedScrollEnabled={false}
          style={{ width: "100%" }}
          data={courses}
          renderItem={({ item }) => (

            < View style={styles.button1}>
              <Text >{item.text}</Text>
            </>
          )}
        />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    backgroundColor: "#2C2F36", // sarı ton (altın rengi)
    paddingVertical: 18,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    alignItems: "center",
    marginTop: 20,
    borderWidth: 1,
    borderColor: "yellow"
  },
  buttonText: {
    color: "#fff", // koyu zemin üzerinde okunaklı yazı
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  coursesList: {
    padding: 15,
    width: "100%",
    backgroundColor: "rgba(22, 22, 22, 0.85)", // koyu arka plan

  }
});
