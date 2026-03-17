import React, { useState } from "react";

function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  return (
    <div>
      <h1>Login Status</h1>

      {/* Short Circuiting */}
      {isLoggedIn && <p>You are logged in</p>}
    </div>
  );
}

export default LoginStatus;