# 🏙️ Aurelia Residences | Interactive 3D Real Estate Website

*A quieter kind of city living.*

## 📌 Project Overview

Aurelia Residences is a full-stack case study for a fictional luxury residential tower. Visitors can rotate the building, select a floor, compare apartments, explore furnished rooms in 360° and request a viewing.

The experience follows one apartment from discovery to enquiry. A visitor who chooses **Apartment 6B** sees its Gallery floor plan, explores its rooms and sends the sales team a viewing request that already identifies the apartment and level.

| Project resource | Link or status |
|---|---|
| 💻 GitHub repository | [View source code](https://github.com/raja2571/-3D-Real-Estate-Website) |
| ⚙️ Live backend | [Check API health](https://3-d-real-estate-website-pearl.vercel.app/health) |
| 🌐 Frontend | Deployed to Vercel. Public website URL pending confirmation. |

---

## 🎯 Problem Statement

A buyer reading a property brochure has to connect several pieces of information: where a floor sits in the building, which apartment a drawing represents and what details to include when contacting sales.

Aurelia brings those steps into one interactive website. The selected level controls the building highlight, the apartment ID determines which plan opens, and the booking form carries that selection into the email.

## 🎯 Objectives

- Show where each of the 12 residential floors sits on a rotatable 3D tower.
- Help buyers compare apartments by area, room counts, balconies and availability.
- Make floor selection and room exploration usable with a mouse, keyboard or touchscreen.
- Deliver real viewing enquiries to a sales inbox with the visitor’s email as Reply-To.

---

## 🏢 Apartment Inventory

The tower contains **12 floors, four apartments per floor and 48 apartments**. Each apartment ID combines a level number with a position letter. For example, **6B** means position B on Level 6.

| Positions | Apartment layout | Area | Bedrooms | Bathrooms | Balconies |
|---|---|---:|---:|---:|---:|
| A and D | Terrace | 1,280 sq ft | 2 | 2 | 1 |
| B and C | Gallery | 1,720 sq ft | 3 | 2 | 2 |

A typed inventory file supplies these details across the website. On Level 6, visitors can compare the available **6A Terrace** apartment with the reserved **6B Gallery** apartment. Availability is fictional, and a viewing enquiry does not reserve a unit.

## 🏗️ Project Architecture

```mermaid
flowchart TD
    Hero["3D tower"] --> Floor["Select a floor"]
    Floor --> Apartment["Select an apartment"]
    Inventory["Typed apartment inventory"] --> Apartment
    Apartment --> Plan["Apartment plan"]
    Plan --> Tour["360° room tour"]
    Plan --> Form["Viewing request form"]
    Hero --> Form
    Form --> API["Bun + Elysia API"]
    API --> SMTP["Authenticated SMTP"]
    SMTP --> Inbox["Sales inbox"]
```

## ⚙️ Workflow and Key Features

| Stage | Visitor experience | Implementation |
|---|---|---|
| **1. Explore the tower** | Drag to rotate and scroll or pinch to zoom. | Three.js geometry creates stone slabs, glazing, bronze balconies and landscaped grounds. |
| **2. Select a level** | Choose a level and see its storey glow amber. | A single selected-level value drives the highlight and floor-plan heading. |
| **3. Compare apartments** | Hover, focus or tap a unit to see its details. | An interactive SVG shows four apartments, a corridor and a lift. |
| **4. Open a plan** | Inspect rooms, windows, doors and balconies. | The apartment’s layout ID selects the Terrace or Gallery drawing. |
| **5. Take a tour** | Look around the Living + Kitchen and Bedroom. | A camera at eye height rotates inside two furnished 3D interiors. |
| **6. Book a viewing** | Submit a general or apartment-specific enquiry. | The backend validates the form and sends the sales team an email. |

## 💻 Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | Next.js App Router, React, TypeScript, CSS Modules |
| 3D graphics | Three.js, React Three Fiber, OrbitControls |
| Floor plans | Interactive SVG |
| Backend | Bun, Elysia |
| Email | Nodemailer, Gmail SMTP |
| Data | Typed local apartment inventory |
| Hosting and version control | Vercel Hobby, Git, GitHub |

## 📂 Project Structure

```text
frontend/
  app/
    page.tsx              # Hero, navigation and general enquiries
    TowerScene.tsx        # Tower, camera controls and floor selection
    inventory.ts          # Apartment IDs, layouts and availability
    FloorOverview.tsx     # Interactive floor plan and apartment cards
    ApartmentPlan.tsx     # Terrace and Gallery drawings
    RoomTour.tsx          # Furnished interiors and camera controls
    BookingForm.tsx       # Shared viewing enquiry form
  .env.example
  package-lock.json

backend/
  src/
    index.ts              # Health endpoint and booking API
    check-smtp.ts         # SMTP authentication check
  .env.example
  bun.lock
  tsconfig.json
  vercel.json

README.md
```

---

## 🚀 Getting Started on Windows

Install Git, Node.js with npm, Bun and VS Code. The project was developed with Node.js 24 and Bun 1.4.5.

### 1. Clone and install

Run in PowerShell:

```powershell
git clone https://github.com/raja2571/-3D-Real-Estate-Website.git aurelia-residences
Set-Location .\aurelia-residences

npm.cmd ci --prefix .\frontend

Push-Location .\backend
bun install --frozen-lockfile
Pop-Location

if (!(Test-Path .\frontend\.env.local)) {
    Copy-Item .\frontend\.env.example .\frontend\.env.local
}
if (!(Test-Path .\backend\.env)) {
    Copy-Item .\backend\.env.example .\backend\.env
}

code .
```

### 2. Configure environment variables

| File | Variable | Local value or purpose |
|---|---|---|
| `frontend/.env.local` | `NEXT_PUBLIC_API_URL` | `http://127.0.0.1:4000` |
| `backend/.env` | `FRONTEND_ORIGIN` | `http://localhost:3000` |
| `backend/.env` | `PORT` | `4000` |
| `backend/.env` | `SMTP_HOST` | `smtp.gmail.com` for Gmail |
| `backend/.env` | `SMTP_PORT` | `465` for implicit TLS or `587` for STARTTLS |
| `backend/.env` | `SMTP_USER` | Authenticated sending mailbox |
| `backend/.env` | `SMTP_APP_PASSWORD` | Provider-issued app password |
| `backend/.env` | `SALES_EMAIL` | Inbox that receives viewing enquiries |

Enter private values in `backend/.env`. For Gmail, enable two-step verification and create an [app password](https://myaccount.google.com/apppasswords). Commit the `.env.example` files only.

### 3. Run the website

Open two PowerShell terminals at the repository root.

**Terminal 1 — Frontend**

```powershell
Set-Location .\frontend
npm.cmd run dev -- --port 3000
```

**Terminal 2 — Backend**

```powershell
Set-Location .\backend
bun run src/check-smtp.ts
bun run dev
```

Open [the local website](http://localhost:3000). Check that [the local health endpoint](http://127.0.0.1:4000/health) returns `{"status":"ok","service":"aurelia-backend"}`.

## 📧 Booking and Email Flow

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/health` | Reports API status |
| `POST` | `/book-viewing` | Validates and sends a viewing enquiry |

The form collects the visitor’s name, email, phone, preferred date and message. Apartment enquiries also include the apartment ID. The server derives the level from that ID and checks the requested date using India time.

The authenticated mailbox sends the email to `SALES_EMAIL`. The visitor’s address becomes **Reply-To**, so the sales team can respond directly. The form displays a loading state while sending and reports success after SMTP acceptance. If the request fails, the visitor can retry with their entries preserved.

## ☁️ Deployment on Vercel

Import the GitHub repository as **two Vercel projects**, both tracking `main`.

| Setting | Backend project | Frontend project |
|---|---|---|
| Root directory | `backend` | `frontend` |
| Framework | Elysia | Next.js |
| Install command | `bun install --frozen-lockfile` | `npm ci` |
| Build command | Framework default | `npm run build` |
| Production entry | Default app export in `src/index.ts`, Bun 1.x | Vercel-managed Next.js runtime |

1. Set the SMTP variables, `SALES_EMAIL` and `FRONTEND_ORIGIN` in the backend project. Deploy and verify `/health`.
2. Set the frontend’s `NEXT_PUBLIC_API_URL` to `https://3-d-real-estate-website-pearl.vercel.app` and deploy.
3. Set the backend’s `FRONTEND_ORIGIN` to the frontend’s stable HTTPS origin and redeploy the backend.
4. From the public website, submit a booking with a unique message. Verify the apartment, level, viewing date and Reply-To in the intended inbox.

---

## ✅ Testing and Results

| Check | Result |
|---|---|
| Frontend lint, TypeScript and production build | Passed locally |
| Desktop and mobile-sized navigation | Floor highlighting, apartment selection and room switching tested |
| Booking failure and retry | Tested locally by stopping and restarting the backend |
| Local website booking | Email delivery and Reply-To confirmed |
| Production backend | Public `/health` returned `ok` |
| Production frontend | Vercel reported a successful deployment |
| Production website booking | Final inbox and Reply-To check pending |

**Repeat the checks:** Run `npm.cmd run lint` and `npm.cmd run build` from `frontend`. Run `bun run tsc --project tsconfig.json --pretty false` from `backend`. In the browser, test levels **1, 6 and 12**, compare **6A and 6B**, switch tour rooms and submit a viewing enquiry.

## 🎨 Assets and Licences

The tower, landscaping, furniture and finishes are generated with Three.js. The floor and apartment drawings are original SVGs. The two room tours use furnished 3D interiors and require no external photographs, panorama files, textures or model downloads. Software dependencies retain their upstream licences.

## 🔭 Known Limitations and Future Enhancements

- Inventory is static, and both apartment layouts share two representative tour rooms.
- Plans are schematic. A booking email requests a viewing rather than confirming an appointment.
- Rate limits and duplicate checks are stored in memory per running backend instance. They reset on restart.
- Future enhancements could include persistent enquiry records, shared rate limiting and a sales dashboard for updating availability.

## 🎤 Seven-Minute Project Walkthrough

| Time | Demonstration |
|---|---|
| 0:00–1:00 | Introduce the property and orbit the tower. |
| 1:00–2:00 | Select three floors and explain how the highlight follows the selected level. |
| 2:00–3:30 | Compare 6A and 6B and open their respective plans. |
| 3:30–4:30 | Switch tour rooms and demonstrate the eye-level camera. |
| 4:30–6:00 | Submit a viewing request and show a test email with personal details hidden. |
| 6:00–7:00 | Show the health endpoint and explain how the two apps share public configuration while keeping SMTP credentials private. |

## 👨‍💻 Author

**Raja Reddy** · [GitHub profile](https://github.com/raja2571)
