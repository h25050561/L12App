import datasource from "./Data";
import {View, TextInput, Button, Text, Alert} from "react-native";
import {Picker} from '@react-native-picker/picker'
import React from "react";

const Edit = ({ navigation, route }) => {
    const [value, setValue] = React.useState(route.params.name);
    const [number, setNumber] = React.useState(route.params.num);
    const [colorType, setColorType] = React.useState(route.params.type);

    return (
        <View style={{marginTop:40}}>
            <Text>Name:</Text>
            <TextInput label={'Name: '} value={value} style={{borderWidth: 1}} onChangeText={(text) => setValue(text)}/>
            <Text>Id:</Text>
            <TextInput maxLength={3} label={'Id: '} value={number} style={{borderWidth: 1}} onChangeText={(text) => setNumber(text)}/>
            <Text>Set Type:</Text>
            <View style={{margin:10, flexDirection:'row'}}>
                <Button title={'Save'} onPress={() => {
                    let item = {name: value, num: number};
                    let indexNum = 1;
                    if (colorType === 'Psychic') {
                        indexNum = 0;
                    }
                    datasource[indexNum].data[route.params.index].name = item.name;
                    datasource[indexNum].data[route.params.index].num = item.num;
                    navigation.navigate("CardList");
                }} />
                <Button title={'Delete'} onPress={() => {
                    let item = {name: value, num: number};
                    let indexNum = 1;
                    if (colorType === 'Psychic') {
                        indexNum = 0;
                    }
                    Alert.alert("Are you sure?", '', [
                        {text: "Yes, Delete", onPress: () => {
                                datasource[indexNum].data.splice(route.params.index, 1);
                                navigation.navigate("CardList");
                            }},
                        {text: "No"}
                    ])
                }}/>
            </View>
        </View>
    )
}

export default Edit;