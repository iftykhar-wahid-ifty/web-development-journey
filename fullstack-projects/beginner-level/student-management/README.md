# Student Management System

A beginner-friendly full-stack Student Management System built to
practice Java, Spring Boot, REST APIs, MySQL, and frontend integration.

## 1. Project Overview

The Student Management System provides basic operations for managing
student records.

### Planned Features

-   Add a student
-   View all students
-   View a student by database ID
-   Update student information
-   Delete a student
-   Search students by name or student ID *(planned)*

### Student Information

  Field          Description
  -------------- ----------------------------
  `id`           Auto-generated database ID
  `fullName`     Student's full name
  `studentId`    University/student ID
  `email`        Email address
  `department`   Academic department
  `semester`     Current semester

## 2. Technology Stack

  Technology                        Purpose
  --------------------------------- ------------------------------------------
  Java 27                           Backend programming language
  Spring Boot 4.2.0                 Backend application framework
  Spring Web                        REST API development
  Spring Data JPA                   Database access and persistence
  Hibernate                         ORM implementation
  MySQL 8.0.46                      Relational database
  Maven                             Dependency and build management
  HTML                              Frontend structure
  CSS                               Frontend styling
  JavaScript                        Frontend behaviour and API communication
  Git                               Version control
  GitHub                            Remote repository hosting
  Postman                           REST API testing
  IntelliJ IDEA Community Edition   Java/Spring Boot development
  Visual Studio Code                Frontend development
  MySQL Workbench                   Database management

> Java 27 and the versions above reflect the current development
> environment. Other compatible versions may work, but have not
> necessarily been tested.

## 3. Software Installation and Initial Setup

The following tools were installed or configured for this project.

### 3.1 Java Development Kit (JDK)

-   Installed JDK 27.
-   Verified the installation from Command Prompt:

``` bash
java --version
javac --version
```

Both commands should display the installed Java version.

### 3.2 IntelliJ IDEA

-   Installed IntelliJ IDEA Community Edition.
-   Used it to create, open, run, and manage the Spring Boot backend
    project.
-   Configured IntelliJ to recognize the installed Git executable.

### 3.3 Visual Studio Code

-   Installed Visual Studio Code.
-   Reserved for frontend development using HTML, CSS, and JavaScript.

### 3.4 MySQL Server

-   Installed MySQL Server 8.0.46.
-   Configured the MySQL root account locally.
-   Added the MySQL `bin` directory to the Windows PATH.
-   Verified the installation:

``` bash
mysql --version
```

-   Tested login:

``` bash
mysql -u root -p
```

### 3.5 MySQL Workbench

-   Installed MySQL Workbench 8.0 CE.
-   Created and tested the local connection named
    `Local instance MySQL80`.
-   Created the project database:

``` sql
CREATE DATABASE student_db;
```

### 3.6 Postman

-   Installed Postman.
-   Used it to test the backend REST API endpoints.

### 3.7 Git

-   Installed Git for Windows.
-   Verified the installation:

``` bash
git --version
```

-   Configured the global Git identity:

``` bash
git config --global user.name "YOUR_NAME"
git config --global user.email "YOUR_EMAIL"
```

Replace the placeholders with your own Git identity. Do not put
passwords or access tokens in Git configuration or project files.

## 4. Spring Boot Project Setup

