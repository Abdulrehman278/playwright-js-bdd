const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require("../page-objects/login-page");
const { expect } = require('@playwright/test');
require('dotenv').config(); 

const loginPage = new LoginPage();

Given("I visit a login page", async function () {
  await loginPage.navigateToLoginScreen(); 
});

When("the page is loaded", async function () {
  await loginPage.isPageLoaded();
});

Then("Enter the username {string}", async function (username) {
  await loginPage.isUserNameFieldTypeable(username); 
});

Then("Enter the password {string}", async function (password) {
  await loginPage.isPasswordFieldTypeable(password);  
});

Then("Click on login button", async function () {
  await loginPage.loginClickability();  
});

Then("Ensure that hamburger button is visible on homepage", async function () {
  await loginPage.loginSuccessfull(); 
});
