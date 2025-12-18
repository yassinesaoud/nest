# Nest Vehicules API (TypeORM + MongoDB + Socket.IO)

<p>
  <a href="https://github.com/yassinesaoud/nest.git"><img src="https://img.shields.io/badge/GitHub-Repository-black" alt="GitHub" /></a>
  <img src="https://img.shields.io/badge/NestJS-11-red" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeORM-0.3-blue" alt="TypeORM" />
  <img src="https://img.shields.io/badge/MongoDB-Database-green" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Socket.IO-Realtime-black" alt="Socket.IO" />
</p>

Repository: https://github.com/yassinesaoud/nest.git

## Features

- **CRUD Vehicules** (create, list, get by id, update, delete)
- **Search** by `brand` and/or `model`
- **Rent calculation** (`pricePerDay * days`)
- **Recent vehicles** (`year > 2020`)
- **Count available** vehicles
- **Realtime notification (Socket.IO)** when a vehicle becomes unavailable
- **DTO validation** via global `ValidationPipe`
- **Static test page** served at `/public/index.html` to test Socket.IO

## Tech Stack

- **NestJS**
- **TypeORM** (MongoDB)
- **MongoDB**
- **Socket.IO** (`@nestjs/websockets`, `socket.io`)
- **class-validator / class-transformer**

## Requirements

- Node.js (v18+ recommended)
- MongoDB running locally on `mongodb://localhost:27017/locationA`

## Install

```bash
npm install
```

## Run

```bash
# dev (watch)
npm run start:dev
```

If port `3000` is already in use:

```powershell
$env:PORT=3001; npm run start:dev
```

## Quick check

- `GET /` returns: `Hello World!`

## API Endpoints

Base URL: `http://localhost:3000`

| Method | Route | Description |
|---|---|---|
| POST | `/vehicules/create` | Create a vehicle (DTO validation) |
| GET | `/vehicules/showVehicules` | List all vehicles |
| GET | `/vehicules/showVehicules/:id` | Get by id |
| PUT | `/vehicules/UpdateVehicule/:id` | Update by id |
| DELETE | `/vehicules/DeleteVehicule/:id` | Delete by id |
| GET | `/vehicules/search?brand=...&model=...` | Search |
| POST | `/vehicules/calculateRent/:id` | Calculate rent |
| GET | `/vehicules/recent` | Vehicles where year > 2020 |
| GET | `/vehicules/total` | Count available |
| PUT | `/vehicules/unavailable/:id` | Mark unavailable + emit Socket.IO event |

### Example JSON (Create)

```json
{
  "brand": "Toyota",
  "model": "Corolla",
  "year": 2022,
  "pricePerDay": 50,
  "available": true
}
```

### Validation rules (Create)

- `year >= 2000`
- `pricePerDay >= 1`

## Socket.IO Notification

When calling:

`PUT /vehicules/unavailable/:id`

The backend emits this event to all connected clients:

- **Event**: `vehicule.unavailable`
- **Payload**:

```json
{
  "id": "<vehiculeId>",
  "brand": "...",
  "model": "..."
}
```

## Socket Test Page

Open in browser:

`http://localhost:3000/public/index.html`

Then call:

`PUT http://localhost:3000/vehicules/unavailable/:id`

and watch the browser console for the realtime notification.
