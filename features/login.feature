@LoginPage
Feature: Login action

Background:
    Given I visit a login page
    When the page is loaded

@Login_TC_01
Scenario Outline: Verify the user is successfully login with correct credentials
    Then Enter the username "standard_user"
    And Enter the password "testpassword"
    Then Click on login button
    Then Ensure that hamburger button is visible on homepage
