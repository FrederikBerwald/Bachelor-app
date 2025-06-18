// Import necessary components from React Native for building the UI.
import { StyleSheet, View, Image, Text } from "react-native";

// ProfileScreen is a functional component that displays the user's profile information.
// It does not use any state or props, so it always shows the same content.
const ProfileScreen = () => {
  // The return statement defines the UI structure for this screen.
  // It consists of a container View, which holds another View for the profile info.
  return (
    <View style={styles.container}>
      {/* The profileContainer View centers the profile image and name. */}
      <View style={styles.profileContainer}>
        {/* The Image component displays a user icon loaded from the assets folder. */}
        <Image style={styles.icon} source={require("../../assets/user.png")} />
        {/* The Text component displays the user's name below the icon. */}
        <Text style={styles.text}>Albert Filipsen</Text>
      </View>
    </View>
  );
};

// The StyleSheet object defines all the styles used in this screen.
// This keeps the styling organized and easy to maintain.
const styles = StyleSheet.create({
  // The main container fills the whole screen.
  container: {
    flex: 1, // Makes the container take up all available vertical space.
  },
  // Styles for the profile section (image and name).
  profileContainer: {
    paddingTop: "10%", // Adds space at the top of the profile section.
    flexDirection: "column", // Arranges children vertically.
    alignItems: "center", // Centers children horizontally.
    marginTop: "40%", // Pushes the profile section further down the screen.
  },
  // Styles for the user's name text.
  text: {
    color: "black", // Sets the text color to black.
    fontSize: 20, // Sets the font size to 20.
  },
  // Styles for the profile icon image.
  icon: {
    width: 100, // Image width in pixels.
    height: 100, // Image height in pixels.
    resizeMode: "contain", // Ensures the image keeps its aspect ratio.
    tintColor: "black", // Tints the image black (works if the image is a template).
  },
});

// Export the ProfileScreen component so it can be used in navigation or imported elsewhere.
export default ProfileScreen;
