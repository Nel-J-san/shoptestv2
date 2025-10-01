import React, { useState, useEffect } from 'react';
import { Play, Pause, RefreshCw, CheckCircle, XCircle, Clock, Monitor, Smartphone } from 'lucide-react';
import { TestResult, TestSuite } from '../types';

const mockTestResults: TestSuite[] = [
  {
    name: 'UI Tests - Chrome',
    totalTests: 12,
    passedTests: 10,
    failedTests: 1,
    pendingTests: 1,
    tests: [
      {
        id: '1',
        name: 'User can login successfully',
        status: 'pass',
        duration: 2340,
        browser: 'chrome',
        timestamp: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Product search functionality works',
        status: 'pass',
        duration: 1890,
        browser: 'chrome',
        timestamp: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Add to cart functionality',
        status: 'fail',
        duration: 3200,
        browser: 'chrome',
        error: 'Element not found: [data-testid="add-to-cart-btn"]',
        timestamp: new Date().toISOString()
      },
      {
        id: '4',
        name: 'Checkout process validation',
        status: 'pending',
        duration: 0,
        browser: 'chrome',
        timestamp: new Date().toISOString()
      }
    ]
  },
  {
    name: 'API Tests',
    totalTests: 8,
    passedTests: 7,
    failedTests: 1,
    pendingTests: 0,
    tests: [
      {
        id: '5',
        name: 'GET /api/products returns product list',
        status: 'pass',
        duration: 450,
        browser: 'api',
        timestamp: new Date().toISOString()
      },
      {
        id: '6',
        name: 'POST /api/auth/login validates credentials',
        status: 'pass',
        duration: 680,
        browser: 'api',
        timestamp: new Date().toISOString()
      },
      {
        id: '7',
        name: 'POST /api/orders creates new order',
        status: 'fail',
        duration: 1200,
        browser: 'api',
        error: 'Validation error: Missing required field "payment_method"',
        timestamp: new Date().toISOString()
      }
    ]
  }
];

export const TestDashboard: React.FC = () => {
  const [testSuites, setTestSuites] = useState<TestSuite[]>(mockTestResults);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState<string | null>(null);

  const totalTests = testSuites.reduce((sum, suite) => sum + suite.totalTests, 0);
  const totalPassed = testSuites.reduce((sum, suite) => sum + suite.passedTests, 0);
  const totalFailed = testSuites.reduce((sum, suite) => sum + suite.failedTests, 0);
  const totalPending = testSuites.reduce((sum, suite) => sum + suite.pendingTests, 0);

  const runTests = () => {
    setIsRunning(true);
    // Simulate test execution
    setTimeout(() => {
      setIsRunning(false);
      // Simulate updated results
      setTestSuites(prev => prev.map(suite => ({
        ...suite,
        tests: suite.tests.map(test => ({
          ...test,
          status: Math.random() > 0.8 ? 'fail' : 'pass' as any,
          timestamp: new Date().toISOString()
        }))
      })));
    }, 5000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'fail':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getBrowserIcon = (browser: string) => {
    switch (browser) {
      case 'chrome':
      case 'firefox':
      case 'safari':
        return <Monitor className="h-4 w-4" />;
      case 'mobile':
        return <Smartphone className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">QA Test Dashboard</h1>
          <p className="text-gray-600">Automated testing framework for web applications</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={runTests}
                disabled={isRunning}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium ${
                  isRunning
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                } transition-colors`}
                data-testid="run-tests-btn"
              >
                {isRunning ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>Running Tests...</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    <span>Run All Tests</span>
                  </>
                )}
              </button>

              <div className="text-sm text-gray-600">
                Last run: {new Date().toLocaleString()}
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{totalPassed}</div>
                <div className="text-sm text-gray-600">Passed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{totalFailed}</div>
                <div className="text-sm text-gray-600">Failed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">{totalPending}</div>
                <div className="text-sm text-gray-600">Pending</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{totalTests}</div>
                <div className="text-sm text-gray-600">Total</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Test Progress</span>
              <span>{Math.round((totalPassed / totalTests) * 100)}% Passed</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(totalPassed / totalTests) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Test Suites */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Suite List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold">Test Suites</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {testSuites.map((suite) => (
                  <button
                    key={suite.name}
                    onClick={() => setSelectedSuite(suite.name)}
                    className={`w-full text-left p-4 hover:bg-gray-50 ${
                      selectedSuite === suite.name ? 'bg-blue-50 border-r-4 border-blue-500' : ''
                    }`}
                    data-testid={`suite-${suite.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">{suite.name}</h3>
                      <div className="flex items-center space-x-1">
                        {getBrowserIcon(suite.name.toLowerCase().includes('chrome') ? 'chrome' : 'api')}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-green-600">{suite.passedTests} passed</span>
                      <span className="text-red-600">{suite.failedTests} failed</span>
                      <span className="text-yellow-600">{suite.pendingTests} pending</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Test Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-semibold">
                  {selectedSuite || 'Select a test suite to view details'}
                </h2>
              </div>
              
              {selectedSuite && (
                <div className="divide-y divide-gray-200" data-testid="test-details">
                  {testSuites
                    .find(suite => suite.name === selectedSuite)
                    ?.tests.map((test) => (
                    <div key={test.id} className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-3">
                          {getStatusIcon(test.status)}
                          <h4 className="font-medium">{test.name}</h4>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          {getBrowserIcon(test.browser)}
                          <span>{test.browser}</span>
                          <span>•</span>
                          <span>{test.duration}ms</span>
                        </div>
                      </div>
                      
                      {test.error && (
                        <div className="bg-red-50 border border-red-200 rounded-md p-3 mt-2">
                          <p className="text-sm text-red-700">{test.error}</p>
                        </div>
                      )}
                      
                      <div className="text-xs text-gray-500 mt-2">
                        {new Date(test.timestamp).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              
              {!selectedSuite && (
                <div className="p-12 text-center text-gray-500">
                  <Monitor className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>Select a test suite from the left to view detailed results</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};