-- MC_Management_System - Complete Database Setup
-- Single file installation for Manufacturing Company Management System
-- Database: MC_Management_System
-- Version: 1.0

-- ========================================================
-- CREATE DATABASE
-- ========================================================

CREATE DATABASE IF NOT EXISTS `MC_Management_System` 
DEFAULT CHARACTER SET utf8mb4 
DEFAULT COLLATE utf8mb4_general_ci;

USE `MC_Management_System`;

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

-- ========================================================
-- STORED PROCEDURES
-- ========================================================

DELIMITER $$

CREATE PROCEDURE `add_product_stock` (
    IN `p_code` VARCHAR(50), 
    IN `p_name` VARCHAR(100), 
    IN `p_quantity` INT, 
    IN `p_batch` VARCHAR(100)
)   
BEGIN
  INSERT INTO product_stock (product_code, product_name, quantity, batch_reference)
  VALUES (p_code, p_name, p_quantity, p_batch)
  ON DUPLICATE KEY UPDATE 
    quantity = quantity + p_quantity,
    product_name = p_name,
    batch_reference = p_batch;
END$$

CREATE PROCEDURE `add_raw_material_stock` (
    IN `p_code` VARCHAR(50), 
    IN `p_name` VARCHAR(100), 
    IN `p_quantity` DECIMAL(10,2), 
    IN `p_supplier` VARCHAR(100)
)   
BEGIN
  INSERT INTO raw_material_stock (raw_material_code, raw_material_name, quantity, supplier)
  VALUES (p_code, p_name, p_quantity, p_supplier)
  ON DUPLICATE KEY UPDATE 
    quantity = quantity + p_quantity,
    raw_material_name = p_name,
    supplier = p_supplier;
END$$

CREATE PROCEDURE `remove_product_stock` (
    IN `p_code` VARCHAR(50), 
    IN `p_quantity` INT
)   
BEGIN
  DECLARE current_qty INT;
  
  SELECT quantity INTO current_qty FROM product_stock 
  WHERE product_code = p_code LIMIT 1;
  
  IF current_qty IS NOT NULL THEN
    IF current_qty >= p_quantity THEN
      UPDATE product_stock 
      SET quantity = quantity - p_quantity 
      WHERE product_code = p_code;
      SELECT TRUE AS success, 'Stock updated successfully' AS message;
    ELSE
      SELECT FALSE AS success, 'Insufficient stock' AS message;
    END IF;
  ELSE
    SELECT FALSE AS success, 'Product not found' AS message;
  END IF;
END$$

CREATE PROCEDURE `remove_raw_material_stock` (
    IN `p_code` VARCHAR(50), 
    IN `p_quantity` DECIMAL(10,2)
)   
BEGIN
  DECLARE current_qty DECIMAL(10,2);
  
  SELECT quantity INTO current_qty FROM raw_material_stock 
  WHERE raw_material_code = p_code LIMIT 1;
  
  IF current_qty IS NOT NULL THEN
    IF current_qty >= p_quantity THEN
      UPDATE raw_material_stock 
      SET quantity = quantity - p_quantity 
      WHERE raw_material_code = p_code;
      SELECT TRUE AS success, 'Stock updated successfully' AS message;
    ELSE
      SELECT FALSE AS success, 'Insufficient stock' AS message;
    END IF;
  ELSE
    SELECT FALSE AS success, 'Raw material not found' AS message;
  END IF;
END$$

DELIMITER ;

-- ========================================================
-- CREATE TABLES
-- ========================================================

-- Users table
CREATE TABLE `users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','manager','user','employee') DEFAULT 'user',
  `full_name` varchar(100) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `department` varchar(50) DEFAULT NULL,
  `status` enum('active','inactive','suspended') DEFAULT 'active',
  `last_login` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_active` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- User permissions table
