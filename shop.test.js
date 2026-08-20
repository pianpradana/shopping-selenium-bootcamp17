const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("E-Commerce Flow", function () {
    let driver;
    this.timeout(40000);

    before(async function () {
        driver = await new Builder().forBrowser("chrome").build();
        await driver.manage().window().maximize();
    });

    it("1. User ke halaman login dan masuk ke dashboard", async function () {
        await driver.get("https://belajar-bareng.onrender.com/");
        
        await driver.wait(until.elementLocated(By.xpath("//input[@placeholder='Username']")), 10000).sendKeys("admin");
        await driver.findElement(By.xpath("//input[@placeholder='Password']")).sendKeys("admin");
        await driver.findElement(By.xpath("//button[normalize-space()='Sign in']")).click();
        
        await driver.wait(until.elementLocated(By.className("shop-btn")), 10000).click();
        
        await driver.wait(until.urlContains("Shop"), 10000);
        assert.strictEqual(await driver.getCurrentUrl(), "https://belajar-bareng.onrender.com/Shop");
        await driver.sleep(1000);
    });

    it("2. User ke halaman shop dan add barang ke cart", async function () {
        await driver.wait(until.elementLocated(By.xpath("//button[@data-testid='add-to-cart-7']")), 10000).click();
        await driver.wait(until.elementLocated(By.xpath("//div[@data-testid='cart-button']")), 5000).click();

        await driver.wait(until.elementLocated(By.xpath("//button[normalize-space()='+']")), 5000).click();
        await driver.findElement(By.xpath("//button[normalize-space()='Checkout']")).click();
        await driver.sleep(1000);
    });

    it("3. User mengisi form checkout dan isi captcha", async function () {
        await driver.wait(until.elementLocated(By.xpath("//input[@placeholder='Enter name']")), 5000).sendKeys("Alfian Rifqi Pradana");
        await driver.findElement(By.xpath("//input[@placeholder='Enter email']")).sendKeys("alfianpradana4@gmail.com");
        await driver.findElement(By.xpath("//input[contains(@placeholder, 'address')] | //textarea[contains(@placeholder, 'address')]")).sendKeys("Tangerang Selatan");

        const label = await driver.findElement(By.xpath("//label[@class='captcha-label'] | //span[@data-testid='captcha-question']"));
        const words = (await label.getText()).split(" ");

        const x = parseInt(words[2]);
        const y = parseInt(words[4].replace("?", ""));
        
        await driver.findElement(By.xpath("//input[@placeholder='Enter answer']")).sendKeys((x + y).toString());
        await driver.findElement(By.xpath("//input[@type='checkbox']")).click();


        try {
            await driver.wait(until.elementLocated(By.xpath("//button[normalize-space()='OK']")), 2000).click();
        } catch (e) {}

        await driver.findElement(By.xpath("//button[normalize-space()='Submit']")).click();
        await driver.sleep(1000);

        //Get booking code 

        const el = await driver.wait(until.elementLocated(By.xpath("//strong[@data-testid='booking-code']")), 10000);
        const code = await el.getText();
        
        console.log(`\n Booking Code adalah ${code}\n`);
        assert.ok(code);
        await driver.sleep(1000);
    });



    after(async function () {
        await driver.quit();
    });
});
