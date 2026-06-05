import { Page } from '@playwright/test';
import { createLogger } from '@utils/logger';

export class LoginPage {
    private readonly page: Page;
    private readonly log = createLogger('LoginPage');

    constructor(page: Page) {
        this.page = page;
    }

    async open() {
        this.log.info('Opening login page');
        // TODO: Implement navigation logic
    }
}
