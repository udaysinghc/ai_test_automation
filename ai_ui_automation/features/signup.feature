Feature: User Sign Up
  As a user
  I want to sign up to the application
  So that I can access my account

  @signup
  Scenario: Successful login with signup page
    Given I am on the login page
    When I login with username "testuserdeepagent@internalreai.com" and password "j}c1fS4e&nM-wY1"
     # Then I should be redirected to "/dashboard"


@otherUser
  Scenario: Successful login otheruser 
    Given I am on the login page
    When I login with username "testuse81812@internalreai.com" and password "Admin@12345"
    Then I should see  chat iput  search box


