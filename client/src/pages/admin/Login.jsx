function Login() {
  return (
    <div className="flex justify-center items-center h-screen bg-black">
      <div className="bg-gray-800 p-8 rounded-xl w-80">
        <h2 className="text-xl mb-4">Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-3 bg-gray-700"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-3 bg-gray-700"
        />
        <button className="w-full bg-blue-500 p-2 rounded">
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;