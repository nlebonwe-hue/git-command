type Props = {
  firstName: string;
  lastName: string;
  email?: string;
  age?: number;
  phoneNumber?: string;
  texte: string;
};

function Message(props: Props) {
  return (
    <div className="message">
      <p>{props.texte}</p>
      <p>
        {props.firstName} {props.lastName}
        {props?.email && <span>, Email: {props.email}</span>}
      </p>
      <p>
        {props.age !== undefined && <span>, Âge: {props.age}</span>}
        {props.phoneNumber && <span>, Téléphone: {props.phoneNumber}</span>}
      </p>
    </div>
  );
}

export default Message;
