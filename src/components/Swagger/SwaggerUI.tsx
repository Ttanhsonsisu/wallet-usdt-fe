import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Code } from 'lucide-react';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';

const SwaggerUIComponent: React.FC = () => {
  // Custom CSS for dark theme
  const swaggerUIStyle = `
    .swagger-ui {
      filter: invert(1) hue-rotate(180deg);
    }
    .swagger-ui .topbar {
      display: none;
    }
    .swagger-ui .info {
      margin: 20px 0;
    }
    .swagger-ui .scheme-container {
      background: #1f2937;
      border: 1px solid #374151;
    }
  `;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className={`absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.02"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]`}></div>
      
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
                <Code className="w-6 h-6 text-cyan-400" />
                <h1 className="text-xl font-bold text-white">API Documentation</h1>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link 
                to="/docs"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Documentation
              </Link>
              <a 
                href="https://swagger.io/tools/swagger-ui/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200"
              >
                Swagger UI
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Integration Instructions */}
        { /* 
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">API Documentation Integration</h2>
          <p className="text-gray-300 mb-4">
            This page is ready for your Swagger UI integration. Follow these steps to embed your API documentation:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-800/30 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white mb-3">1. Install Dependencies</h3>
              <div className="bg-gray-900/50 rounded-lg p-3 mb-3">
                <code className="text-cyan-400 text-sm">npm install swagger-ui-react</code>
              </div>
              <p className="text-gray-400 text-sm">Install the Swagger UI React component.</p>
            </div>

            <div className="bg-gray-800/30 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white mb-3">2. Update Component</h3>
              <div className="bg-gray-900/50 rounded-lg p-3 mb-3">
                <code className="text-cyan-400 text-sm">import SwaggerUI from "swagger-ui-react"</code>
              </div>
              <p className="text-gray-400 text-sm">Import and use the SwaggerUI component.</p>
            </div>

            <div className="bg-gray-800/30 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white mb-3">3. Configure URL</h3>
              <div className="bg-gray-900/50 rounded-lg p-3 mb-3">
                <code className="text-cyan-400 text-sm">url="https://your-api.com/openapi.json"</code>
              </div>
              <p className="text-gray-400 text-sm">Point to your OpenAPI specification.</p>
            </div>

            <div className="bg-gray-800/30 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-white mb-3">4. Customize Theme</h3>
              <div className="bg-gray-900/50 rounded-lg p-3 mb-3">
                <code className="text-cyan-400 text-sm">theme="dark"</code>
              </div>
              <p className="text-gray-400 text-sm">Match your application's design.</p>
            </div>
          </div>
        </div>

        // {/* Example Implementation
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Example Implementation</h3>
          <div className="bg-gray-900/80 border border-gray-700/50 rounded-xl p-4">
            <pre className="text-sm text-gray-300 overflow-x-auto">
              <code>{`import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

const SwaggerUIComponent = () => {
  return (
    <SwaggerUI
      url="https://api.usdtgateway.com/openapi.json"
      docExpansion="list"
      deepLinking={true}
      displayRequestDuration={true}
      theme="dark"
      tryItOutEnabled={true}
    />
  );
};`}</code>
            </pre>
          </div>
        </div>
*/}
        {/* Swagger UI Container */}
        <div className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl overflow-hidden">
          <div className="bg-gray-800/50 px-6 py-4 border-b border-gray-700/50">
            <h3 className="text-lg font-semibold text-white">API Documentation</h3>
            <p className="text-gray-400 text-sm">Interactive API documentation powered by Swagger UI</p>
          </div>
          <div className="min-h-[600px]">
            <style>{swaggerUIStyle}</style>
            <SwaggerUI
              url="http://localhost:8087/v3/api-docs"
              docExpansion="list"
              deepLinking={true}
              displayRequestDuration={true}
              tryItOutEnabled={true}
              supportedSubmitMethods={['get', 'post', 'put', 'delete', 'patch']}
              onComplete={() => console.log('Swagger UI loaded')}
            //   requestInterceptor={(request) => {
            //     // Add any authentication headers here if needed
            //     return request;
            //   }}
            />
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link 
            to="/docs"
            className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:border-gray-600/50 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <Code className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white">Documentation</h4>
            </div>
            <p className="text-gray-400 text-sm">Comprehensive guides and tutorials</p>
          </Link>

          <Link 
            to="/user/register"
            className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:border-gray-600/50 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center">
                <ExternalLink className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white">Get Started</h4>
            </div>
            <p className="text-gray-400 text-sm">Create an account and get API keys</p>
          </Link>

          <a 
            href="https://github.com/swagger-api/swagger-ui"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-900/50 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 hover:border-gray-600/50 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center">
                <Code className="w-5 h-5 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white">Swagger UI</h4>
            </div>
            <p className="text-gray-400 text-sm">Learn more about Swagger UI</p>
          </a>
        </div>
      </div>
    </div>
  )
  
};

export default SwaggerUIComponent;