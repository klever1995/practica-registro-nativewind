import React from "react";
import { SafeAreaView, View, ScrollView, Text, Image, } from "react-native";
export default (props) => {
	return (
		<SafeAreaView 
			style={{
				flex: 1,
				backgroundColor: "#FFFFFF",
			}}>
			<ScrollView  
				style={{
					flex: 1,
					paddingVertical: 15,
					paddingHorizontal: 16,
				}}>
				<View 
					style={{
						alignItems: "center",
						backgroundColor: "#F6F6F6",
						paddingTop: 64,
					}}>
					<Text 
						style={{
							color: "#000000",
							fontSize: 27,
							fontWeight: "bold",
							marginBottom: 53,
						}}>
						{"Crear cuenta"}
					</Text>
					<Text 
						style={{
							color: "#000000",
							fontSize: 15,
							textAlign: "center",
							marginBottom: 44,
							marginHorizontal: 22,
						}}>
						{"Registrate para contribuir de forma segura al monitoreo de zonas de vulnerabilidad"}
					</Text>
					<View 
						style={{
							backgroundColor: "#FFFFFF",
							borderColor: "#0000002E",
							borderRadius: 30,
							borderWidth: 1,
							paddingVertical: 19,
							paddingRight: 34,
							marginBottom: 24,
							marginHorizontal: 13,
						}}>
						<Text 
							style={{
								color: "#000000",
								fontSize: 15,
								marginBottom: 8,
								marginLeft: 35,
							}}>
							{"Nombre completo"}
						</Text>
						<View 
							style={{
								borderColor: "#0000002E",
								borderRadius: 10,
								borderWidth: 1,
								paddingVertical: 11,
								marginBottom: 33,
								marginLeft: 34,
							}}>
							<Text 
								style={{
									color: "#000000",
									fontSize: 16,
									textAlign: "center",
									marginBottom: 20,
									marginLeft: 7,
									marginRight: 40,
								}}>
								{"Ingresa tu nombre completo"}
							</Text>
							<Text 
								style={{
									color: "#000000",
									fontSize: 15,
									marginBottom: 21,
									marginLeft: 1,
								}}>
								{"Correo electrónico"}
							</Text>
							<Text 
								style={{
									color: "#000000",
									fontSize: 16,
									marginBottom: 17,
									marginLeft: 15,
								}}>
								{"correo@ejemplo.com"}
							</Text>
							<Text 
								style={{
									color: "#000000",
									fontSize: 15,
									marginBottom: 13,
								}}>
								{"Contraseña"}
							</Text>
							<View 
								style={{
									flexDirection: "row",
									justifyContent: "space-between",
									alignItems: "center",
									marginBottom: 9,
									marginLeft: 15,
									marginRight: 4,
								}}>
								<Text 
									style={{
										color: "#000000",
										fontSize: 16,
									}}>
									{"••••••••"}
								</Text>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/HhrJ9R0vNQ/1fy257a2_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={{
										width: 36,
										height: 36,
									}}
								/>
							</View>
							<Text 
								style={{
									color: "#000000",
									fontSize: 15,
									marginBottom: 9,
								}}>
								{"Contraseña"}
							</Text>
							<View 
								style={{
									flexDirection: "row",
									justifyContent: "space-between",
									alignItems: "center",
									marginBottom: 40,
									marginLeft: 15,
									marginRight: 4,
								}}>
								<Text 
									style={{
										color: "#000000",
										fontSize: 16,
									}}>
									{"••••••••"}
								</Text>
								<Image
									source = {{uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/HhrJ9R0vNQ/2at1oskr_expires_30_days.png"}} 
									resizeMode = {"stretch"}
									style={{
										width: 36,
										height: 36,
									}}
								/>
							</View>
							<View 
								style={{
									alignItems: "center",
								}}>
								<Text 
									style={{
										color: "#FFFFFF",
										fontSize: 16,
									}}>
									{"Registrarse"}
								</Text>
							</View>
						</View>
						<Text 
							style={{
								color: "#000000",
								marginLeft: 41,
							}}>
							{"¿Ya tienes cuenta? Iniciar Sesión"}
						</Text>
					</View>
					<Text 
						style={{
							color: "#000000",
							fontSize: 15,
							textAlign: "center",
							marginBottom: 18,
							marginHorizontal: 46,
						}}>
						{"Tu información será tratada de forma segura y confidencial"}
					</Text>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}