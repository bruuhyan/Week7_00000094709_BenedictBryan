import { Link, Stack } from "expo-router";
import { ScrollView, View } from "react-native";
import { Avatar, Button, Card, Text } from "react-native-paper";
import Animated, { Easing, SlideInRight } from "react-native-reanimated";
import styles from "./AppStyles";
import userData from "./data.json";

export default function UserList() {
  return (
    <>
      <Stack.Screen
        options={{
          title: "User List",
          headerTitleAlign: "center",
        }}
      />

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {userData.map((users, index) => (
          <Animated.View
            key={index}
            entering={SlideInRight.delay(index * 200)
              .duration(500)
              .easing(Easing.out(Easing.cubic))}
          >
            <Card style={styles.card}>
              <Card.Content style={styles.cardContent}>
                <Avatar.Image size={70} source={{ uri: users.photo_url }} />

                <View style={styles.textContainer}>
                  <Text variant="titleMedium" style={styles.nameText}>
                    {users.name}
                  </Text>

                  <Text variant="bodyMedium" style={styles.emailText}>
                    {users.email}
                  </Text>

                  <Link
                    href={{
                      pathname: "/profile",
                      params: {
                        userName: users.name,
                        userEmail: users.email,
                        photo: users.photo_url,
                      },
                    }}
                    asChild
                  >
                    <Button
                      mode="contained"
                      buttonColor="#cccccc"
                      textColor="#000000"
                      style={styles.button}
                    >
                      View Profile
                    </Button>
                  </Link>
                </View>
              </Card.Content>
            </Card>
          </Animated.View>
        ))}
      </ScrollView>
    </>
  );
}
