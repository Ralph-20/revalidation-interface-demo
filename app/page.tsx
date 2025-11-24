'use client';

import { useState } from 'react';

export default function Home() {
  const [path, setPath] = useState('/demo-page-1');
  const [endpoint, setEndpoint] = useState(
    process.env.NEXT_PUBLIC_DEFAULT_ENDPOINT || 'https://page-router-revalidation-demo-app.vercel.app/api/revalidate'
  );
  const [secret, setSecret] = useState('');
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{
    success: boolean;
    message: string;
    path?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResponse(null);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          path,
          secret,
        }),
      });

      const data = await res.json();

      if (res.ok && data.revalidated) {
        setResponse({
          success: true,
          message: 'Page successfully revalidated!',
          path: data.path,
        });
      } else {
        setResponse({
          success: false,
          message: data.error || 'Revalidation failed',
        });
      }
    } catch (error) {
      setResponse({
        success: false,
        message: error instanceof Error ? error.message : 'Network error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Remote Page Revalidation
          </h1>
          <p className="text-gray-600 mb-8">
            Trigger on-demand ISR revalidation for Next.js pages
          </p>

          {/* Security Warning */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <strong>Security Notice:</strong> This interface sends the secret token
                  directly from the browser. Ensure deployment protection is enabled on Vercel
                  to keep this app secure.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Path Input */}
            <div>
              <label
                htmlFor="path"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Path to Revalidate
              </label>
              <input
                type="text"
                id="path"
                value={path}
                onChange={(e) => setPath(e.target.value)}
                placeholder="/demo-page-1"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-gray-900"
              />
              <p className="mt-1 text-sm text-gray-500">
                The route path to revalidate (e.g., /demo-page-1, /about)
              </p>
            </div>

            {/* Endpoint Input */}
            <div>
              <label
                htmlFor="endpoint"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                API Endpoint
              </label>
              <input
                type="url"
                id="endpoint"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                placeholder="https://page-router-revalidation-demo-app.vercel.app/api/revalidate"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-gray-900"
              />
              <p className="mt-1 text-sm text-gray-500">
                The full URL of the revalidation API endpoint
              </p>
            </div>

            {/* Secret Token Input */}
            <div>
              <label
                htmlFor="secret"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Secret Token
              </label>
              <input
                type="password"
                id="secret"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Enter your REVALIDATE_SECRET"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-gray-900"
              />
              <p className="mt-1 text-sm text-gray-500">
                The secret token configured on the target Next.js app
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-[1.02] active:scale-[0.98] disabled:transform-none"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Revalidating...
                </span>
              ) : (
                'Revalidate Page'
              )}
            </button>
          </form>

          {/* Response Display */}
          {response && (
            <div
              className={`mt-6 p-4 rounded-lg ${
                response.success
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              <div className="flex">
                <div className="flex-shrink-0">
                  {response.success ? (
                    <svg
                      className="h-5 w-5 text-green-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-5 w-5 text-red-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
                <div className="ml-3">
                  <h3
                    className={`text-sm font-medium ${
                      response.success ? 'text-green-800' : 'text-red-800'
                    }`}
                  >
                    {response.success ? 'Success' : 'Error'}
                  </h3>
                  <p
                    className={`text-sm mt-1 ${
                      response.success ? 'text-green-700' : 'text-red-700'
                    }`}
                  >
                    {response.message}
                  </p>
                  {response.path && (
                    <p className="text-sm mt-1 text-green-600 font-mono">
                      Path: {response.path}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Help Section */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">How to Use</h2>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
              <li>Enter the path you want to revalidate (e.g., /demo-page-1)</li>
              <li>Enter the API endpoint URL of your Next.js app</li>
              <li>Enter the secret token (REVALIDATE_SECRET from your app)</li>
              <li>Click "Revalidate Page" to trigger cache invalidation</li>
              <li>Refresh your page to see the updated content</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
