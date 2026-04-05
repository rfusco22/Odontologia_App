import { Expo, ExpoPushMessage } from 'expo-server-sdk';

const expo = new Expo();

export const sendPushNotification = async (targetToken: string, title: string, body: string, data?: object) => {
    // Validar que el token sea de Expo
    if (!Expo.isExpoPushToken(targetToken)) {
        console.error(`❌ Token inválido: ${targetToken}`);
        return;
    }

    const messages: ExpoPushMessage[] = [{
        to: targetToken,
        sound: 'default',
        title,
        body,
        data: data || { screen: 'Home' },
        priority: 'high'
    }];

    try {
        const chunks = expo.chunkPushNotifications(messages);
        for (const chunk of chunks) {
            await expo.sendPushNotificationsAsync(chunk);
        }
        console.log(`🔔 Push enviado con éxito a ${targetToken}`);
    } catch (error) {
        console.error("❌ Error enviando Push:", error);
    }
};