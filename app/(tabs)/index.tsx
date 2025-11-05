import CartButton from "@/components/CartButton";
import { images, offers } from "@/constants";
import useAuthStore from "@/store/auth.store";
import cn from "clsx";
import { FlatList, Image, Pressable, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  const { user, isAuthenticated } = useAuthStore();
  console.log(user, isAuthenticated);
  return (
    <SafeAreaView className="flex-1 bg-white">
      <FlatList
        data={offers}
        renderItem={({ item, index }) => {
          const isEven: boolean = index % 2 === 0;
          return (
            <View >
              <Pressable className={cn("offer-card", isEven ? "flex-row-reverse" : "flex-row")}
                style={{ backgroundColor: item.color }}
                android_ripple={{ color: "#fffff22" }}
              >
                {({ pressed }) => (
                  <>
                    <View className={"h-full w-1/2"}>
                      <Image className={"size-full"} source={item.image} resizeMode="contain" />
                    </View>
                    <View className={cn("offer-card_info", isEven ? "pl-10" : "pr-10")}>
                      <Text className="h1-bold text-white leading-tight max-w-[150]">
                        {item.title}
                      </Text>
                      <Image
                        source={images.arrowRight}
                        className="size-10"
                        resizeMode="contain"
                        tintColor={"#ffffff"}
                      />
                    </View>
                  </>
                )}
              </Pressable>
            </View>)
        }}
        contentContainerClassName="pb-28 px-5"
        ListHeaderComponent={() => (<View className="flex-row flex-between w-full my-5 px-5">

          <View className="flex-start">
            <Text className="small-bold text-primary ">DELIVER TO</Text>
            <TouchableOpacity className="flex-center flex-row gap-x-1 mt-0.5">
              <Text className="paragraph-bold text-dark-100">Vinjamur</Text>
              <Image source={images.arrowDown} className="size-3" resizeMode="contain" />
            </TouchableOpacity>
          </View>
          <CartButton />
        </View>)}
      />
    </SafeAreaView>
  );
}
