import { View, Text, ImageBackground, FlatList, TextInput } from 'react-native'
import firebase from '../../Config';
import { useEffect, useState } from 'react';
const database = firebase.database();
const ref_all_account = database.ref().child("Accounts");

export default function List() {
    const [data, setData] = useState([]);
    useEffect(() => {
        ref_all_account.on("value", (snapshot) => {
            var d = [];
            snapshot.forEach((one_account) => {
                d.push(one_account.val());
            })
            setData(d);
        });
        return () => {
            ref_all_account.off();
        }
    }, [])


    return (
        <ImageBackground
            source={require("../../assets/background.png")}
        >
            <Text
                style={{
                    fontSize: 30,
                    marginTop: 20,
                }}
            >List</Text>
            <TextInput
                style={{
                    backgroundColor: "#e004",
                    width: "95%"
                }}
            >
                Recherche
            </TextInput>

            <FlatList
                data={data}
                renderItem={({ item }) => {
                    return (
                        <View>
                            <Text>{item.name}</Text>
                            <Text>{item.phone}</Text>
                        </View>
                    );
                }}
                style={{ backgroundColor: "#fff", width: "100%" }}
            > </FlatList>
        </ImageBackground >
    )
}