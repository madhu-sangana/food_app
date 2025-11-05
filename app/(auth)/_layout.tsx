import { images } from '@/constants'
import useAuthStore from '@/store/auth.store'
import { Redirect, Slot } from 'expo-router'
import React from 'react'
import { Dimensions, Image, ImageBackground, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native'

const AuthLayout = () => {
    const { isAuthenticated } = useAuthStore();
    if (isAuthenticated) return <Redirect href="/" />
    // useEffect(() => {
    //     async function fetch() {
    //         const user = await getCurrentuser();
    //         (user);
    //     }
    //     fetch();
    // }, [])
    return (
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
            <ScrollView className='h-full bg-white' keyboardShouldPersistTaps="handled">
                <View className='w-full relative' style={{ height: Dimensions.get("screen").height / 2.25 }}>
                    <ImageBackground source={images.loginGraphic} className='size-full rounded-b-lg' resizeMode="stretch" />
                    <Image source={images.logo} className='self-center size-48 absolute -bottom-16 z-10' />
                </View>

                <Slot />
            </ScrollView>

        </KeyboardAvoidingView>


    )
}

export default AuthLayout;