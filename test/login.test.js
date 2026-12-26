const assert = require('node:assert/strict');
const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');


const selectors = {
    username: By.css('#txt-username'),
    password: By.css('#txt-password'),
    submit: By.css('#btn-login'),
};

const waitMs = 20000;

describe('Login Katalon CURA', function () {
    this.timeout(90000);

    let driver;
    let loginUrl;
    let username;
    let password;
    const results = [];

    before('Siapkan URL dan akun demo', function () {
        loginUrl = new URL('/profile.php#login', process.env.BASE_URL || 'https://katalon-demo-cura.herokuapp.com/').href;
        username = process.env.TEST_USERNAME || 'John Doe';
        password = process.env.TEST_PASSWORD || 'ThisIsNotAPassword';
    });

    beforeEach('Buka halaman login dalam sesi Chrome baru', async function () {
        const options = new chrome.Options().addArguments('--window-size=1280,900');
        if (process.env.HEADLESS !== '0') options.addArguments('--headless=new');
        if (process.env.CHROME_BINARY) options.setChromeBinaryPath(process.env.CHROME_BINARY);

        const builder = new Builder().forBrowser('chrome').setChromeOptions(options);
        if (process.env.CHROMEDRIVER_PATH) {
            builder.setChromeService(new chrome.ServiceBuilder(process.env.CHROMEDRIVER_PATH));
        }

        driver = await builder.build();
        await driver.manage().setTimeouts({ pageLoad: 35000 });
        await driver.get(loginUrl);
        await visible(selectors.username);
        await visible(selectors.password);
        await visible(selectors.submit);
    });

    afterEach('Catat hasil dan tutup sesi Chrome', async function () {
        results.push(this.currentTest.state === 'passed');
        if (driver) {
            const currentDriver = driver;
            driver = undefined;
            await currentDriver.quit();
        }
    });

    after('Tampilkan ringkasan suite', function () {
        const passed = results.filter(Boolean).length;
        console.log(`  Ringkasan: ${passed}/${this.test.parent.tests.length} skenario lulus.`);
    });

    async function visible(locator) {
        const element = await driver.wait(until.elementLocated(locator), waitMs);
        return driver.wait(until.elementIsVisible(element), waitMs);
    }

    async function submitLogin(inputUsername, inputPassword) {
        if (inputUsername) await (await visible(selectors.username)).sendKeys(inputUsername);
        if (inputPassword) await (await visible(selectors.password)).sendKeys(inputPassword);
        await (await visible(selectors.submit)).click();
    }

    it('TC01 - Login berhasil dan formulir Make Appointment tampil', async function () {
        await submitLogin(username, password);
        await visible(By.id('combo_facility'));
        assert.equal(new URL(await driver.getCurrentUrl()).hash, '#appointment');
    });

    async function expectRejected() {
        const feedback = await visible(By.css('#login p.text-danger'));
        assert.match(await feedback.getText(), /login failed/i);
        await visible(selectors.username);
    }

    it('TC02 - Login ditolak ketika password salah', async function () {
        await submitLogin(username, 'password-salah-untuk-pengujian');
        await expectRejected();
    });

    it('TC03 - Login ditolak ketika username salah', async function () {
        await submitLogin('akun-demo-tidak-valid', password);
        await expectRejected();
    });

    it('TC04 - Login ditolak ketika username kosong', async function () {
        await submitLogin('', password);
        await expectRejected();
    });

    it('TC05 - Login ditolak ketika password kosong', async function () {
        await submitLogin(username, '');
        await expectRejected();
    });
});
