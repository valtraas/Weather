import AsyncStorage from '@react-native-async-storage/async-storage'

export const storeData = async (key: any, value: any) => {
    try {
        await AsyncStorage.setItem(key, value);
    } catch (err) {
        console.error('ERROR : ', err)
    }
}

export const getData = async (key: any) => {
    try {
        const value = await AsyncStorage.getItem(key);
        return value;
    } catch (err) {
        console.error('ERROR : ', err)
    }
}