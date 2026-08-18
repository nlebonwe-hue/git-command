import Message from "../componnents/Message";
type Message = {
  texte: string;
  id: string;
};

type Props = { messages: Message[] };

function Messages(props: Props) {
  const messages = props.messages;
  return messages.map((message: Message) => (
    <Message texte={message.texte} id={message.id} />
  ));
}
export default Messages;
