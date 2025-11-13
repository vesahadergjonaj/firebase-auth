import React, { useEffect } from "react";
import { Button, View } from "react-native";
import * as Google from "expo-auth-session/providers/google";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import { auth } from "../../firebase";

export default function GoogleLogin() {
  const [request, response, promptAsync] = Google.useAuthRequest({
    expoClientId: "1063125515779-g89ag8sq0ep0p6ndhjgs7ejq4jtdmtsj.apps.googleusercontent.com",
    webClientId: "1063125515779-g89ag8sq0ep0p6ndhjgs7ejq4jtdmtsj.apps.googleusercontent.com",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { id_token } = response.params;

      const credential = GoogleAuthProvider.credential(id_token);

      signInWithCredential(auth, credential)
        .then(() => console.log("🔥 User logged in with Google"))
        .catch((err) => console.error(err));
    }
  }, [response]);

  return (
    <View>
      <Button
        title="Sign in with Google"
        disabled={!request}
        onPress={() => promptAsync()}
      />
    </View>
  );
}
