# Uptick Frontend

Frontend application untuk sistem manajemen tiket built with React.

## Table of Contents
- [Setup](#setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#cara-menjalankan)
- [Dummy Accounts](#akun-dummy)
- [Tech Stack](#tech-stack)
- [Core Libraries](#core-libraries)

## Setup

### Prerequisites
- Node.js 18+
- Yarn package manager

### Installation

1. Clone repository
```bash
git clone <repository-url>
cd fe
```

2. Install dependencies
```bash
yarn install
```

## Environment Variables

1. Copy file `.env.example` menjadi `.env`
```bash
cp .env.example .env
```

2. Sesuaikan konfigurasi di `.env`:
   - **VITE_API_BASE_URL**: Base URL API backend (contoh: `http://localhost:8000/api`)
   - **VITE_REVERB_APP_KEY**: Reverb app key untuk real-time notifications
   - **VITE_REVERB_HOST**: Host Reverb (contoh: `localhost`)
   - **VITE_REVERB_PORT**: Port Reverb (contoh: `8080`)

## Cara Menjalankan

Development mode dengan hot reload:
```bash
yarn dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## Tech Stack

### ReactJS
Framework JavaScript untuk membangun user interface dengan component-based architecture, memungkinkan pembuatan UI yang dinamis dan interactive.

### ShadCN UI
Library komponen UI yang dibangun atas Radix UI dan Tailwind CSS, menyediakan komponen siap pakai dengan styling yang konsisten dan customizable.

### Tanstack Query
Library untuk state management data async (fetching, caching, updating), menangani loading states, errors, dan background refetching otomatis.

### Tanstack Form
Framework form management untuk validasi form, state management, dan submission handling dengan support untuk nested fields dan complex validation rules.

### Tanstack Router
Modern routing library untuk React yang menyediakan type-safe routing, nested routing, dan query parameter management dengan excellent performance.

### Tanstack Table
Headless UI library untuk membangun data tables dengan features seperti pagination, sorting, filtering, dan column visibility management.

### Zustand
Lightweight state management library yang sederhana namun powerful, digunakan untuk global state seperti authentication dan user preferences.

## Core Libraries

### Axios
HTTP client library untuk membuat API requests ke backend dengan interceptor support untuk authentication dan error handling.

### Sonner
Toast notification library untuk menampilkan success messages, errors, dan user feedback dengan UI yang modern dan smooth animations.

### Zod
TypeScript-first schema validation library untuk validasi form input dan API responses dengan error messages yang detail.

### Laravel Echo
Real-time communication library untuk subscribing ke Laravel broadcasting channels, memungkinkan real-time notifications dan updates.

### Pusher JS
WebSocket service untuk mendukung real-time features, bekerja dengan Laravel Echo untuk live notifications dan data synchronization.

### ESLint
JavaScript linter yang menganalisis code untuk menemukan bugs, style issues, dan enforcing coding standards consistency.

### Prettier
Code formatter untuk mengotomasi code formatting, memastikan semua file memiliki style yang konsisten dan readable.
