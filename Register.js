function Register() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Create Account</h1>

      <form style={{ width: "300px", margin: "auto" }}>
        <input
          type="text"
          placeholder="Full Name"
          required
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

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
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            background: "#2874f0",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;