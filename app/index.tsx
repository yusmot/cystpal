import { Text, View, Dimensions } from 'react-native';
import React from 'react';
import Onboarding from "react-native-onboarding-swiper";
import { useRouter } from 'expo-router';
import { OnboardingData } from '@/src/Data/OnboardingData';
import Lottie from "lottie-react-native";

const{width} = Dimensions.get('window')

const index = () => {
  const router = useRouter();
  const handleDone = () => {
      router.replace("/(ftue)/signup")
  }

  return (
    <View style={{flex: 1}}>
      <Onboarding
        onDone={handleDone}
        onSkip={handleDone}
        pages ={
        OnboardingData.map((item) => ({
          backgroundColor: item.backgroundColor,
          title: item.title,
          subtitle: item.subtitle,
          image: (
            <View style={{width:width*0.7, height:width*0.7}}>
              <Lottie source={item.lottie} autoPlay loop 
              style={{width:'100%', height:'100%'}}
              />
            </View>
          )
        }))
      }
      />      
    </View>
  )
}

export default index