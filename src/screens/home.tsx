import React from "react"
import { useState } from "react"
import { View, StyleSheet, Text, TextInput, Image, TouchableOpacity } from "react-native"
import api from "@/api/api"

export default function HomeScreenPrincipal() {
    const [id, setId] = useState('0')
    const [data, setData] = useState([])
    const [exibirDetalher, setExibirDetalhes] = useState(false)
    const [semPersonagem, setsemPersonagem] = useState('')


    const buscarApi = async (idPersongaem: any) => {
        await api.get(idPersongaem).then((resp) => {
            setData(resp.data)
            // console.log(data.image)
            setsemPersonagem("")
            setExibirDetalhes(true)
        }).catch((err) => {
            setsemPersonagem("Personagem não encontrado")
            setExibirDetalhes(false)
        })
    }

    return (
        <View style={styles.container}>
            <Text style={ { marginBottom: 10, fontWeight: 'bold', fontSize: 20 }}> Buscador de personagem </Text>
            <TextInput
                style={styles.textInput}
                placeholder="Digite o id de um personagem"
                onChangeText={setId}
            />

            <TouchableOpacity style={styles.btn} onPress={ () => {buscarApi(id) }}>
                <Text style={ { color: '#fff', fontWeight: 'bold', textAlign: 'center' }}> Buscar personagem </Text>
            </TouchableOpacity>

            {exibirDetalher ? (
                <View style={{ marginTop: 20 }}>
                    <Image
                    source={{ uri: data.image }}
                    style={{
                        height: 200,
                        width: 200,
                    }}
                    resizeMode="contain"
                    />
                    <Text> Nome: { data.name } </Text>
                    <Text> Status: { data.status } </Text>
                    <Text> Espécie: { data.species } </Text>
                </View>
            ) : (<> </>)}

            <Text style={ {color: 'red', fontSize: 20, fontWeight: 'bold' } }> {semPersonagem} </Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    textInput: {
        padding: 10,
        width: 280,
        borderWidth: 1,
        borderRadius: 8
    },
    btn: {
        padding: 10,
        width: 180,
        borderWidth: 1,
        borderRadius: 8,
        backgroundColor: "blue",
        marginTop: 10,
        
    }
})