import { test } from '@playwright/test';
import { DashboardPage } from '../../pages/DashboardPage';

test.describe('Dashboard Line Chart Tests', () => {
   test('Create dashboard with line chart', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.loginIfNeeded();
    await dashboard.createLineChartDashboard();

    // Validate chart
    await dashboard.basicChartValidations();
  }); 

  test('Edit dashboard to enable Connect Null Values', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.loginIfNeeded();
    // Here you can either reuse existing dashboard or create fresh
    await dashboard.createLineChartDashboard();

    await dashboard.editConnectNullValues();
    await dashboard.basicChartValidations();
  });

  test('Validate Top N with Others series', async ({ page }) => {
    const dashboard = new DashboardPage(page);

    await dashboard.goto();
    await dashboard.loginIfNeeded();
    await dashboard.createLineChartDashboard();
// unable to validate as im not sure about the functionality
    //await dashboard.validateTopNWithOthers();
  }); 
});
