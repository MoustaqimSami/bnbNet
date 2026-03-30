/* =============================
   SEED DATA FOR bnbnet
   ============================= */

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE message;
TRUNCATE TABLE conversation;
TRUNCATE TABLE reports;
TRUNCATE TABLE reviews;
TRUNCATE TABLE favorites;
TRUNCATE TABLE payment;
TRUNCATE TABLE bookings;
TRUNCATE TABLE unavailableDates;
TRUNCATE TABLE listings;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- ==================================
-- USERS 
-- ==================================
INSERT INTO users (
    first_name, last_name, preferred_name, username, about_me, avatar,
    phone_number, status, email, password, role
) VALUES
('Alison', 'Burger', 'Ali440', 'Ali',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/men/44.jpg',
 '+1-587-555-0001', 'Active', 'ali@example.com', '$2b$10$VpfhGr9iM4D1mJwxcnmx1uFjZBBJbLIqqbGpoSL7H8QMshNO3xZZC', 'Admin'),

('Ayaan', 'Khan', NULL, 'ayaan12',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/men/34.jpg',
 '+1-587-555-0002', 'Active', 'ayaan@example.com', '$2b$10$8ZpBq8w5aouJtLhVq1LLWuLhBAZCrTkYQHJc8TcTkYdV/8rDg5CWO', 'User'),

('Gabriel', 'Stone', NULL, 'gab_s',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/men/22.jpg',
 '+1-587-555-0003', 'Active', 'gabriel@example.com', '$2b$10$lTkCmqkJMHU2Fy10UCQDDeW7qS9Q2yl0buaJxYr9uGhDwSiwmAba6', 'User'),

('Mia', 'Lopez', 'Mimi', 'mia_lo',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/women/11.jpg',
 '+1-587-555-0004', 'Active', 'mia@example.com', '$2b$10$9RJiFUkHaxTyxaGlCj1O8u2FQ9pDuP9FZxnKYeT6bqPLuDNPMTnNq', 'User'),

('Oliver', 'Chen', NULL, 'oliver_c',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/men/19.jpg',
 '+1-587-555-0005', 'Active', 'oliver@example.com', '$2b$10$cZ6P5cwZp52B1qsYhxY2x.68ab1EhykHDBVmpjnpFvQjXMGIWIy4W', 'User'),

('Sarah', 'Patel', 'Sar', 'sarah_p',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/women/18.jpg',
 '+1-587-555-0006', 'Active', 'sarah@example.com', '$2b$10$6vlQqN6qH5n4u7Vo5iPGFOWKGLmQ2qV.nQkixeHfWfUx4R62NbQ1i', 'Moderator'),

('Leo', 'Martins', NULL, 'leo_m',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/men/28.jpg',
 '+1-587-555-0007', 'Active', 'leo@example.com', '$2b$10$g7u9HGhS8e4f1JEzOzR/4uNFHrYBfV.3h8Q96xG/JcQGTNf9lxkBW', 'User'),

('Emma', 'Brooks', NULL, 'emma_b',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/women/28.jpg',
 '+1-587-555-0008', 'Active', 'emma@example.com', '$2b$10$G1iXeV2uLkN.vJFBt8tBIuiev0JFAkC8WSQSNw3ckdG8k7zHsqdCK', 'User'),

('Ryan', 'Hughes', NULL, 'ryan_h',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/men/15.jpg',
 '+1-587-555-0009', 'Active', 'ryan@example.com', '$2b$10$HZRQquGtGSn8flvvGa6sMerzSJKaKbbPMMpPBHjWuqQIYf8Pz7QOe', 'User'),

('Sophia', 'Ali', NULL, 'sophia_a',
 'I’ve been hosting for over 5 years and love helping guests experience like a local. Passionate about hospitality, design, and creating memorable stays.',
 'https://randomuser.me/api/portraits/women/26.jpg',
 '+1-587-555-0010', 'Active', 'sophia@example.com', '$2b$10$wE.PC5N1DcWHc8n5iV05uuZm5MQkNYvICKaddeQ1aCImdC0t5Ptiy', 'Support');


-- ==================================
-- LISTINGS (20)  
-- ==================================
INSERT INTO listings (
    host_id, title, description,
    house_number, apartment_suite, city, state_province, country, postal_code,
    beds, baths, bedrooms, price_per_night, guest_capacity,
    propertyType, amenities, images,latitude,longitude
) VALUES
-- 1
(1, 'Villa Village',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '101', 'Suite 1', 'Calgary', 'Alberta', 'Canada', 'T2N 1N4',
 5, 3, 3, 325.00, 6, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Washer','Dryer','Heating','Air conditioning','Dedicated workspace'),
 JSON_ARRAY('https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg','https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg',
 'https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg','https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg'),51.0447, -114.0719),

