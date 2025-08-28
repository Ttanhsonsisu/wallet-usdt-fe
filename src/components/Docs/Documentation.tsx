import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Book, 
  Code, 
  Key, 
  Webhook, 
  Shield,
  Copy,
  ExternalLink
} from 'lucide-react';

const Documentation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('getting-started');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const sections = [
    { id: 'getting-started', title: 'Getting Started', icon: Book },
    { id: 'authentication', title: 'Authentication', icon: Key },
    { id: 'api-reference', title: 'API Reference', icon: Code },
    { id: 'webhooks', title: 'Webhooks', icon: Webhook },
    { id: 'security', title: 'Security', icon: Shield }
  ];

  const codeExamples = {
    nodejs: `// Node.js Example
const axios = require('axios');

const apiKey = 'your-api-key';
const baseURL = 'https://api.usdtgateway.com/v1';

// Create a payment
const createPayment = async (amount, currency = 'USDT') => {
  try {
    const response = await axios.post(\`\${baseURL}/payments\`, {
      amount,
      currency,
      callback_url: 'https://yoursite.com/webhook'
    }, {
      headers: {
        'Authorization': \`Bearer \${apiKey}\`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Payment creation failed:', error);
  }
};`,
    
    react: `// React Example
import React, { useState } from 'react';

const PaymentComponent = () => {
  const [paymentData, setPaymentData] = useState(null);
  
  const createPayment = async (amount) => {
    const response = await fetch('/api/payments', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer your-api-key'
      },
      body: JSON.stringify({
        amount,
        currency: 'USDT'
      })
    });
    
    const data = await response.json();
    setPaymentData(data);
  };
  
  return (
    <div>
      <button onClick={() => createPayment(100)}>
        Pay 100 USDT
      </button>
      {paymentData && (
        <div>Payment ID: {paymentData.id}</div>
      )}
    </div>
  );
};`,

    php: `<?php
// PHP Example
class USDTGateway {
    private $apiKey;
    private $baseURL = 'https://api.usdtgateway.com/v1';
    
    public function __construct($apiKey) {
        $this->apiKey = $apiKey;
    }
    
    public function createPayment($amount, $currency = 'USDT') {
        $data = [
            'amount' => $amount,
            'currency' => $currency,
            'callback_url' => 'https://yoursite.com/webhook'
        ];
        
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, $this->baseURL . '/payments');
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Authorization: Bearer ' . $this->apiKey,
            'Content-Type: application/json'
        ]);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        
        $response = curl_exec($ch);
        curl_close($ch);
        
        return json_decode($response, true);
    }
}
?>`
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'getting-started':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Getting Started</h2>
              <p className="text-gray-300 text-lg mb-6">
                Welcome to USDT Gateway API documentation. This guide will help you integrate cryptocurrency payments into your application quickly and securely.
              </p>
            </div>

            <div className="bg-gray-800/30 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Quick Setup</h3>
              <ol className="space-y-4 text-gray-300">
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
                  <div>
                    <strong className="text-white">Create an Account</strong>
                    <p className="text-sm text-gray-400 mt-1">Sign up for a free account to get your API credentials</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
                  <div>
                    <strong className="text-white">Get API Keys</strong>
                    <p className="text-sm text-gray-400 mt-1">Generate your API keys from the dashboard</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 bg-cyan-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
                  <div>
                    <strong className="text-white">Make Your First Request</strong>
                    <p className="text-sm text-gray-400 mt-1">Test the API with a simple payment creation</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="bg-gray-800/30 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Base URL</h3>
              <div className="bg-gray-900/50 rounded-lg p-4">
                <code className="text-cyan-400">https://api.usdtgateway.com/v1</code>
              </div>
            </div>
          </div>
        );

      case 'authentication':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Authentication</h2>
              <p className="text-gray-300 text-lg mb-6">
                USDT Gateway uses API keys to authenticate requests. Include your API key in the Authorization header.
              </p>
            </div>

            <div className="bg-gray-800/30 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">API Key Authentication</h3>
              <p className="text-gray-300 mb-4">Include your API key in the Authorization header:</p>
              <div className="bg-gray-900/50 rounded-lg p-4 relative">
                <code className="text-cyan-400">Authorization: Bearer your-api-key-here</code>
                <button
                  onClick={() => copyToClipboard('Authorization: Bearer your-api-key-here', 'auth-header')}
                  className="absolute top-2 right-2 p-2 text-gray-400 hover:text-gray-300 transition-colors duration-200"
                >
                  {copiedCode === 'auth-header' ? <span className="text-green-400">✓</span> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6">
              <h4 className="text-yellow-400 font-semibold mb-2">⚠️ Security Note</h4>
              <p className="text-gray-300">
                Never expose your API keys in client-side code. Always make API calls from your server.
              </p>
            </div>
          </div>
        );

      case 'api-reference':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">API Reference</h2>
              <p className="text-gray-300 text-lg mb-6">
                Complete reference for all available endpoints and their parameters.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-800/30 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Create Payment</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-lg text-sm font-mono">POST</span>
                  <code className="text-gray-300">/payments</code>
                </div>
                
                <h4 className="text-white font-semibold mb-2">Parameters</h4>
                <div className="bg-gray-900/50 rounded-lg p-4 mb-4">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-gray-400">
                        <th className="text-left py-2">Parameter</th>
                        <th className="text-left py-2">Type</th>
                        <th className="text-left py-2">Required</th>
                        <th className="text-left py-2">Description</th>
                      </tr>
                    </thead>
                    <tbody className="text-gray-300">
                      <tr>
                        <td className="py-2 font-mono">amount</td>
                        <td className="py-2">number</td>
                        <td className="py-2 text-red-400">Yes</td>
                        <td className="py-2">Payment amount</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-mono">currency</td>
                        <td className="py-2">string</td>
                        <td className="py-2 text-green-400">No</td>
                        <td className="py-2">Currency (default: USDT)</td>
                      </tr>
                      <tr>
                        <td className="py-2 font-mono">callback_url</td>
                        <td className="py-2">string</td>
                        <td className="py-2 text-green-400">No</td>
                        <td className="py-2">Webhook URL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h4 className="text-white font-semibold mb-2">Example Request</h4>
                <div className="bg-gray-900/50 rounded-lg p-4 relative">
                  <pre className="text-cyan-400 text-sm overflow-x-auto">
{`curl -X POST https://api.usdtgateway.com/v1/payments \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 100,
    "currency": "USDT",
    "callback_url": "https://yoursite.com/webhook"
  }'`}
                  </pre>
                  <button
                    onClick={() => copyToClipboard(`curl -X POST https://api.usdtgateway.com/v1/payments \\
  -H "Authorization: Bearer your-api-key" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 100,
    "currency": "USDT",
    "callback_url": "https://yoursite.com/webhook"
  }'`, 'curl-example')}
                    className="absolute top-2 right-2 p-2 text-gray-400 hover:text-gray-300 transition-colors duration-200"
                  >
                    {copiedCode === 'curl-example' ? <span className="text-green-400">✓</span> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="bg-gray-800/30 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">Get Payment Status</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-lg text-sm font-mono">GET</span>
                  <code className="text-gray-300">/payments/id</code>
                </div>
                
                <h4 className="text-white font-semibold mb-2">Example Response</h4>
                <div className="bg-gray-900/50 rounded-lg p-4">
                  <pre className="text-cyan-400 text-sm overflow-x-auto">
{`{
  "id": "pay_1234567890",
  "amount": 100,
  "currency": "USDT",
  "status": "completed",
  "wallet_address": "TQn9Y2khEsLJW1ChVWFMSMeRDow5KcbLSE",
  "transaction_hash": "0xabc123def456...",
  "created_at": "2024-01-17T10:30:00Z",
  "completed_at": "2024-01-17T10:35:00Z"
}`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        );

      case 'webhooks':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Webhooks</h2>
              <p className="text-gray-300 text-lg mb-6">
                Webhooks allow you to receive real-time notifications about payment status changes.
              </p>
            </div>

            <div className="bg-gray-800/30 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Webhook Events</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                  <code className="text-cyan-400">payment.completed</code>
                  <span className="text-gray-400">- Payment successfully completed</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                  <code className="text-cyan-400">payment.pending</code>
                  <span className="text-gray-400">- Payment is being processed</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 bg-red-400 rounded-full"></span>
                  <code className="text-cyan-400">payment.failed</code>
                  <span className="text-gray-400">- Payment failed or expired</span>
                </div>
              </div>
            </div>

            <div className="bg-gray-800/30 rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">Webhook Payload</h3>
              <div className="bg-gray-900/50 rounded-lg p-4">
                <pre className="text-cyan-400 text-sm overflow-x-auto">
{`{
  "event": "payment.completed",
  "data": {
    "id": "pay_1234567890",
    "amount": 100,
    "currency": "USDT",
    "status": "completed",
    "transaction_hash": "0xabc123def456...",
    "completed_at": "2024-01-17T10:35:00Z"
  },
  "timestamp": "2024-01-17T10:35:05Z"
}`}
                </pre>
              </div>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Security</h2>
              <p className="text-gray-300 text-lg mb-6">
                Learn about security best practices and how we protect your transactions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-800/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">🔐 API Security</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• All API calls use HTTPS encryption</li>
                  <li>• API keys are required for authentication</li>
                  <li>• Rate limiting prevents abuse</li>
                  <li>• Request signing for sensitive operations</li>
                </ul>
              </div>

              <div className="bg-gray-800/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">🏦 Wallet Security</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Multi-signature wallet protection</li>
                  <li>• Cold storage for large amounts</li>
                  <li>• Regular security audits</li>
                  <li>• Insurance coverage</li>
                </ul>
              </div>

              <div className="bg-gray-800/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">✅ Compliance</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• KYC/AML compliance</li>
                  <li>• Regulatory reporting</li>
                  <li>• Transaction monitoring</li>
                  <li>• Data protection (GDPR)</li>
                </ul>
              </div>

              <div className="bg-gray-800/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">🛡️ Best Practices</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Never expose API keys publicly</li>
                  <li>• Use webhook signatures</li>
                  <li>• Implement proper error handling</li>
                  <li>• Monitor transaction status</li>
                </ul>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className={`absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.02\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]`}></div>
      
      {/* Header */}
      <header className="relative z-10 bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link 
                to="/landingpage"
                className="flex items-center text-gray-400 hover:text-white transition-colors duration-200"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
              <div className="flex items-center gap-3">
                <Book className="w-6 h-6 text-cyan-400" />
                <h1 className="text-xl font-bold text-white">Documentation</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                to="/api-docs"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                API Docs
              </Link>
              <Link 
                to="/user/register"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200"
              >
                Get Started
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="w-64 flex-shrink-0">
            <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-4 sticky top-8">
              <nav className="space-y-2">
                {sections.map((section) => {
                  const Icon = section.icon;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                        activeSection === section.id
                          ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30'
                          : 'text-gray-300 hover:bg-gray-800/50 hover:text-white'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{section.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8">
              {renderContent()}
            </div>

            {/* Code Examples */}
            {activeSection === 'api-reference' && (
              <div className="mt-8 bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">Code Examples</h2>
                
                <div className="space-y-6">
                  {Object.entries(codeExamples).map(([language, code]) => (
                    <div key={language} className="bg-gray-800/30 rounded-xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-white capitalize">{language}</h3>
                        <button
                          onClick={() => copyToClipboard(code, language)}
                          className="flex items-center gap-2 px-3 py-1 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-600/50 transition-colors duration-200"
                        >
                          {copiedCode === language ? <span className="text-green-400">✓</span> : <Copy className="w-4 h-4" />}
                          Copy
                        </button>
                      </div>
                      <div className="bg-gray-900/50 rounded-lg p-4 overflow-x-auto">
                        <pre className="text-cyan-400 text-sm">
                          <code>{code}</code>
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documentation;