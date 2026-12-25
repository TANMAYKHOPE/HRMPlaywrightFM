import {Page, Locator} from "@playwright/test";
export type LocatorConfig =
|{type: 'placeholder';value: string}
|{type:'role'; role: 'button' | 'textbox' | 'link'; name: string}
|{type:'text'; value: string}
|{type:'css'; value: string}
|{type:'xpath'; value: string}
|{type:'data-testid'; value: string};

export class LocatorFactory {
    constructor(private page: Page) {}

    getLocator(config: LocatorConfig): Locator {

        switch(config.type) {
            case 'placeholder':
                return this.page.getByPlaceholder(config.value);
            case 'role':
                return this.page.getByRole(config.role, { name: config.name });
            case 'text':
                return this.page.getByText(config.value);
            case 'css':
                return this.page.locator(config.value);
            case 'xpath':
                return this.page.locator(config.value);
            case 'data-testid':
                return this.page.getByTestId(config.value);
            default:
                throw new Error(`Unsupported locator type`);
        }
    }
}