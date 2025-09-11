INSERT INTO users (name, email, password, role)
VALUES
 ('Host User','host@example.com','$2a$10$8o5p0n1s.k1Efu2nrd6yte5hI3b6B6yHh7y2E2N2u7m3q6p7H8H6G','HOST'), -- pwd: host123
 ('Normal User','user@example.com','$2a$10$8o5p0n1s.k1Efu2nrd6yte5hI3b6B6yHh7y2E2N2u7m3q6p7H8H6G','USER'); -- pwd: host123

INSERT INTO events (title, description, location, date, price, capacity, image_url, category, host_id)
VALUES
 ('Tech Summit','Talks & networking','Bengaluru','2025-12-03 10:00:00',0,200,NULL,'Conference',1),
 ('Music Night','Indie vibes','Mumbai','2025-11-15 19:00:00',499,150,NULL,'Concert',1);
