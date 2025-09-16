import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalendarDaysIcon, MagnifyingGlassIcon, MapPinIcon } from "react-native-heroicons/outline"
import debounce from 'lodash.debounce'
import { foreCastEndpoint, locationsEndpoint } from "./Config/Weather";
import { weatherImage } from "./Constants";
import { getData, storeData } from "./Utils/AsyncStorage";
export default function Index() {
  const [showSearch, setShowSearch] = useState(false)
  const [locations, setLocations] = useState<any[]>([])
  const [weather, setWeather] = useState<any>({})
  const [loading, setLoading] = useState(true)

  const handleLocation = async (loc: { name: string; country?: string }) => {
    setLocations([])
    setShowSearch(false)
    const response = await foreCastEndpoint({ city: loc?.name, days: "3" })
    setWeather(response)
    setLoading(false)
    storeData('city', loc.name)
  }

  const handleSearch = async (value: string) => {
    if (value.length > 2) {
      const response = await locationsEndpoint({ location: value })
      setLocations(response)
      setLoading(false)
    }
  }

  const handleTextDebounce = useCallback(debounce(handleSearch, 1200), []);
  const { current, location } = weather

  useEffect(() => {
    const getWeather = async () => {
      let myCity = await getData('city');
      let cityName = 'Yogyakarta'
      if(myCity) cityName = myCity
      try {
        const response = await foreCastEndpoint(
          {
            city: cityName,
            days: '3'
          }
        )
        setWeather(response)
        setLoading(false)
      } catch (err) {
        setLoading(false)
        console.error("ERROR : ", err)
      }
    }
    getWeather()
  }, [])


  return (
    <View className="flex-1 relative">
      <Image
        blurRadius={70}
        source={require('../assets/images/bg.png')}
        className="absolute h-full w-full"
      />
      {
        loading ?
        <View className="flex-1 justify-center ">
          <ActivityIndicator size={120} color={'blue'} />
        </View>
          : (
            <SafeAreaView className="flex flex-1">
              {/* Search Bar */}
              <View className="h-[7%] mx-5 z-[70] ">
                <View
                  className={
                    showSearch ?
                      "bg-gray-500/75 rounded-full flex flex-row items-center justify-end "
                      : "flex flex-row items-center justify-end "
                  }>
                  {
                    showSearch ?
                      <TextInput
                        placeholder="Search City"
                        onChangeText={handleTextDebounce}
                        placeholderTextColor={'lightgray'}
                        className="pl-6 flex-1 h-10 text-base text-white"
                      />
                      : null
                  }
                  <TouchableOpacity className="p-3 rounded-full m-1 bg-gray-600/90" onPress={() => setShowSearch(!showSearch)}>
                    <MagnifyingGlassIcon
                      size={20}
                      color={'white'}
                    />
                  </TouchableOpacity>
                </View>
                {
                  locations.length > 0 && showSearch ?
                    <View className="bg-gray-300 w-full rounded-3xl absolute top-16">
                      {

                        locations.map((loc, index) => {
                          let showBorder = index + 1 !== locations.length;
                          let borderClass = showBorder ? 'border-b-2 border-b-gray-400' : ''
                          return (
                            <TouchableOpacity key={index}
                              className={`flex-row items-center border-0 p-3 px-4 mb-1 ${borderClass}`}
                              onPress={() => handleLocation(loc)}
                            >
                              <MapPinIcon
                                size={20}
                                color={'gray'}
                              />
                              <Text className="text-lg ml-2">{loc?.name}, {loc?.country} </Text>
                            </TouchableOpacity>
                          )
                        })
                      }
                    </View>

                    : null
                }
              </View>

              {/* ForeCast Section */}
              <View className="flex justify-around flex-1 mb-2 mx-4">

                <View className="flex-row items-end justify-center">
                  <Text className="text-white text-3xl font-bold">{location?.name},</Text>
                  <Text className="text-gray-300 text-lg font-semibold"> {location?.country}</Text>
                </View>

                <View className="flex-row justify-center">
                  <Image
                    source={weatherImage[current?.condition.text] || weatherImage["other"]}
                    className="w-52 h-52"
                  />
                </View>

                <View className="space-y-2">
                  <Text className="text-6xl text-center text-white font-bold">
                    {current?.temp_c}&#176;
                  </Text>
                  <Text className="text-center text-white text-xl tracking-widest">
                    {current?.condition.text}
                  </Text>
                </View>

                <View className="flex-row justify-between mx-4">
                  <View className="flex-row  items-center ">
                    <Image
                      source={require('../assets/icons/wind.png')}
                      className="w-6 h-6 mr-2"
                    />
                    <Text className="text-white font-semibold text=base">{current?.wind_kph} km</Text>
                  </View>
                  <View className="flex-row  items-center ">
                    <Image
                      source={require('../assets/icons/drop.png')}
                      className="w-6 h-6 mr-2"
                    />
                    <Text className="text-white font-semibold text=base">{current?.humidity} %</Text>
                  </View>
                  <View className="flex-row  items-center ">
                    <Image
                      source={require('../assets/icons/sun.png')}
                      className="w-6 h-6 mr-2"
                    />
                    <Text className="text-white font-semibold text=base">{weather?.forecast?.forecastday[0]?.astro?.sunrise}</Text>
                  </View>
                </View>
              </View>

              {/* forecast for next day */}
              <View className="mb-2 gap-5">
                <View className="flex-row items-center mx-5 gap-3">
                  <CalendarDaysIcon size={22} color={'white'} />
                  <Text className="text-white text-base">Daily Forecast</Text>
                </View>
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ paddingHorizontal: 15 }}
                >
                  {
                    weather?.forecast?.forecastday?.map((item: any, index: any) => {
                      let date = new Date(item.date);
                      let dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
                      dayName = dayName.split(',')[0]
                      return (
                        <View className="flex justify-center items-center w-24 rounded-3xl py-3 bg-gray-600/75 gap-2 mr-5" key={index}>
                          <Image
                            source={weatherImage[item?.day?.condition?.text] || weatherImage['other']}
                            className="w-11 h-11"
                          />
                          <Text className="text-white ">{dayName}</Text>
                          <Text className="text-white font-semibold text-xl">{item?.day?.avgtemp_c}&#176;</Text>
                        </View>
                      )
                    })
                  }


                </ScrollView>
              </View>

            </SafeAreaView>
          )
      }

    </View>

  );
}
