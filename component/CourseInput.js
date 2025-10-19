import { StyleSheet, Text, View, Modal, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

export default function CourseInput({ visible, onAddCourse, onCancel }) {
    const [endteredCourseText, setendteredCourseText] = useState("")
    const AddCourseHandler = () => {
        onAddCourse(endteredCourseText)
        setendteredCourseText("")
    }
    const courseInputHendler = (enteredText) => {
        setendteredCourseText(enteredText)


    }
    return (
        <View>
            <Modal
                animationType="slide"
                visible={visible} >
                <View style={styles.centeredView}>
                    <Image source={require('../assets/img/2.png')} style={styles.image} />
                    <TextInput
                        style={styles.textInput}
                        placeholder='yeni kurs ekle'
                        placeholderTextColor={"yellow"}
                        value={endteredCourseText}
                        onChangeText={courseInputHendler}
                    />
                    <View style={styles.modalView}>
                        <TouchableOpacity
                            onPress={AddCourseHandler}
                            activeOpacity={0.5}
                            style={styles.button}>

                            <Text style={styles.buttonText}>Ekle</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            activeOpacity={0.5}
                            style={styles.cancelButton}
                            onPress={onCancel}>

                            <Text style={styles.cancelButtonText}>İptal Et</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0, 0, 0, 0.85)", // karartılmış arka plan
    },
    modalView: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 20,
        width: "70%",
    },
    // Görsel (Image) için küçük stil önerisi (isteğe bağlı)
    image: {
        width: 120,
        height: 120,
        marginBottom: 20,
        borderRadius: 60,
    },
    textInput: {
        backgroundColor: "#2C2F36",
        color: "#fff",
        width: "80%",
        padding: 12,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#FFD700",
        textAlign: "center",
        fontSize: 16,
        marginTop: 10,
    },
    button: {
        backgroundColor: "#FFD700",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 4,
        width: 100,
    },
    buttonText: {
        color: "#1C1F26",
        fontWeight: "bold",
        fontSize: 16,
        textAlign: "center"
    },
    cancelButton: {
        backgroundColor: "#2C2F36",
        borderWidth: 1,
        borderColor: "#FFD700",
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 12,
        width: 100,

    },
    cancelButtonText: {
        color: "#FFD700",
        fontWeight: "bold",
        fontSize: 16,
        textAlign: "center"
    },
});
