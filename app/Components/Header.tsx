import { View, Text, Image } from 'react-native'
import React from 'react'
import dayjs from 'dayjs'
const Header = ({ data }: any) => {
  console.log(data.location)
  const date = new Date(data?.location.localtime_epoch * 1000)
  const formatted = new Intl.DateTimeFormat('en-US',{
    hour : "numeric",
    minute:"2-digit",
    hour12: true
  }).format(date)
  console.log(formatted)
  return (
    <View className='bg-blue-500 p-14 flex-1'>
      <View className='flex-col items-center  gap-3'>
        <Text className='text-2xl text-white'>{dayjs(data?.location.localtime).format("dddd, DD MMM YYYY")}</Text>
        <Text className='text-3xl text-white'>11.28 pm</Text>
        <Text className='text-2xl text-white'>{data?.location.region}</Text>
      </View>
      <View className='flex-col items-center gap-5 my-20'>
        <Image source={{ uri: `https:${data?.current.condition.icon}` }} className='w-44 h-44' />
        <Text className='text-5xl text-white font-thin'>10°C</Text>
      </View>
      <View className='flex-row justify-center items-center space-y-5'>
        <View className='bg-gray-500/95 p-3 rounded-md backdrop-blur-lg'>
          <Image source={{ uri: 'https://picsum.photos/200/300' }} className='w-20 h-20' />
          <Text className='text-white font-semibold text-center'>10pm</Text>
        </View>
      </View>
    </View>
  )
}

export default Header