import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Message {
    content: string;
    sender: string;
}
export interface MessagePair {
    userMessage: string;
    aiResponse: string;
}
export interface backendInterface {
    getAllMessages(): Promise<Array<Message>>;
    getConversation(): Promise<Array<MessagePair>>;
    sendMessage(message: string): Promise<string>;
}
