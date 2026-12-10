# ☁️ Cludora

**Your videos. Your cloud. Your space.**

Cludora is a cloud-based video management platform that allows authenticated users to upload, store, manage, and access their videos. It uses Cloudinary for media storage and delivery, Clerk for authentication, and PostgreSQL with Prisma ORM for managing video metadata.

## ✨ Features

- **User Authentication** – Secure sign-in and sign-up using Clerk.
- **Video Uploads** – Upload video files to Cloudinary.
- **Cloud Storage** – Store and manage video assets in the cloud.
- **Video Dashboard** – View and manage uploaded videos in one place.
- **Video Compression** – Optimize video delivery using Cloudinary transformations.
- **Video Details** – Display video title, description, duration, file size, and upload date.
- **Search** – Find uploaded videos through the dashboard.
- **Responsive UI** – Clean interface built with Tailwind CSS and DaisyUI.

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | Next.js |
| Frontend | React, TypeScript |
| Styling | Tailwind CSS, DaisyUI |
| Authentication | Clerk |
| Database | PostgreSQL (Neon) |
| ORM | Prisma |
| Media Storage | Cloudinary |
| HTTP Client | Axios |
| Date Formatting | Day.js |
| Icons | Lucide React |

## 📁 Project Structure

```text
cludora/
├── prisma/
├── public/
├── src/
│   ├── app/
│   │   ├── (app)/
│   │   ├── api/
│   │   ├── sign-in/
│   │   ├── sign-up/
│   │   ├── icon.png
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   ├── lib/
│   ├── generated/
│   └── proxy.ts
├── .env
├── package.json
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/rainanirmal/cloudora.git
```

### 2. Navigate to the project

```bash
cd cloudora
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and add the required credentials:

```env
DATABASE_URL="your_neon_postgresql_connection_string"

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="your_clerk_publishable_key"
CLERK_SECRET_KEY="your_clerk_secret_key"

CLOUDINARY_CLOUD_NAME="your_cloudinary_cloud_name"
CLOUDINARY_API_KEY="your_cloudinary_api_key"
CLOUDINARY_API_SECRET="your_cloudinary_api_secret"
```

Use your own credentials. Never commit your `.env` file or expose secret keys.

### 5. Generate Prisma Client

```bash
npx prisma generate
```

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database

Cludora uses **PostgreSQL hosted on Neon** with **Prisma ORM** to manage application data.

The database stores video information such as:

- Video title and description
- Cloudinary public ID
- Original and compressed file sizes
- Video duration
- Uploader information
- Creation and update timestamps

## ☁️ Media Storage

Cludora uses Cloudinary to store and deliver uploaded videos. Video metadata is maintained in the PostgreSQL database, while the actual media files are stored in Cloudinary.

## 🚀 Deployment

The application is deployed using **Vercel**.

Live Demo: [https://cludora.vercel.app/](https://cludora.vercel.app/)

## 📌 Future Scope

- Improved video management capabilities
- Additional video organization options
- Further performance and user experience improvements

## 👨‍💻 Author

**Nirmal Raina**

- GitHub: [@rainanirmal](https://github.com/rainanirmal)
- LinkedIn: [rainanirmal](https://linkedin.com/in/rainanirmal)

---

<p align="center">
  Built with ☁️ and 💜
</p>