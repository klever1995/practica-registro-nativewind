import React from "react";
import { SafeAreaView, View, ScrollView, Text, TextInput, Button } from "react-native";

export default function Register() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView className="flex-1 py-4 px-4">
        <View className="items-center bg-gray-200 pt-16">
          <Text className="text-black text-2xl font-bold mb-12">Crear cuenta</Text>
          <Text className="text-black text-base text-center mb-11 mx-6">
            Registrate para contribuir de forma segura al monitoreo de zonas de vulnerabilidad
          </Text>
          <View className="bg-white border border-gray-300 rounded-2xl p-5 mb-6 mx-3">
            <Text className="text-black text-base mb-2 ml-4">Nombre completo</Text>
            <TextInput
              className="border border-gray-300 rounded-lg py-2 px-4 mb-8"
              placeholder="Ingresa tu nombre completo"
            />
            <Text className="text-black text-base mb-2 ml-4">Correo electrónico</Text>
            <TextInput
              className="border border-gray-300 rounded-lg py-2 px-4 mb-8"
              placeholder="correo@ejemplo.com"
            />
            <Text className="text-black text-base mb-2 ml-4">Contraseña</Text>
            <TextInput
              className="border border-gray-300 rounded-lg py-2 px-4 mb-8"
              placeholder="••••••••"
              secureTextEntry
            />
            <Text className="text-black text-base mb-2 ml-4">Confirmar contraseña</Text>
            <TextInput
              className="border border-gray-300 rounded-lg py-2 px-4 mb-8"
              placeholder="••••••••"
              secureTextEntry
            />
            <Button title="Registrarse" color="#000" />
          </View>
          <Text className="text-black mt-4">¿Ya tienes cuenta? Iniciar Sesión</Text>
          <Text className="text-black text-base text-center mt-4 mx-6">
            Tu información será tratada de forma segura y confidencial
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
