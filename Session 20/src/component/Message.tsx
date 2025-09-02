import "../../stype/message.css";

type MessageProps = {
  text: string;
  type?: "error" | "success";
};

export default function Message({ text, type = "error" }: MessageProps) {
  return <p className={`message ${type}`}>{text}</p>;
}
