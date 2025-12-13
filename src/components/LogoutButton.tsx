import { Button } from "./ui/button";
import Link from "next/link";
export default function LogoutButton() {
  return (
    <Link href="/auth/logout" className="button logout">
      <Button>Log Out</Button>
    </Link>
  );
}
