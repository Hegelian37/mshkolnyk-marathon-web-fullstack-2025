CREATE DATABASE IF NOT EXISTS ucode_web;
USE ucode_web;

/* 
    You can apply this file (as root) to create a database for testing.
    Starting from task 01, this database would require also status column, 
    so I advice you to pick db.sql from task 01 to generate a universal
    database for all tasks in this Sprint.
*/

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    login VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL
);
