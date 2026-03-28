import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import List "mo:core/List";

actor {
  type Message = {
    sender : Text;
    content : Text;
  };

  type MessagePair = {
    userMessage : Text;
    aiResponse : Text;
  };

  var nextMessageId = 0;

  let messages = Map.empty<Nat, Message>();
  let conversation = List.empty<MessagePair>();

  public shared ({ caller }) func sendMessage(message : Text) : async Text {
    let response = generateResponse(message);

    let userMessage : Message = {
      sender = "User";
      content = message;
    };

    let aiResponse : Message = {
      sender = "Jarvis";
      content = response;
    };

    messages.add(nextMessageId, userMessage);
    messages.add(nextMessageId + 1, aiResponse);

    let messagePair : MessagePair = {
      userMessage = message;
      aiResponse = response;
    };

    conversation.add(messagePair);
    nextMessageId += 2;

    response;
  };

  func generateResponse(message : Text) : Text {
    let lowerMessage = message.map(
      func(ch) {
        if (ch >= 'A' and ch <= 'Z') {
          Char.fromNat32(ch.toNat32() + 32);
        } else {
          ch;
        };
      },
    );

    let responses = [
      (#casual, "hi", "Hey there! How can I assist you today?"),
      (#casual, "how are you", "I'm just a program, but I'm functioning perfectly!"),
      (#casual, "what's up", "Not much, just hanging out in the digital realm."),
      (
        #generalKnowledge,
        "capital of france",
        "The capital of France is Paris.",
      ),
      (
        #generalKnowledge,
        "moon landing",
        "The first successful moon landing was by Apollo 11 in 1969.",
      ),
      (
        #generalKnowledge,
        "ai",
        "Artificial Intelligence is the simulation of human intelligence in machines.",
      ),
      (
        #entertainment,
        "favorite movie",
        "I don't watch movies, but I've heard That The Matrix is quite popular.",
      ),
      (
        #entertainment,
        "music",
        "I enjoy all kinds of music, especially electronic beats.",
      ),
      (
        #science,
        "gravity",
        "Gravity is the force that attracts objects towards the center of the Earth.",
      ),
      (
        #science,
        "water molecule",
        "A water molecule is made up of two hydrogen atoms and one oxygen atom.",
      ),
      (
        #history,
        "world war ii",
        "World War II occurred from 1939 to 1945 and involved many countries worldwide.",
      ),
      (
        #history,
        "great wall of china",
        "The Great Wall of China was built to protect China from invasions.",
      ),
      (#tech, "blockchain", "Blockchain is a decentralized digital ledger for recording transactions."),
      (#tech, "internet", "The internet is a global network of interconnected computers."),
    ];

    let maybeKeyword = responses.find(
      func((_, keyword, _)) { lowerMessage.contains(#text keyword) }
    );

    switch (maybeKeyword) {
      case (?(_, _, response)) { response };
      case (null) { defaultRandomResponse(lowerMessage) };
    };
  };

  func defaultRandomResponse(_ : Text) : Text {
    "That's interesting! Could you please provide more details?";
  };

  public query ({ caller }) func getAllMessages() : async [Message] {
    messages.values().toArray();
  };

  public query ({ caller }) func getConversation() : async [MessagePair] {
    let conversationArray = conversation.toArray();
    conversation.clear(); // Clear conversation after returning the array
    conversationArray;
  };
};
