-- Active: 1759374606181@@127.0.0.1@3306
CREATE TABLE students(  
    id INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    first_name TEXT,
    last_name TEXT,
    middle_name TEXT,
    groupId INTEGER
);

SELECT * FROM student