CREATE TABLE `user_permissions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `role` varchar(20) NOT NULL,
  `module` varchar(50) NOT NULL,
  `permission_type` enum('read','write','delete','admin') NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_role_module_permission` (`role`,`module`,`permission_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Suppliers table
CREATE TABLE `suppliers` (
  `sid` int(10) NOT NULL AUTO_INCREMENT,
  `id` varchar(50) DEFAULT NULL,
  `name` varchar(255) NOT NULL,
  `business` varchar(255) NOT NULL,
  `address` varchar(255) NOT NULL,
  `contact` varchar(20) NOT NULL,
  `state_code` varchar(10) NOT NULL,
  `gst_no` varchar(20) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`sid`),
  UNIQUE KEY `id` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Raw material categories
CREATE TABLE `raw_material_categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_code` varchar(50) NOT NULL,
  `category_name` varchar(255) NOT NULL,
  `subcategory_code` varchar(50) NOT NULL,
  `subcategory` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `category_code` (`category_code`),
  UNIQUE KEY `subcategory_code` (`subcategory_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Raw materials table
CREATE TABLE `raw_materials` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_code` varchar(100) NOT NULL,
  `subcategory_code` varchar(100) NOT NULL,
  `raw_material_code` varchar(50) NOT NULL,
  `raw_material_name` varchar(255) NOT NULL,
  `supplier` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `raw_material_code` (`raw_material_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Raw material stock
CREATE TABLE `raw_material_stock` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `raw_material_code` varchar(50) NOT NULL,
  `raw_material_name` varchar(100) NOT NULL,
  `quantity` decimal(10,2) NOT NULL DEFAULT 0.00,
  `supplier` varchar(100) DEFAULT NULL,
  `last_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `raw_material_code` (`raw_material_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Product categories
CREATE TABLE `product_categories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_code` varchar(50) NOT NULL,
  `category_name` varchar(255) NOT NULL,
  `subcategory_code` varchar(50) NOT NULL,
  `subcategory` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Products table
CREATE TABLE `products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category_code` varchar(100) NOT NULL,
  `subcategory_code` varchar(100) NOT NULL,
  `product_code` varchar(50) NOT NULL,
  `product_name` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `product_code` (`product_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Product stock
CREATE TABLE `product_stock` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `product_code` varchar(50) NOT NULL,
  `product_name` varchar(100) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 0,
  `batch_reference` varchar(100) DEFAULT NULL,
  `last_updated` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `product_code` (`product_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Employees table
CREATE TABLE `employees` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `employee_id` varchar(50) NOT NULL,
  `name` varchar(255) NOT NULL,
  `designation` varchar(100) NOT NULL,
  `basic_salary` decimal(10,2) NOT NULL,
  `contact` varchar(15) NOT NULL,
  `email` varchar(255) NOT NULL,
  `joining_date` date NOT NULL,
  `bank_name` varchar(255) DEFAULT NULL,
  `account_number` varchar(50) DEFAULT NULL,
  `ifsc` varchar(20) DEFAULT NULL,
  `branch` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `employee_id` (`employee_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Accounts table
CREATE TABLE `accounts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `opening_balance` decimal(15,2) NOT NULL,
  `credit` decimal(15,2) DEFAULT 0.00,
  `debit` decimal(15,2) DEFAULT 0.00,
  `balance` decimal(15,2) NOT NULL,
  `closing_balance` decimal(15,2) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Credits table
CREATE TABLE `credits` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `invoice_number` varchar(50) NOT NULL,
  `order_number` varchar(50) DEFAULT NULL,
  `customer_category` varchar(50) NOT NULL,
  `name` varchar(255) NOT NULL,
  `contact` varchar(15) NOT NULL,
  `email` varchar(255) NOT NULL,
  `product_code` text DEFAULT NULL,
  `product` text NOT NULL,
  `quantity` text DEFAULT NULL,
  `gst_number` varchar(50) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `totalamount` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `invoice_number` (`invoice_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Debits table
CREATE TABLE `debits` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `voucher_number` varchar(50) NOT NULL,
  `bill_number` varchar(50) NOT NULL,
  `category` varchar(100) NOT NULL,
  `particulars` text NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `voucher_number` (`voucher_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Production tracking
CREATE TABLE `production_track` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `production_date` date NOT NULL,
  `product_code` varchar(50) NOT NULL,
  `product_name` varchar(100) NOT NULL,
  `quantity` int(11) NOT NULL,
  `status` enum('Running','Pending','Suspended','Completed','Cancelled') NOT NULL,
  `issue` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Preorders table
CREATE TABLE `preorders` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `order_date` date NOT NULL,
  `order_no` varchar(50) NOT NULL,
  `customer_category` varchar(50) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `contact` varchar(15) NOT NULL,
  `email` varchar(255) NOT NULL,
  `gst_number` varchar(50) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `product` text NOT NULL,
  `product_code` text DEFAULT NULL,
  `quantity` varchar(11) NOT NULL,
  `price` text DEFAULT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `expected_delivery` date DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_no` (`order_no`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Purchases table
CREATE TABLE `purchases` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `supplier_id` varchar(20) NOT NULL,
  `supplier_name` varchar(100) NOT NULL,
  `invoice_number` varchar(50) NOT NULL,
  `purchase_date` date NOT NULL,
  `material_code` varchar(20) NOT NULL,
  `material_name` varchar(100) NOT NULL,
  `quantity` decimal(10,2) NOT NULL,
  `purchase_amount` decimal(10,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Additional tables for comprehensive system
CREATE TABLE `deliveries` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `delivery_date` date NOT NULL,
  `delivery_number` varchar(50) NOT NULL,
  `order_no` varchar(50) NOT NULL,
  `customer_name` varchar(255) NOT NULL,
  `contact` varchar(15) NOT NULL,
  `delivery_address` text NOT NULL,
  `product` text NOT NULL,
  `product_code` text DEFAULT NULL,
  `quantity` varchar(11) NOT NULL,
  `expected_delivery` date DEFAULT NULL,
  `status` varchar(50) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `delivery_number` (`delivery_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `salary_payments` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `employee_id` varchar(50) NOT NULL,
  `employee_name` varchar(100) NOT NULL,
  `designation` varchar(100) NOT NULL,
  `salary_month` varchar(7) NOT NULL,
  `basic_salary` decimal(10,2) NOT NULL,
  `allowances` decimal(10,2) DEFAULT 0.00,
  `deductions` decimal(10,2) DEFAULT 0.00,
  `net_salary` decimal(10,2) NOT NULL,
  `payment_mode` enum('Cash','Bank Transfer','Cheque') NOT NULL,
  `txn_cheque_no` varchar(100) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Stock tracking tables
CREATE TABLE `stock_in_product` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `product_code` varchar(50) NOT NULL,
  `product_name` varchar(100) NOT NULL,
  `quantity` int(11) NOT NULL,
  `batch_reference` varchar(100) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `stock_out_product` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `product_code` varchar(50) NOT NULL,
  `product_name` varchar(100) NOT NULL,
  `quantity` int(11) NOT NULL,
  `invoice_number` varchar(20) DEFAULT NULL,
  `destination` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `stock_in_raw` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `raw_material_code` varchar(50) NOT NULL,
  `raw_material_name` varchar(100) NOT NULL,
  `quantity` decimal(10,2) NOT NULL,
  `supplier` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `stock_out_raw` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `date` date NOT NULL,
  `raw_material_code` varchar(50) NOT NULL,
  `raw_material_name` varchar(100) NOT NULL,
  `quantity` decimal(10,2) NOT NULL,
  `used_in` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- Security and logging tables
CREATE TABLE `login_attempts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `success` tinyint(1) DEFAULT 0,
  `attempted_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `user_agent` text DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `user_sessions` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `session_id` varchar(128) NOT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `expires_at` timestamp NOT NULL DEFAULT (current_timestamp() + interval 30 day),
  `is_active` tinyint(1) DEFAULT 1,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE `user_activity_log` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `activity_type` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- ========================================================
-- CREATE VIEWS
-- ========================================================

CREATE VIEW `active_users` AS 
SELECT 
    `users`.`id` AS `id`, 
    `users`.`username` AS `username`, 
    `users`.`role` AS `role`, 
    `users`.`full_name` AS `full_name`, 
    `users`.`email` AS `email`, 
    `users`.`phone` AS `phone`, 
    `users`.`department` AS `department`, 
    `users`.`last_login` AS `last_login`, 
    `users`.`created_at` AS `created_at` 
FROM `users` 
WHERE `users`.`status` = 'active' 
ORDER BY `users`.`role` ASC, `users`.`username` ASC;

CREATE VIEW `user_login_summary` AS 
SELECT 
    `u`.`username` AS `username`, 
    `u`.`full_name` AS `full_name`, 
    `u`.`role` AS `role`, 
    `u`.`last_login` AS `last_login`, 
    count(`la`.`id`) AS `total_attempts`, 
    sum(case when `la`.`success` = 1 then 1 else 0 end) AS `successful_logins`, 
    sum(case when `la`.`success` = 0 then 1 else 0 end) AS `failed_attempts` 
FROM (`users` `u` left join `login_attempts` `la` on(`u`.`username` = `la`.`username`)) 
GROUP BY `u`.`id`, `u`.`username`, `u`.`full_name`, `u`.`role`, `u`.`last_login` 
ORDER BY `u`.`last_login` DESC;

-- ========================================================
-- INSERT SAMPLE DATA
-- ========================================================

-- Default users with different roles
INSERT INTO `users` (`username`, `password`, `role`, `full_name`, `email`, `phone`, `department`, `status`, `is_active`) VALUES
('admin', '$2y$10$DB9IgpbnfML8em9QCPmskeKI1hiPVz75sW4Jh2K6B6VKv4x..Y1M2', 'admin', 'System Administrator', 'admin@mcmanagement.com', '+91-9876543210', 'IT', 'active', 1),
('manager1', '$2y$10$DB9IgpbnfML8em9QCPmskeKI1hiPVz75sW4Jh2K6B6VKv4x..Y1M2', 'manager', 'Rajesh Kumar', 'rajesh@mcmanagement.com', '+91-9876543211', 'Production', 'active', 1),
('manager2', '$2y$10$Iaz6faODqh5KLk5Ed9.Q1OpIOBn1lxvd/im21sg4ON8sYpvo6zMCG', 'manager', 'Priya Sharma', 'priya@mcmanagement.com', '+91-9876543212', 'Purchase', 'active', 1),
('user1', '$2y$10$DB9IgpbnfML8em9QCPmskeKI1hiPVz75sW4Jh2K6B6VKv4x..Y1M2', 'user', 'Amit Singh', 'amit@mcmanagement.com', '+91-9876543213', 'Sales', 'active', 1),
('employee1', '$2y$10$DB9IgpbnfML8em9QCPmskeKI1hiPVz75sW4Jh2K6B6VKv4x..Y1M2', 'employee', 'Vikash Kumar', 'vikash@mcmanagement.com', '+91-9876543215', 'Production', 'active', 1);

-- User permissions
INSERT INTO `user_permissions` (`role`, `module`, `permission_type`) VALUES
-- Admin permissions
('admin', 'users', 'admin'),
('admin', 'purchase', 'admin'),
('admin', 'production', 'admin'),
('admin', 'inventory', 'admin'),
('admin', 'sales', 'admin'),
('admin', 'Salary', 'admin'),
('admin', 'Delivery', 'admin'),
('admin', 'Employees', 'admin'),
('admin', 'PreOrder', 'admin'),
('admin', 'accounts', 'admin'),
('admin', 'reports', 'admin'),

-- Manager permissions
('manager', 'purchase', 'write'),
('manager', 'production', 'write'),
('manager', 'inventory', 'write'),
('manager', 'sales', 'write'),
('manager', 'accounts', 'write'),
('manager', 'reports', 'write'),

-- User permissions
('user', 'purchase', 'read'),
('user', 'production', 'read'),
('user', 'inventory', 'read'),
('user', 'sales', 'write'),
('user', 'accounts', 'read'),
('user', 'reports', 'read'),

-- Employee permissions
('employee', 'production', 'write'),
('employee', 'inventory', 'read'),
('employee', 'reports', 'read');

-- Sample suppliers
INSERT INTO `suppliers` (`id`, `name`, `business`, `address`, `contact`, `state_code`, `gst_no`) VALUES
('SUP001', 'ABC Polymers', 'ABC Polymers Pvt Ltd', '123 Industrial Area, City A', '9876543210', 'KA', '29ABCDE1234F1Z5'),
('SUP002', 'XYZ Chemicals', 'XYZ Chemicals Ltd', '456 Industrial Area, City B', '8765432109', 'MH', '27XYZDE5678G2Z6'),
('SUP003', 'PQR Plastics', 'PQR Plastics Co.', '789 Industrial Area, City C', '7654321098', 'TN', '33PQRDE9101H3Z7');

-- Sample raw material categories
INSERT INTO `raw_material_categories` (`category_code`, `category_name`, `subcategory_code`, `subcategory`) VALUES
('CAT001', 'Polymers', 'SUB001', 'HDPE Granules'),
('CAT002', 'Polymers', 'SUB002', 'Polypropylene (PP)'),
('CAT003', 'Polymers', 'SUB003', 'PVC Resin');

-- Sample raw materials
INSERT INTO `raw_materials` (`category_code`, `subcategory_code`, `raw_material_code`, `raw_material_name`, `supplier`) VALUES
('CAT001', 'SUB001', 'RM001', 'HDPE Granules', 'SUP001'),
('CAT002', 'SUB002', 'RM002', 'Polypropylene', 'SUP002'),
('CAT003', 'SUB003', 'RM003', 'PVC Resin', 'SUP003');

-- Sample raw material stock
INSERT INTO `raw_material_stock` (`raw_material_code`, `raw_material_name`, `quantity`, `supplier`) VALUES
('RM001', 'HDPE Granules', 500.00, 'ABC Polymers'),
('RM002', 'Polypropylene', 300.00, 'XYZ Chemicals'),
('RM003', 'PVC Resin', 200.00, 'PQR Plastics');

-- Sample product categories
INSERT INTO `product_categories` (`category_code`, `category_name`, `subcategory_code`, `subcategory`) VALUES
('PCAT001', 'Furniture', 'PSUB001', 'Chairs'),
('PCAT002', 'Furniture', 'PSUB002', 'Tables'),
('PCAT003', 'Containers', 'PSUB003', 'Bottles');

-- Sample products
INSERT INTO `products` (`category_code`, `subcategory_code`, `product_code`, `product_name`) VALUES
('PCAT001', 'PSUB001', 'PD001', 'Plastic Chair'),
('PCAT002', 'PSUB002', 'PD002', 'Plastic Table'),
('PCAT003', 'PSUB003', 'PD003', 'Plastic Bottle');

-- Sample product stock
INSERT INTO `product_stock` (`product_code`, `product_name`, `quantity`, `batch_reference`) VALUES
('PD001', 'Plastic Chair', 150, 'BATCH-001'),
('PD002', 'Plastic Table', 75, 'BATCH-002'),
('PD003', 'Plastic Bottle', 500, 'BATCH-003');

-- Sample employees
INSERT INTO `employees` (`employee_id`, `name`, `designation`, `basic_salary`, `contact`, `email`, `joining_date`, `bank_name`, `account_number`, `ifsc`, `branch`) VALUES
('EMP001', 'John Doe', 'Manager', 50000.00, '9876543210', 'john.doe@mcmanagement.com', '2023-01-15', 'State Bank of India', '1234567890', 'SBIN0001234', 'Main Branch'),
('EMP002', 'Jane Smith', 'Accountant', 40000.00, '8765432109', 'jane.smith@mcmanagement.com', '2023-02-20', 'HDFC Bank', '0987654321', 'HDFC0002345', 'City Branch'),
('EMP003', 'Alice Johnson', 'HR Executive', 35000.00, '7654321098', 'alice.johnson@mcmanagement.com', '2023-03-10', 'ICICI Bank', '1122334455', 'ICIC0003456', 'Industrial Branch');

-- Sample accounts
INSERT INTO `accounts` (`date`, `opening_balance`, `credit`, `debit`, `balance`, `closing_balance`) VALUES
('2025-06-01', 50000.00, 10000.00, 5000.00, 55000.00, 55000.00),
('2025-06-02', 55000.00, 8000.00, 2000.00, 61000.00, 61000.00),
('2025-06-03', 61000.00, 5000.00, 3000.00, 63000.00, 63000.00);

-- Sample debits
INSERT INTO `debits` (`date`, `voucher_number`, `bill_number`, `category`, `particulars`, `amount`) VALUES
('2025-06-01', 'VCH-001', 'BILL-001', 'Electricity Bill', 'Electricity charges for June', 5000.00),
('2025-06-05', 'VCH-002', 'BILL-002', 'Water Bill', 'Water charges for June', 1200.00),
('2025-06-10', 'VCH-003', 'BILL-003', 'Other', 'Office supplies purchase', 3000.00);

-- Sample credits
INSERT INTO `credits` (`date`, `invoice_number`, `customer_category`, `name`, `contact`, `email`, `product`, `quantity`, `totalamount`) VALUES
('2025-06-01', 'INV-001', 'B2B', 'ABC Manufacturing', '9876543210', 'contact@abcmfg.com', 'Plastic Chair', '50', 7500.00),
('2025-06-05', 'INV-002', 'B2C', 'John Customer', '8765432109', 'john@email.com', 'Plastic Bottle', '100', 5000.00),
('2025-06-10', 'INV-003', 'B2B', 'XYZ Industries', '7654321098', 'orders@xyzind.com', 'Plastic Table', '25', 7500.00);

-- Sample production tracking
INSERT INTO `production_track` (`production_date`, `product_code`, `product_name`, `quantity`, `status`, `issue`) VALUES
('2025-06-01', 'PD001', 'Plastic Chair', 100, 'Completed', 'No Issue'),
('2025-06-02', 'PD002', 'Plastic Table', 50, 'Running', 'No Issue'),
('2025-06-03', 'PD003', 'Plastic Bottle', 200, 'Pending', 'Machine maintenance required');

-- Sample preorders
INSERT INTO `preorders` (`order_date`, `order_no`, `customer_category`, `customer_name`, `contact`, `email`, `product`, `quantity`, `total_amount`, `expected_delivery`) VALUES
('2025-06-01', 'ORD-001', 'B2B', 'ABC Manufacturing', '9876543210', 'abc@manufacturing.com', 'Plastic Chair', '100', 15000.00, '2025-06-15'),
('2025-06-05', 'ORD-002', 'B2C', 'John Doe', '8765432109', 'john.doe@email.com', 'Plastic Bottle', '50', 2500.00, '2025-06-12'),
('2025-06-10', 'ORD-003', 'B2B', 'XYZ Industries', '7654321098', 'xyz@industries.com', 'Plastic Table', '30', 9000.00, '2025-06-20');

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;

-- ========================================================
-- DATABASE SETUP COMPLETE
-- ========================================================

SELECT 'MC_Management_System database setup completed successfully!' as 'STATUS';
