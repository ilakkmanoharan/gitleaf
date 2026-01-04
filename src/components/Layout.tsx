import React from "react";

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "1rem" }}>
      <header>
        <h1>My blog</h1>
        <hr />
      </header>

      <main>{children}</main>
    </div>
  );
}

