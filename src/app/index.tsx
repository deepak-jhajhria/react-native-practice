import { Link, useRouter } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  const router = useRouter()
  return (
    <View>
      <Text>Index Screen</Text>
      <Link href="/second" push asChild>
        <Button title="Push to second"></Button>
      </Link>
      <Link href={{ pathname: "/second", params: { name: "Deepak" } }} push asChild>
        <Button title="greet First on /second page"></Button>
      </Link>
      <Button title="greet Second /second page" onPress={() => {
        router.push({
          pathname: '/second',
          params: { name: "Mary" }
        })
      }}></Button>

      <Link href="/products/shoes/123" push asChild>
        <Button title="Product Page"></Button>
      </Link>

      <Link href="/items/1" push asChild>
        <Button title="Push to /items/1"></Button>
      </Link>

      <Button title="Push to items 2" onPress={() => {
        router.push({
          pathname: '/items/2',
          params: { id: "2" }
        })
      }}></Button>

    </View>
  );
}
