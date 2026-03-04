import React, { useEffect } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useSDK } from "@metamask/sdk-react";
import "expo-router/entry";
import "node-libs-expo/globals"; // or node-libs-react-native/globals
import "react-native-url-polyfill/auto";
import "react-native-get-random-values";
// Other necessary polyfills if mentioned in MetaMask docs

// 👇 Expo Router entry

export default function App() {
  const { sdk, account, chainId } = useSDK();

  // Connect to MetaMask
  const connectWallet = async () => {
    try {
      await sdk?.connect();
    } catch (error) {
      console.error("Failed to connect wallet:", error);
    }
  };

  // Disconnect wallet
  const disconnectWallet = async () => {
    await sdk?.disconnect();
  };

  // React to changes in wallet
  useEffect(() => {
    if (account && chainId) {
      console.log("Connected to:", account, "on chain", chainId);
    }
  }, [account, chainId]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>MetaMask Wallet</Text>

      {account ? (
        <>
          <Text style={styles.label}>Connected Account:</Text>
          <Text style={styles.value}>{account}</Text>

          <Text style={styles.label}>Chain ID:</Text>
          <Text style={styles.value}>{chainId}</Text>

          <Button title="Disconnect Wallet" onPress={disconnectWallet} />
        </>
      ) : (
        <Button title="Connect Wallet" onPress={connectWallet} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40,
  },
  label: {
    fontSize: 16,
    marginTop: 20,
    color: "#333",
  },
  value: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10,
  },
});
