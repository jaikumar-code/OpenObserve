import { Page, expect } from '@playwright/test';
import { Logger } from '../utils/logger';

// Global dashboard name – reusable across tests
export const DASHBOARD_NAME = `LineChart-${Date.now()}`;

export class DashboardPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/'); // baseURL from config
    Logger.info('Navigated to base URL');
  }

  async loginIfNeeded(email?: string, password?: string) {
    const loginVisible = await this.page
      .locator('text=Login')
      .first()
      .isVisible()
      .catch(() => false);

    if (loginVisible) {
      await this.page.fill('input[type="email"]', email || 'jaikumar.j14@gmail.com');
      await this.page.fill('input[type="password"]', password || 'Complexpass#123');
      await this.page.click('button:has-text("Login")');
      await expect(this.page.locator('text=Home')).toBeVisible();
      Logger.info('Logged in successfully');
    }
  }

  async createLineChartDashboard() {
    const name = DASHBOARD_NAME;

    // Navigate to dashboards
    await this.page.locator('a[name="dashboards"]').click();

    // Create new dashboard
    await this.page.locator('button[data-test="dashboard-add"]').click();
    await this.page.locator('input[data-test="add-dashboard-name"]').fill(name);
    await this.page.locator('input[data-test="add-dashboard-description"]').fill(name);
    await this.page.getByRole('button', { name: /Save/i }).click();

    // Add panel
    await this.page.locator('button[data-test="dashboard-if-no-panel-add-panel-btn"]').click();
    await this.page.locator('input[data-test="dashboard-panel-name"]').fill('LineChart');
    await this.page.locator('div[data-test="selected-chart-line-item"]').click();

    // Add fields to Y axis
    const fields = [
      'code',
      'kubernetes_annotations_prometheus_io_path',
      'kubernetes_annotations_prometheus_io_port',
      'kubernetes_annotations_prometheus_io_scrape',
      'kubernetes_container_image',
    ];

    for (const field of fields) {
      const row = this.page.locator(`div.field_overlay[title="${field}"]`);
      await row.scrollIntoViewIfNeeded();
      await row.hover();
      await row.locator('text="+Y"').click();
    }
    await this.page.getByRole('button', { name: /Save/i }).click();

    Logger.info(`Dashboard created: ${name}`);
  }

  async editPanel() {
    const panelName = "LineChart"; // use global name
    const dropdown = this.page.locator(
      `[data-test="dashboard-edit-panel-${panelName}-dropdown"]`
    );
    await dropdown.click();

    const editBtn = this.page.locator('[data-test="dashboard-edit-panel"]');
    await editBtn.click();

    Logger.info(`Opened edit panel for: ${panelName}`);
  }

  async editConnectNullValues() {
    await this.editPanel(); // no arg needed

    const sidebar = this.page.locator('[data-test="dashboard-sidebar"]');
    const connectToNullValues = this.page.locator(
      '[data-test="dashboard-config-connect-null-values"]'
    );

    await sidebar.click();
    await connectToNullValues.click();

    await this.page.getByRole('button', { name: /Save/i }).click();
    Logger.info('Enabled Connect Null Values on line chart');
  }

  async validateTopNWithOthers() {
    const topN = this.page.getByLabel(/top ?n/i);
    if (await topN.isVisible().catch(() => false)) {
      await topN.fill('5');
    }

    const othersToggle = this.page.getByLabel(/others/i);
    if (await othersToggle.isVisible().catch(() => false)) {
      await othersToggle.check();
    }

    await this.page.getByRole('button', { name: /apply|save/i }).click();

    const seriesItems = this.page.locator('[data-testid="legend-item"]');
    const count = await seriesItems.count();
    if (count > 5) {
      await expect(this.page.getByText(/others/i)).toBeVisible();
    }
    Logger.info('Validated Top N with Others series');
  }

  async basicChartValidations() {
    const chartContainer = this.page.locator('.grid-stack-item.gridBackground');
    await expect(chartContainer).toBeVisible();

    Logger.info('Chart validations passed');
  }
}
