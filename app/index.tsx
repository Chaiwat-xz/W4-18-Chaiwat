import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage"

export default function Home(){
    const [value, setValue] = useState("")
    const [animalName, setAnimalName] =useState("")
    // โหลด เมื่อเปิดแอพ
    useEffect(() => {
        loadAnimal()
    }, [])
    // บันทึก
    async function saveAnimal(){
        await AsyncStorage.setItem("animal", value)
        setAnimalName(value)
        setValue("")
    }
    // โหลด
    async function loadAnimal(){
        const a = await AsyncStorage.getItem("animal")
        // setAnimalName(a!.toString())
        if(a == ""){
            setAnimalName(No)
        }else{
            setAnimalName(a!)
        }
    }
    // ลบ
    async function removeAnimal(){
        await AsyncStorage.removeItem("animal")
        setAnimalName("")
    }

    return(
        <View style={myStyle.container}>

            <Text style={{ fontSize: 20 }} >
                Animal : 
            </Text>

            <Text style={{ marginTop: 5, fontSize: 18 }} >
                {animalName}
            </Text>

            <TextInput style={myStyle.input} value={value} onChangeText={setValue} />

            <TouchableOpacity style={myStyle.button} onPress={saveAnimal}>
                <Text style={{ color: "white" }} >Done</Text>
            </TouchableOpacity>

            <TouchableOpacity style={myStyle.button} onPress={removeAnimal}>
                <Text style={{ color: "white" }} >Remove</Text>
            </TouchableOpacity>

        </View>
    )
}

const myStyle = StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: "center",
        alignItems:"center"
    },
    input:{
        borderWidth:1,
        width:"50%",
        marginTop:10,
        padding:5,
        borderRadius:5,
        textAlign:"center"
    },
    button:{
        marginTop: 10,
        backgroundColor: "pink",
        padding: 8,
        borderRadius: 5,
    },
    
})