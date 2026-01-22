async function login(email, password) {
  try {
    const res = await fetch(
      "https://tasque-api.vercel.app/api/v1/users/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Login failed");
    }
    return data;
  } catch (err) {
    console.error("Error during login:", err.message);
  }
}

async function signUp(name, email, password, passwordConfirm) {
  try {
    const res = await fetch(
      "https://tasque-api.vercel.app/api/v1/users/signup",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          passwordConfirm
        }),
      },
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "SignUp failed");
    }
    return data;
  } catch (err) {
    console.error("Error during register:", err.message);
  }
}

export { login,signUp };

