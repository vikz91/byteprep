"use client";

import { useEffect, useState } from "react";

export function Footer() {
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    // Obfuscate email to prevent spam bots
    // Split email into parts and combine on client side
    const parts = ["vikz91", ".deb", "@", "gmail", ".com"];
    setEmail(parts.join(""));
  }, []);

  return (
    <footer className="border-t bg-muted/30 mt-auto py-4">
      <div className="max-w-4xl mx-auto px-4">
        <p className="text-xs text-center text-muted-foreground">
          Created by{" "}
          <span className="font-medium text-foreground">Abhishek Deb</span>
          {email && (
            <>
              {" "}
              (
              <a
                href={`mailto:${email}`}
                className="text-primary hover:underline"
              >
                {email}
              </a>
              )
            </>
          )}
        </p>
      </div>
    </footer>
  );
}

