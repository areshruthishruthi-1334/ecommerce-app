function Login() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Login</h1>

      <form style={{ width: "300px", margin: "auto" }}>
        <input
          type="email"
          placeholder="Email"
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <input
          type="password"
          placeholder="Password"
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <button
          style={{
            width: "100%",
            padding: "10px",
            background: "#2874f0",
            color: "white",
            border: "none",
          }}
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;