SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

CREATE TABLE `users` (
  `id` int(11) NOT NULL PRIMARY KEY AUTO_INCREMENT,
  `name` varchar(100) NOT NULL,
  `email` varchar(50) NOT NULL,
  `password` varchar(150) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `users` (`id`, `name`, `email`, `password`) VALUES
(1, 'sena', 'sena@gmail.com', '$2b$10$hG1Yl7ef3IhyW34pgbU1OuEKviR9ZWWtAFeuUaMluvOCd/y4iRBLy'),
(2, 'lona', 'lona@gmail.com', '$2b$10$CLJ9xH9xtcursbtS0JYXrOMK8LSuNwVK8ZbcF3pj/pIHslwiGGXOO'),
(3, 'sriya', 'sriya@gmail.com', '$2b$10$SY/8TGUOTrMe7lRFCqz6WuGV9Djbu6Kg/X81q//NR8Ho9EVOZ.LSO'),
(4, 'sriya', 'sriya@gmail.com', '$2b$10$YBm0QCNgVyWgMKi5DsOLP.2nIBbhfsPyEXSBGUbJrSogqNqW3lKuG'),
(5, 'sriya', 'sriya@gmail.com', '$2b$10$9YTZl48OR7sz8auwU/TveOjZBmQK7lIbSzBK5nPT7BzCe4IqJlGOu'),
(6, 'ss', 'ss@gg.cc', '$2b$10$8czcyyNSlJYuQo72YhQ6z.yNXe09cSFcSLQeeDSY5vuZLbnRRT5W.'),
(8, 'ss', 'ss@gg.cc', '$2b$10$7pCX9Ln3MkPZlv47DHdQb..3bG5Hbl3Zdm/Pyd4R31yPO4ehNeBAe'),
(9, 'ss', 'ss@gg.cc', '$2b$10$ZGvFLQlZIi4.Jq6W9o2xpODGHaCjNNg5vLYcHdU/z2CPzhQuHSDVy'),
(10, 'ss', 'ss@gg.cc', '$2b$10$Nyh6QukhWuQ1Jv9iQ.8yF.O5RE/kH9gXg19N/duZKvAWbskft3Iym'),
(11, 'ss', 'ss@gg.cc', '$2b$10$oqmxzoGZmhZyjh3pFV3N2O3.jemFhaNYImpNZ2aDrs7oAbUq5RAP2'),
(12, 'ss', 'ss@gg.cc', '$2b$10$EL.UTH8Clc0w4.iK10KZueVaU1yw6IuxBQTH5ZDHJLKsuTB0yrZzK'),
(13, 'lo', 'lo@gg.v', '$2b$10$6CLAe4CbKPJKOrZ43voirO17as/xuk2L3JJAeCLzwGLYx5I2i7x9m'),
(14, 'hana', 'hana@gmail.com', '$2b$10$l6SDJCob8qzgAsxlnG2LeuzL3BUvdoz0WHgS1QxgLtbqI28lhwXE2'),
(15, 'ss', 'ss', '$2b$10$rhsxYZLp5Dah5mQCdze1auiJVCFhKZLs886GMCmhZPZTiG4fWou/6'),
(16, 'aa', 'aa', '$2b$10$bc.5F7xk/ttJtVBmTpHEDOLUTxmCmAqkdYDlUIoSwgPle0F0GiFLq'),
(17, 'aaaa', 'aaaa', '$2b$10$jtbXKGe5HaPArFust4PBK.tydx/jf9Z8PjDK4Mw.fPaQ0c/eEnzCG'),
(18, 'ww', 'ww', '$2b$10$yHr76oE6Sgj0xZo9C6x4Me5uSRZuPr0G7OnI1Vx5W3OLUk2sgovhe'),
(19, 'seynath', 'ss@gmail.com', '$2b$10$WMpuFvQ.T3E/mfbVDVGAJuM.FE9jgmX1ZBjiVB6/TI3eKJdVruxxS'),
(20, 'sse', 'sse@sse', '$2b$10$IX3e.8aof/hDHcym18h5.OziyfGoFlWBboldmOLWFaSJ1Ui2arQYq');

CREATE TABLE `tax` (
  `id` int(5) NOT NULL PRIMARY KEY AUTO_INCREMENT, 
  `user_id` int(11) NOT NULL,
  `description` varchar(200) NOT NULL,
  `salary` int(10) NOT NULL,
  `tax` int(10) NOT NULL,
  `homeSalary` int(10) NOT NULL,
  FOREIGN KEY (USER_ID) REFERENCES USERS (ID)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `tax` (`id`, `user_id`, `description`, `salary`, `tax`, `homeSalary`) VALUES
(2, 16, 'aa first salary', 55000, 16500, 0),
(3, 16, 'aa secsalary', 6454434, 1936330, 0),
(4, 16, 'tuyu', 50009, 15003, 0),
(5, 16, 'kok', 767678, 230303, 0),
(6, 16, 'kjkhg', 99999999, 30000000, 0),
(7, 16, 'kjkhg', 99999999, 30000000, 0),
(8, 16, 'kjkhg', 99999999, 30000000, 0),
(9, 16, 'jkjkjkj', 888888, 266666, 0),
(10, 16, 'jkjkjkj', 888888, 266666, 0),
(37, 15, 'fvsfv', 245234234, 88284324, 156949910),
(39, 15, 'sdvsdv', 314134324, 113088357, 201045967),
(41, 19, 'svsfvsf', 2342342, 843243, 1499099),
(42, 19, 'bdgbdb', 4535345, 1632724, 2902621);

COMMIT;