The backend project was generated using [Spring
Initializr](https://start.spring.io/).

### Project Configuration

  Setting         Value
  --------------- -------------------------------------------
  Project         Maven
  Language        Java
  Spring Boot     4.2.0
  Group           `com.studentmanagement`
  Artifact        `student-management`
  Package name    `com.studentmanagement.studentmanagement`
  Packaging       Jar
  Configuration   Properties
  Java            27

### Selected Dependencies

-   Spring Web
-   Spring Data JPA
-   MySQL Driver

After generating the project:

1.  Extracted the downloaded ZIP file.
2.  Opened the project in IntelliJ IDEA.
3.  Loaded the Maven project.
4.  Waited for dependency synchronization to complete.

## 5. Project Structure

The main backend package is:

``` text
src/main/java/com/studentmanagement/studentmanagement/
```

Current structure:

``` text
student-management/
├── .mvn/
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/studentmanagement/studentmanagement/
│   │   │       ├── StudentManagementApplication.java
│   │   │       ├── controller/
│   │   │       │   └── StudentController.java
│   │   │       ├── entity/
│   │   │       │   └── Student.java
│   │   │       ├── repository/
│   │   │       │   └── StudentRepository.java
│   │   │       └── service/
│   │   │           └── StudentService.java
│   │   └── resources/
│   │       ├── static/
│   │       ├── templates/
│   │       └── application.properties
│   └── test/
├── .gitignore
├── mvnw
├── mvnw.cmd
└── pom.xml
```

The frontend files will be added under `src/main/resources/static/`.

## 6. Database Configuration

The application uses a local MySQL database named `student_db`.

### `application.properties`

The database password is read from an environment variable instead of
being stored directly in the project.

``` properties
spring.application.name=student-management

# MySQL Database Configuration
spring.datasource.url=jdbc:mysql://localhost:3306/student_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

# JPA / Hibernate Configuration
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

### Configure the Environment Variable in IntelliJ IDEA

1.  Open the project in IntelliJ IDEA.
2.  Open **Run → Edit Configurations**.
3.  Select the `StudentManagementApplication` run configuration.
4.  If necessary, use **Modify options** to show the environment
    variables field.
5.  Add:

``` text
DB_PASSWORD=YOUR_LOCAL_MYSQL_ROOT_PASSWORD
```

6.  Apply the configuration and run the application.

Replace the placeholder with the password configured on your own
computer. Never commit the real password.

> The environment variable is configured locally in the IDE. Each
> developer must configure their own database password.

## 7. Running the Application

Before running the backend:

1.  Make sure the MySQL Server service is running.
2.  Confirm that the `student_db` database exists.
3.  Configure the `DB_PASSWORD` environment variable in the run
    configuration.
4.  Open the project in IntelliJ IDEA.
5.  Run `StudentManagementApplication.java`.

The backend runs at:

``` text
http://localhost:8080
```

The REST API base URL is:

``` text
http://localhost:8080/api/students
```

## 8. Current REST API Endpoints

  Method     Endpoint               Description
  ---------- ---------------------- ------------------------------
  `POST`     `/api/students`        Add a student
  `GET`      `/api/students`        Get all students
  `GET`      `/api/students/{id}`   Get a student by database ID
  `PUT`      `/api/students/{id}`   Update a student
  `DELETE`   `/api/students/{id}`   Delete a student

### Example: Add a Student

Send a `POST` request to:

``` text
http://localhost:8080/api/students
```

Example JSON body:

``` json
{
  "fullName": "Rahim Ahmed",
  "studentId": "UIU221234",
  "email": "rahim@example.com",
  "department": "CSE",
  "semester": "8th"
}
```

These endpoints have been tested using Postman.

## 9. Git Workflow

The project is managed locally using Git.

### Check the working tree

``` bash
git status
```

### Stage changes

``` bash
git add .
```

### Commit changes

``` bash
git commit -m "Describe your changes"
```

### View commit history

``` bash
git log --oneline
```

A local Git repository has been initialized and the initial backend
version has been committed.

When connecting this project to GitHub, the remote repository is
intended to remain **Private**.

## 10. Security and Important Notes

-   Never commit database passwords, API keys, access tokens, or other
    secrets.
-   Keep the real `DB_PASSWORD` value in your local environment/IDE run
    configuration.
-   Do not replace `${DB_PASSWORD}` with a real password in
    `application.properties`.
-   Review `git status` and staged changes before committing.
-   The `.gitignore` file excludes generated build output and
    IDE-specific files.

## 11. Development Progress

-   [x] Install and configure Java
-   [x] Install IntelliJ IDEA and Visual Studio Code
-   [x] Install and configure MySQL Server and Workbench
-   [x] Install Postman
-   [x] Install and configure Git
-   [x] Generate the Spring Boot project
-   [x] Create the `student_db` database
-   [x] Configure the MySQL connection
-   [x] Create the Student entity
-   [x] Create the Student repository
-   [x] Create the Student service
-   [x] Create the Student REST controller
-   [x] Test basic CRUD endpoints using Postman
-   [x] Initialize local Git repository and create the first commit
-   [ ] Create a private GitHub repository and push the project
-   [ ] Implement search by student name or student ID
-   [ ] Build the HTML/CSS/JavaScript frontend
-   [ ] Integrate frontend with backend using the Fetch API
-   [ ] Test the complete application

## 12. Future Improvements

Potential improvements for later versions:

-   Search by student name and student ID
-   Frontend form validation
-   Better API error responses and validation
-   Improved user interface and responsive design
-   Additional automated tests

------------------------------------------------------------------------

**Project status:** Backend CRUD implementation completed; frontend and
remaining features are under development.

## Screenshots

### Main Interface

![Student Management System - Main Interface](screenshots/main-interface.png)
