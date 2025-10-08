import { Kafka } from "kafkajs";
import { io } from "../socket";

const kafka = new Kafka({
	clientId: "chat-app-consumer",
	brokers: ["localhost:9093"],
});

const consumer = kafka.consumer({ groupId: "chat-group" });

export async function startConsumer() {
	await consumer.connect();

	// ✅ subscribe before running
	await consumer.subscribe({ topic: "chat-msg", fromBeginning: true });

	await consumer.run({
		eachMessage: async ({ topic, partition, message }) => {
			const value = message.value?.toString();
			console.log(
				`📩 [${topic}] ${message.key?.toString()} -> ${message.value?.toString()}`
			);
			io.to("test").emit("message", value);
		},
	});
}

export async function sendMessage(key: string, value: string) {
	const producer = kafka.producer();
	await producer.connect();
	await producer.send({
		topic: "chat-msg",
		messages: [{ key: key, value: value }],
	});
	await producer.disconnect();
}
