import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginButton() {
  return (
    <Link href="/auth/login">
      <Button>Log In</Button>
    </Link>
  );
}
