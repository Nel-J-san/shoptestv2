# Automated QA Testing Framework for Web Applications

A comprehensive testing framework demonstrating modern QA automation practices for web applications. Features a sample e-commerce application with complete test coverage including UI, API, and cross-browser testing.

## 🚀 Features

### Sample Application
- **E-commerce Demo**: Complete shopping experience with product catalog, cart, and checkout
- **User Authentication**: Login system with form validation
- **Responsive Design**: Mobile-first design with modern UI components
- **Real-time Cart Management**: Add, remove, and update items with live totals

### Testing Framework
- **Cross-Browser Testing**: Automated tests across Chrome, Firefox, Safari, and mobile browsers
- **UI Testing**: End-to-end user journey testing with Playwright
- **API Testing**: Backend validation and data integrity checks
- **Unit/Integration Testing**: Component-level testing with Vitest
- **Data-Driven Testing**: Parameterized tests with multiple datasets
- **Visual Testing**: Screenshot comparisons and regression detection

### CI/CD Integration
- **GitHub Actions**: Automated test execution on code changes
- **Multi-Environment Testing**: Staging and production validation
- **Performance Monitoring**: Lighthouse integration for web vitals
- **Test Reporting**: Detailed HTML reports with failure analysis
- **Coverage Reports**: Code coverage tracking and reporting

### Dashboard & Reporting
- **Real-time Dashboard**: Live test execution status and results
- **Test Analytics**: Historical trends and failure analysis
- **Cross-Browser Results**: Comparison across different browsers
- **Performance Metrics**: Load times and resource usage tracking

## 🛠 Technology Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Testing**: Playwright + Vitest + MSW (Mock Service Worker)
- **CI/CD**: GitHub Actions
- **Reporting**: Allure + HTML reporters
- **Performance**: Lighthouse CI

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd qa-testing-framework

# Install dependencies
npm install

# Install Playwright browsers
npm run playwright:install
```

## 🚦 Getting Started

### Running the Application
```bash
# Start development server
npm run dev

# Access the application
open http://localhost:5173

# Access test dashboard
open http://localhost:5173/test-dashboard
```

### Running Tests

#### Unit Tests
```bash
# Run unit tests
npm run test:unit

# Run with coverage
npm run test:coverage

# Watch mode for development
npm run test:unit:watch
```

#### End-to-End Tests
```bash
# Run all E2E tests
npm run test:e2e

# Run with UI mode
npm run test:e2e:ui

# Debug specific tests
npm run test:debug
```

#### API Tests
```bash
# Run API tests
npm run test:api
```

#### All Tests
```bash
# Run complete test suite
npm run test:all
```

## 🧪 Test Structure

```
tests/
├── e2e/                    # End-to-end tests
│   ├── homepage.spec.ts    # Homepage functionality
│   ├── cart.spec.ts        # Shopping cart tests
│   ├── auth.spec.ts        # Authentication tests
│   └── checkout.spec.ts    # Checkout process tests
├── api/                    # API integration tests
│   ├── products.test.ts    # Product API tests
│   ├── auth.test.ts        # Authentication API
│   └── orders.test.ts      # Order management API
├── utils/                  # Test utilities and helpers
│   └── test-data.ts        # Test data generators
└── setup.ts               # Test environment setup
```

## 📊 Test Coverage

### Functional Testing
- ✅ User Registration & Authentication
- ✅ Product Search & Filtering
- ✅ Shopping Cart Management
- ✅ Checkout Process
- ✅ Form Validation
- ✅ Error Handling

### Cross-Browser Testing
- ✅ Chrome (Desktop & Mobile)
- ✅ Firefox
- ✅ Safari/WebKit
- ✅ Mobile Responsive Design

### API Testing
- ✅ Product Catalog API
- ✅ User Authentication API
- ✅ Order Management API
- ✅ Data Validation
- ✅ Error Response Handling

### Performance Testing
- ✅ Page Load Times
- ✅ Core Web Vitals
- ✅ Accessibility Compliance
- ✅ SEO Best Practices

## 📈 CI/CD Pipeline

The framework includes a comprehensive GitHub Actions workflow:

```yaml
# Triggered on: Push to main/develop, Pull Requests
Jobs:
  - Unit & Integration Tests
  - End-to-End Tests  
  - API Tests
  - Cross-Browser Tests
  - Performance Tests (Lighthouse)
```

### Pipeline Features
- **Parallel Execution**: Tests run concurrently for faster feedback
- **Browser Matrix**: Tests across multiple browser combinations
- **Artifact Storage**: Test reports and screenshots preserved
- **Coverage Reporting**: Code coverage uploaded to Codecov
- **Performance Budgets**: Lighthouse performance thresholds

## 📝 Test Data Management

### Data-Driven Testing
```javascript
// Example: Multiple user scenarios
const testUsers = [
  { email: 'customer@test.com', role: 'customer' },
  { email: 'admin@test.com', role: 'admin' },
  { email: 'guest@test.com', role: 'guest' }
];

testUsers.forEach(user => {
  test(`Login flow for ${user.role}`, async ({ page }) => {
    // Test implementation
  });
});
```

### Mock Data Generation
- **Dynamic Test Data**: Generated on-demand to avoid test conflicts
- **Realistic Datasets**: Product catalogs, user profiles, order data
- **Boundary Testing**: Edge cases and validation scenarios

## 🎯 Best Practices Implemented

### Test Architecture
- **Page Object Model**: Reusable page abstractions
- **Test Data Separation**: Centralized test data management
- **Modular Design**: Independent, maintainable test suites
- **Error Handling**: Robust failure recovery and reporting

### Code Quality
- **TypeScript**: Strong typing for test reliability
- **Linting**: ESLint configuration for code consistency
- **Documentation**: Comprehensive inline and README documentation
- **Version Control**: Git hooks for pre-commit test validation

## 📊 Reporting & Monitoring

### Test Dashboard
- **Real-time Status**: Live test execution monitoring
- **Historical Trends**: Test success/failure patterns over time
- **Browser Breakdown**: Results segmented by browser/device
- **Performance Metrics**: Test execution times and resource usage

### Report Formats
- **HTML Reports**: Interactive test result exploration
- **JUnit XML**: Integration with CI/CD systems
- **JSON**: Programmatic result processing
- **Screenshots**: Visual failure documentation

## 🔧 Configuration

### Playwright Configuration
```javascript
// playwright.config.ts
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'test-results/html-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
  ],
});
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Write tests for new functionality
4. Ensure all tests pass (`npm run test:all`)
5. Commit changes (`git commit -m 'Add amazing feature'`)
6. Push to branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 📋 Test Credentials

For testing the login functionality:
- **Email**: test@example.com
- **Password**: password

## 🔗 Links

- [Live Demo](http://localhost:5173) - Sample e-commerce application
- [Test Dashboard](http://localhost:5173/test-dashboard) - QA testing interface
- [Playwright Documentation](https://playwright.dev/)
- [Vitest Documentation](https://vitest.dev/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ for demonstrating modern QA automation practices**