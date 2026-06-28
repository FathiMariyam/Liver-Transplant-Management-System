# 🏥 Liver Transplant Management System

A full-stack web application developed to streamline liver transplant management by providing a centralized platform for managing patients, donors, hospitals, doctors, transplant requests, and transplant records. The system incorporates an intelligent donor-recipient matching mechanism that filters suitable liver transplant recipients based on blood type compatibility and age, supporting healthcare professionals in identifying eligible transplant candidates efficiently.

---

## 📌 Project Overview

Liver transplantation is a complex medical process involving multiple stakeholders, including patients, living or deceased donors, doctors, hospitals, and transplant coordinators. Managing this information manually can be time-consuming and error-prone.

The Liver Transplant Management System was developed to digitize and simplify this process by providing a secure web-based platform for managing transplant-related data. The application centralizes patient and donor information, tracks transplant records, and assists healthcare professionals in identifying compatible recipients using predefined medical criteria.

---

## ✨ Key Features

### 👤 Patient Management
- Register, update, search, and manage patient records.
- Maintain patient medical information and transplant status.
- View complete patient history.

### ❤️ Donor Management
- Register living and deceased liver donors.
- Store donor medical information.
- Maintain donor availability and transplant eligibility.

### 🎯 Donor-Recipient Matching
- Identify suitable recipients for donated livers.
- Filter recipients based on:
  - Blood type compatibility
  - Age criteria
- Improve transplant decision-making by narrowing eligible candidates.

### 👨‍⚕️ Doctor Management
- Register and manage doctor profiles.
- Assign doctors to transplant procedures.
- Maintain doctor information.

### 🏥 Hospital Management
- Register hospitals participating in transplant procedures.
- Manage hospital information.
- Associate transplant activities with respective hospitals.

### 🔄 Liver Transplant Management
- Record liver transplant requests.
- Maintain transplant history.
- Manage completed transplant records.
- Monitor transplant activities across hospitals.

### 🔐 User Authentication
- Secure login system.
- Controlled access to system functionalities.

### 📊 Dashboard
- Interactive dashboard for quick navigation.
- Easy access to patients, donors, hospitals, doctors, and transplant records.

---

## 🛠️ Technology Stack

### Frontend
- React.js
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- REST API

### Database
- MySQL

### Tools
- Visual Studio Code
- Git
- GitHub

---

## 🏗️ System Architecture

```
React Frontend
        │
 RESTful API
        │
Node.js + Express.js
        │
      MySQL
```

---

## 📂 Project Structure

```
Liver-Transplant-Management-System
│
├── Backend/
├── Frontend/
├── Databases/
├── Diagrams/
├── Screenshots/
├── README.md
└── .gitignore
```

---

## 🚀 Installation

### Clone the repository

```bash
git clone https://github.com/FathiMariyam/Liver-Transplant-Management-System.git
```

### Navigate to the project

```bash
cd Liver-Transplant-Management-System
```

### Install frontend dependencies

```bash
cd Frontend
npm install
```

### Install backend dependencies

```bash
cd ../Backend
npm install
```

### Configure the database

- Create a MySQL database.
- Import the SQL files from the **Databases** folder.
- Update the database connection settings in the backend.

### Run the backend

```bash
npm start
```

### Run the frontend

```bash
cd ../Frontend
npm start
```

---

## 📸 Screenshots

The **Screenshots** folder contains images demonstrating the system.

Suggested screenshots include:

- Login Page
- Dashboard
- Patient Management
- Donor Management
- Hospital Management
- Doctor Management
- Recipient Matching
- Liver Transplant Records

---

## 📖 Database Design

The relational database manages information related to:

- Patients
- Donors
- Doctors
- Hospitals
- Liver Transplants
- Users

The Entity Relationship Diagram (ERD) and other system diagrams are available in the **Diagrams** folder.

---

## 🚀 Future Improvements

- AI-assisted donor-recipient matching
- Organ waiting list prioritization
- Email and SMS notifications
- Medical report upload
- Dashboard analytics
- JWT-based authentication
- Cloud deployment
- Docker support

---

## 👩‍💻 Author

**Fathima Mariyam**

B.Sc. (Hons.) Information Technology Graduate  
University of Kelaniya

- GitHub: https://github.com/FathiMariyam
- LinkedIn: https://www.linkedin.com/in/fathima-mariyam

---

## 📄 License

This project was developed for educational and learning purposes.
