import react from 'react';
import datasource from "./Data";
import {View, TextInput, Button, Text} from "react-native";
import {Picker} from '@react-native-picker/picker'
import React from "react";

const Add = ({ navigation }) => {
    const [value, setValue] = React.useState('');
    const [number, setNumber] = React.useState(0);
    const [colorType, setColorType] = React.useState('Psychic');

    return (
        <View style={{marginTop:40}}>
            <Text>Name:</Text>
            <TextInput label={'Name: '} style={{borderWidth: 1}} onChangeText={(text) => setValue(text)}/>
            <Text>Id:</Text>
            <TextInput maxLength={3} label={'Id: '} style={{borderWidth: 1}} onChangeText={(text) => setNumber(text)}/>
            <Text>Set Type:</Text>
            <Picker value={colorType} onValueChange={(value) => setColorType(value)} >
                <Picker.Item label={"Psychic"} value={"Psychic"} />
                <Picker.Item label={"Colorless"} value={"Colorless"} />
            </Picker>
            <Button title='Add Letter' onPress={() => {
                let item = {name: value, num: number};
                let indexNum = 1;
                if (colorType === 'Psychic') {
                    indexNum = 0;
                }
                datasource[indexNum].data.push(item);
                navigation.navigate("CardList");

            }}/>
        </View>
    )
}

export default Add;