-- 2
(2, 'Skyline Loft',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '102', 'Suite 2', 'Calgary', 'Alberta', 'Canada', 'T2N 1N4',
 2, 1, 1, 210.00, 3, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg','https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg'
 'https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg','https://www.cataloniahotels.com/en/blog/wp-content/uploads/2018/07/Catalonia-Bavaro-Resort_Baja.jpg'),51.0447, -114.0719),

-- 3
(3, 'Cozy Cabin',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '103', 'Suite 3', 'Canmore', 'Alberta', 'Canada', 'T1W 1A1',
 3, 2, 2, 260.00, 4, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'),51.0892, -115.3598),

-- 4
(4, 'Modern Retreat',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '104', 'Suite 4', 'Edmonton', 'Alberta', 'Canada', 'T5J 1A1',
 3, 2, 2, 285.00, 5, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'),53.5461, -113.4938),

-- 5
(5, 'Urban Studio',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '105', 'Suite 5', 'Vancouver', 'British Columbia', 'Canada', 'V5K 1Z6',
 1, 1, 1, 195.00, 2, 'Private',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1'),49.2827, -123.1207),

-- 6
(6, 'Lakeview Lodge',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '106', 'Suite 6', 'Kelowna', 'British Columbia', 'Canada', 'V1Y 6N7',
 5, 3, 4, 340.00, 8, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/04/34/ac/belizean-shores-resort.jpg?w=900&h=500&s=1'),49.8879, -119.4960),

-- 7    
(7, 'Riverside Escape',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '107', 'Suite 7', 'Calgary', 'Alberta', 'Canada', 'T2N 1N4',
 4, 2, 3, 295.00, 6, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1'),51.0447, -114.0719),

-- 8
(8, 'Luxury Condo',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '108', 'Suite 8', 'Toronto', 'Ontario', 'Canada', 'M5V 1K4',
 2, 2, 2, 360.00, 4, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/06/3d/42/2d/the-resort.jpg?w=900&h=500&s=1'),43.651070, -79.347015),

-- 9
(9, 'Downtown Suite',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '109', 'Suite 9', 'Montreal', 'Quebec', 'Canada', 'H2X 1Y4',
 1, 1, 1, 180.00, 2, 'Private',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067','https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067'
 ,'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067','https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067'),45.5017, -73.5673),

-- 10
(10, 'Mountain View Chalet',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '110', 'Suite 10', 'Banff', 'Alberta', 'Canada', 'T1L 1A9',
 4, 3, 3, 390.00, 7, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'),51.1784, -115.5708),

-- 11
(1, 'Forest Haven',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '111', 'Suite 11', 'Canmore', 'Alberta', 'Canada', 'T1W 1A1',
 3, 2, 2, 270.00, 5, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067'),51.0892, -115.3598),

-- 12
(2, 'Stylish Penthouse',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '112', 'Suite 12', 'Vancouver', 'British Columbia', 'Canada', 'V5K 1Z6',
 2, 2, 2, 380.00, 4, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067'),49.2827, -123.1207),

-- 13
(3, 'Beachside Getaway',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '113', 'Suite 13', 'Victoria', 'British Columbia', 'Canada', 'V8V 1W4',
 3, 2, 2, 310.00, 6, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'),48.4284, -123.3656),

-- 14
(4, 'Garden Cottage',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '114', 'Suite 14', 'Calgary', 'Alberta', 'Canada', 'T2N 1N4',
 2, 1, 1, 220.00, 3, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067'),51.0447, -114.0719),

-- 15
(5, 'Rustic Barn Stay',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '115', 'Suite 15', 'Okotoks', 'Alberta', 'Canada', 'T1S 1A1',
 4, 1, 2, 150.00, 4, 'Shared',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067'),50.7256, -113.9870),

-- 16
(6, 'Sunset Ridge House',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '116', 'Suite 16', 'Edmonton', 'Alberta', 'Canada', 'T5J 1A1',
 4, 3, 3, 305.00, 7, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1',
 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1',
 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1',
 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'),53.5461, -113.4938),

-- 17
(7, 'CityLight Apartment',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '117', 'Suite 17', 'Toronto', 'Ontario', 'Canada', 'M5V 1K4',
 1, 1, 1, 215.00, 2, 'Private',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067'),43.651070, -79.347015),

-- 18
(8, 'Peak Summit Cabin',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '118', 'Suite 18', 'Banff', 'Alberta', 'Canada', 'T1L 1A9',
 3, 2, 2, 345.00, 5, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'
 ,'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1','https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'),51.1784, -115.5708),

-- 19
(9, 'Serenity Stay',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '119', 'Suite 19', 'Calgary', 'Alberta', 'Canada', 'T2N 1N4',
 3, 1, 2, 140.00, 3, 'Shared',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067',
 'https://cdn1.parksmedia.wdprapps.disney.com/resize/mwImage/1/900/450/75/dam/disney-world/resorts/boulder-ridge-villas-at-wilderness-lodge/boulder-ridge-landscape-16x9.jpg?1763130924067'),51.0447, -114.0719),

-- 20
(10, 'Executive Condo',
 'Spacious family villa in a quiet Calgary neighbourhood with quick access to parks, cafes, and downtown. Great for families or small groups who want space to relax after a day out.',
 '120', 'Suite 20', 'Montreal', 'Quebec', 'Canada', 'H2X 1Y4',
 2, 2, 2, 330.00, 4, 'Entire',
 JSON_ARRAY('Wifi','Kitchen','Free parking','Heating'),
 JSON_ARRAY('https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1',
 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1',
 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1',
 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/7e/87/62/caption.jpg?w=900&h=500&s=1'),45.5017, -73.5673);



-- ==================================
-- UNAVAILABLE DATES
-- ==================================
INSERT INTO unavailableDates (listing_id, unDate, description) VALUES
(1, '2025-01-10', 'Occupied'),
(1, '2025-01-11', 'Occupied'),
(2, '2025-02-01', 'Maintenance'),
(3, '2025-03-12', 'Occupied'),
(4, '2025-04-05', 'Occupied'),
(5, '2025-05-01', 'Maintenance');


-- ==================================
-- BOOKINGS 
-- ==================================
INSERT INTO bookings (
    user_id, listing_id, guestsNo, booking_status,
    check_in_date, check_out_date, price
) VALUES
(2, 1, 2, 'PAST',    '2024-10-01 15:00:00', '2024-10-03 11:00:00', 290.00),
(3, 2, 1, 'PAST',    '2024-09-12 15:00:00', '2024-09-14 11:00:00', 140.00),
(4, 3, 4, 'PAST',    '2024-11-01 15:00:00', '2024-11-04 11:00:00', 570.00),
(5, 4, 3, 'PAST',    '2024-08-18 15:00:00', '2024-08-21 11:00:00', 675.00),
(6, 5, 1, 'PAST',    '2024-07-05 15:00:00', '2024-07-07 11:00:00', 220.00),
(7, 6, 4, 'PAST',    '2024-06-10 15:00:00', '2024-06-14 11:00:00', 960.00),

(8, 7, 1, 'UPCOMING','2025-01-20 15:00:00', '2025-01-22 11:00:00', 80.00),
(9, 8, 4, 'UPCOMING','2025-02-05 15:00:00', '2025-02-09 11:00:00', 840.00),
(1, 4, 2, 'UPCOMING','2025-03-10 15:00:00', '2025-03-14 11:00:00', 900.00),
(3, 5, 1, 'UPCOMING','2025-04-01 15:00:00', '2025-04-03 11:00:00', 220.00),
(4, 6, 2, 'UPCOMING','2025-04-12 15:00:00', '2025-04-15 11:00:00', 330.00),
(5, 8, 3, 'UPCOMING','2025-05-18 15:00:00', '2025-05-21 11:00:00', 105.00);




-- ==================================
-- PAYMENT (one per booking)
-- ==================================
INSERT INTO payment (
    bookingID, basePrice, discounts, taxes, otherFees
) VALUES
(1, 290.00,  0,   20.00,  5.00),
(2, 140.00,  0,   10.00,  0.00),
(3, 570.00, 20,   30.00,  8.00),
(4, 675.00,  0,   32.00, 12.00),
(5, 220.00,  0,   11.00,  3.00),
(6, 960.00, 50,   45.00, 15.00),
(7, 80.00,   0,    4.00,  0.00),
(8, 840.00,  0,   42.00, 18.00),
(9, 900.00, 30,   45.00, 10.00),
(10,220.00,  0,   11.00,  3.00),
(11,330.00, 10,   16.00,  5.00),
(12,105.00,  0,    6.00,  0.00);


-- ==================================
-- FAVORITES
-- ==================================
INSERT INTO favorites (user_id, listing_id) VALUES
(1, 3),
(1, 4),
(2, 1),
(3, 5),
(4, 6),
(5, 2),
(6, 8),
(7, 1),
(8, 3),
(9, 7);


-- ==================================
-- REVIEWS
-- ==================================
INSERT INTO reviews (user_id, listing_id, rating, reviewText, reviewedOn) VALUES
-- Listing 1
(2,1,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,1,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,1,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(5,1,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,1,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(7,1,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),

-- Listing 2
(8,2,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,2,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,2,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(1,2,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,2,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,2,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),

-- Listing 3
(5,3,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,3,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(7,3,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,3,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,3,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,3,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),

-- Listing 4
(2,4,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,4,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,4,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(5,4,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,4,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(7,4,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),

-- Listing 5
(8,5,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,5,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,5,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,5,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,5,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,5,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 6
(5,6,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,6,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(7,6,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,6,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,6,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,6,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 7
(2,7,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,7,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,7,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(5,7,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,7,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,7,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 8
(1,8,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,8,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,8,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,8,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,8,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,8,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 9
(1,9,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,9,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,9,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,9,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(5,9,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,9,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 10
(7,10,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,10,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,10,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,10,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(1,10,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,10,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 11
(3,11,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,11,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(5,11,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,11,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(7,11,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,11,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 12
(9,12,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,12,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(1,12,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,12,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,12,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,12,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 13
(5,13,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,13,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(7,13,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,13,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,13,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,13,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 14
(1,14,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,14,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,14,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,14,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(5,14,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,14,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 15
(7,15,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,15,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,15,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,15,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(1,15,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,15,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 16
(3,16,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,16,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(5,16,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,16,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(7,16,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,16,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 17
(9,17,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,17,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(1,17,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,17,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,17,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,17,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),      
-- Listing 18
(5,18,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,18,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(7,18,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,18,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,18,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,18,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 19
(1,19,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,19,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(3,19,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(4,19,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(5,19,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(6,19,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
-- Listing 20 
(7,20,5,'Wonderful neighborhood with easy access to restaurants and transit. The apartment was spotless and the bed incredibly comfortable. The host was friendly, responsive, and made everything smooth.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(8,20,4,'Loved the location — close to great food spots and the subway. Studio was cozy and well-kept, and the murphy bed was surprisingly comfortable. Host answered all my questions quickly.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(9,20,5,'Great spot for a short stay. Clean, quiet, and within walking distance of everything I needed. The host was extremely helpful and made check-in very simple.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(10,20,5,'Perfect little apartment in a convenient area. The bed was super comfy and the space had everything I needed. Host communication was excellent throughout the stay.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(1,20,4,'Very welcoming place with a comfortable layout. Easy access to shops and transit. The host was attentive, kind, and always quick to respond.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY)),
(2,20,5,'Fantastic stay — clean unit, cozy setup, and a great location. Loved how easy it was to get around the city. The host was very responsive and accommodating.', DATE_SUB(CURRENT_TIMESTAMP, INTERVAL FLOOR(RAND()*180) DAY));

-- ==================================
-- REPORTS
-- ==================================
INSERT INTO reports (
    reporter_id, reported_id, type, category, reportText
) VALUES
(2, 1, 'HOST',  'Facilities Issue', 'Wifi did not work on first night.'),
(3, 5, 'HOST',  'Misbehavior', 'Host replied very late.'),
(4, 7, 'GUEST', 'Hygiene/Cleanliness Issues', 'Guest left dishes dirty.');


-- Conversation between user 3 (Aman) and user 4 (Sarah)
INSERT INTO conversation (user1, user2) VALUES
(3, 4);

-- Conversation between user 1 (John) and user 2 (Emily)
INSERT INTO conversation (user1, user2) VALUES
(1, 2);

/* ===============================
   INSERT MESSAGES
   =============================== */
-- For conversation 1 (Aman & Sarah)
INSERT INTO message (conversationID, sender_id, messageText) VALUES
(1, 3, 'Hey Sarah, I saw your cabin listing. Is it available next weekend?'),
(1, 4, 'Hi Aman! Yes, it is available.'),
(1, 3, 'Great, I will book it today.');

-- For conversation 2 (John & Emily)
INSERT INTO message (conversationID, sender_id, messageText) VALUES
(2, 1, 'Hi Emily, is the condo close to the beach?'),
(2, 2, 'Yes, it is a 5 minute walk.'),
(2, 1, 'Perfect, thank you!');
