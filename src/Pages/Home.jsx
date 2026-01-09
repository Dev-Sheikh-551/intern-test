import { Link } from "react-router";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Welcome to Sheikh's Online Store
        </h1>
        <p className="text-center text-gray-500 mb-6">
          Please login to your account
        </p>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Enter your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-2"
            />
          </div>

          <Link
            to="/products"
            className="block w-full text-center bg-black text-white font-semibold py-2 rounded-lg hover:bg-gray-400"
          >
            Login
          </Link>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?
          <span className="text-blue-600 font-medium">Sign up</span>
        </p>
      </div>
    </div>
  );
}
