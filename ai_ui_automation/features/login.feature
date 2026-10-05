Feature: User Login
  As a user
  I want to login to the application
  So that I can access my account

  @login
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I login with username "testuserdeepagent@internalreai.com" and password "j}c1fS4e&nM-wY1"
   
    # Then I should be redirected to "/dashboard"
