# Linkific -- URL Management Tool

**Status:** In Development

## 📌 Description

Linkific is a modern, self-hosted solution designed to help you manage,
shorten, and track URLs with ease. Built with a clean architecture and a
dependable tech stack, it offers developers a streamlined way to handle
links in their applications or internal systems.

## ✨ Features

-   🔗 Create, manage, and shorten unlimited URLs\
-   📊 Track click statistics and usage analytics\
-   🎨 Clean, responsive UI built with Vue + Tailwind\
-   🔒 Self-hosted for full control over data\
-   🏷️ Tagging system for organizing links\
-   👥 Multi-user support (optional, depending on configuration)\
-   ⚡ Fast API built using Laravel\
-   💾 MySQL-based persistent storage

## 🖼️ Screenshots

Screenshots are not embedded in this README.\
To view them, navigate to the following folder inside the project:

    Linkific\public\ss

The screenshots inside this folder are named:

-   ss-1\
-   ss-2\
-   ss-3\
-   ss-4\
-   ss-5\
-   ss-6\
-   ss-7\
-   ss-8\
-   ss-9\
-   ss-10\
-   ss-11\
-   ss-12\
-   ss-13\
-   ss-14\
-   ss-15\
-   ss-16\
-   ss-17

## 🛠️ Installation

### 1. Clone the Repository

``` bash
git clone https://github.com/your-username/linkific.git
cd linkific
```

### 2. Install Backend Dependencies

``` bash
composer install
```

### 3. Install Frontend Dependencies

``` bash
npm install
```

### 4. Configure Environment

``` bash
cp .env.example .env
```

### 5. Generate Key

``` bash
php artisan key:generate
```

### 6. Configure Database

Update `.env`:

    DB_DATABASE=linkific
    DB_USERNAME=root
    DB_PASSWORD=yourpassword

### 7. Run Migrations

``` bash
php artisan migrate
```

### 8. Build Frontend

Development:

``` bash
npm run dev
```

Production:

``` bash
npm run build
```

## 🚀 Usage

### Start the Server

``` bash
php artisan serve
```

Then open in browser:

    http://localhost:8000

## 🤝 Contributing

Contributions are welcome.\
Feel free to open issues, submit pull requests, or improve
documentation.

## 📄 License

This project is licensed under the **MIT License**.
