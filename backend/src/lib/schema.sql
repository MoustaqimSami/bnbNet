-- Schema for BnBNet Database
DROP DATABASE IF EXISTS bnbnet;
CREATE DATABASE bnbnet CHARACTER SET utf8mb4;
USE bnbnet;

DROP TABLE IF EXISTS message;
DROP TABLE IF EXISTS conversation;
DROP TABLE IF EXISTS reports;
DROP TABLE IF EXISTS unavailableDates;
DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS favorites;
DROP TABLE IF EXISTS payment;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS listings;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
    user_id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    preferred_name  VARCHAR(100),
    username        VARCHAR(50) UNIQUE,
    about_me        TEXT,
    avatar          TEXT,
    phone_number    VARCHAR(20),
    status          ENUM('Active', 'Banned') DEFAULT 'Active',
    email           VARCHAR(255) UNIQUE NOT NULL,
    password        VARCHAR(255) NOT NULL,
    role            ENUM('User', 'Admin', 'Moderator', 'Support', 'Maintenance') DEFAULT 'User',
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at      DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE listings (
    listing_id        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    host_id           INT UNSIGNED NOT NULL,
    title             VARCHAR(255) NOT NULL,
    description       TEXT,
    house_number      VARCHAR(50),
    apartment_suite   VARCHAR(50),
    city              VARCHAR(120),
    state_province    VARCHAR(120),
    country           VARCHAR(120),
    postal_code       VARCHAR(20),
    beds              INT UNSIGNED NOT NULL,
    baths             INT UNSIGNED NOT NULL,
    bedrooms          INT UNSIGNED NOT NULL,
    price_per_night   DECIMAL(10,2) NOT NULL CHECK (price_per_night >= 0),
    guest_capacity    SMALLINT UNSIGNED NOT NULL DEFAULT 1,
    propertyType      ENUM('Entire', 'Private', 'Shared') DEFAULT 'Entire',
    amenities         JSON NOT NULL,
    images            JSON,
    latitude          DECIMAL(9,6),
    longitude         DECIMAL(9,6),
    created_at        DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at        DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (host_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE unavailableDates (
    listing_id      INT UNSIGNED NOT NULL,
    unDate          DATE NOT NULL,
    description     ENUM('Maintenance', 'Occupied') DEFAULT 'Maintenance',
    PRIMARY KEY (listing_id, unDate),
    FOREIGN KEY (listing_id) REFERENCES listings(listing_id) ON DELETE CASCADE
);

CREATE TABLE bookings (
    booking_id      INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id         INT UNSIGNED NOT NULL,
    listing_id      INT UNSIGNED NOT NULL,
    guestsNo        INT UNSIGNED NOT NULL DEFAULT 1,
    booking_status  ENUM('PAST', 'UPCOMING') DEFAULT 'UPCOMING',
    check_in_date   DATETIME NOT NULL,
    check_out_date  DATETIME NOT NULL,
    price           DECIMAL(10,2) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (listing_id) REFERENCES listings(listing_id) ON DELETE CASCADE,
    CHECK (check_in_date <= check_out_date)
);

CREATE TABLE payment (
    paymentID       INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    bookingID       INT UNSIGNED NOT NULL,
    basePrice       DECIMAL(10,2) NOT NULL,
    discounts       DECIMAL(10,2) NOT NULL DEFAULT 0,
    taxes           DECIMAL(10,2) NOT NULL DEFAULT 0,
    otherFees       DECIMAL(10,2) NOT NULL DEFAULT 0,
    FOREIGN KEY (bookingID) REFERENCES bookings(booking_id) ON DELETE CASCADE
);

CREATE TABLE favorites (
    favorite_id     INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id         INT UNSIGNED NOT NULL,
    listing_id      INT UNSIGNED NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_listing (user_id, listing_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (listing_id) REFERENCES listings(listing_id) ON DELETE CASCADE
);

CREATE TABLE reviews (
    review_id       INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id         INT UNSIGNED NOT NULL,
    listing_id      INT UNSIGNED NOT NULL,
    rating          DECIMAL(2,1) NOT NULL CHECK (rating >= 0 AND rating <= 5),
    reviewText      VARCHAR(1250),
    reviewedOn      DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (listing_id) REFERENCES listings(listing_id) ON DELETE CASCADE
);

CREATE TABLE reports (
    ticketNo        INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    reporter_id     INT UNSIGNED NOT NULL,
    reported_id     INT UNSIGNED NOT NULL,
    type            ENUM('GUEST', 'HOST') NOT NULL,
    category        ENUM('Security Issues','Hygiene/Cleanliness Issues','Facilities Issue','Misbehavior','Property Damage','Payment Problems','Other') DEFAULT 'Other',
    reportText      VARCHAR(1250) NOT NULL,
    reportStatus    ENUM('In Progress','Pending','Resolved') DEFAULT 'In Progress',
    reportedOn      DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reporter_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (reported_id) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE conversation (
    conversationID  INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user1           INT UNSIGNED NOT NULL,
    user2           INT UNSIGNED NOT NULL,
    created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_users_diff CHECK (user1 <> user2),
    CONSTRAINT uniq_conversation_pair UNIQUE (user1, user2),
    FOREIGN KEY (user1) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (user2) REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE TABLE message (
    messageID       INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    conversationID  INT UNSIGNED NOT NULL,
    sender_id       INT UNSIGNED NOT NULL,
    messageText     VARCHAR(3000) NOT NULL,
    timeSent        DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (conversationID) REFERENCES conversation(conversationID) ON DELETE CASCADE,
    FOREIGN KEY (sender_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_message_convo_time (conversationID, timeSent)
);
