# MERN Stack Ticketing System

A support ticket management system built with MongoDB, Express.js, React, and Node.js.

## Features

- JWT authentication and role-based access control (User, Admin, Support Agent)
- Ticket creation, assignment, comments, and status tracking
- Admin ticket management and analytics dashboards
- User and support-agent management

## Tech Stack

- **Frontend:** React, React Router, CSS
- **Backend:** Node.js and Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT
- **Password hashing:** bcryptjs

## Project Structure

```text
ticketing-system/
├── admin/   # Admin React frontend
├── client/  # Client React frontend
├── server/  # Node.js/Express backend
└── README.md
```

## Requirements

- Node.js 14 or newer
- MongoDB
- Git

## Setup

Clone the repository and install dependencies in each application directory:

```bash
git clone https://github.com/DadaKhalandar24/ticketing-system.git
cd ticketing-system

cd server
npm install
```

Create a `server/.env` file with your own values:

```dotenv
MONGODB_URI=mongodb://localhost:27017/ticketing_system
JWT_SECRET=replace-with-a-long-random-secret
SEED_ADMIN_NAME=Administrator
SEED_ADMIN_EMAIL=admin@example.com
SEED_ADMIN_PASSWORD=replace-with-a-unique-password-of-at-least-12-characters
```

Keep `.env` files and real credentials out of version control. Use unique secrets for each environment.

## Create the initial administrator

From the `server` directory, run:

```bash
npm run seed
```

The seeder requires `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`, and `MONGODB_URI`. It creates the configured administrator only when that email does not already exist. Existing accounts are not deleted, replaced, or modified. The User model hashes the password before it is stored.

## Run the applications

Start the backend from `server`:

```bash
npm run dev
```

In separate terminals, install dependencies and start the client and admin applications:

```bash
cd client
npm install
npm run dev
```

```bash
cd admin
npm install
npm run dev
```

## Run backend tests

From the `server` directory:

```bash
npm test
```
