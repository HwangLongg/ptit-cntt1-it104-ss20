import "../../stype/userinfo.css";

type UserInfoProps = {
  name: string;
  email: string;
};

export default function UserInfo({ name, email }: UserInfoProps) {
  return (
    <div className="userinfo-box">
      <p><strong>Tên:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
    </div>
  );
}
