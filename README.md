Aurelia Residences
A quieter kind of city living.

Aurelia Residences is an interactive property-sales case study for a fictional 12-storey residential tower. Visitors can orbit the building, choose a floor, compare its four apartments, explore a furnished interior and request a viewing. The sales team receives the enquiry by email and can reply directly to the visitor.
Project link	Status
GitHub repository	Source code for both apps
Production API health check	Verified response: {"status":"ok","service":"aurelia-backend"}
Frontend	Deployed to Vercel. Production website URL pending confirmation.


Local browser-to-inbox delivery and Reply-To were verified. Production browser-to-inbox delivery remains to be verified after configuring the frontend origin.
Explore the property
1. Drag the tower to orbit and scroll or pinch to zoom. Select Level 1, Level 6 or Level 12 to see the amber highlight move.
2. Choose View floor plan. Hover, focus or tap an apartment to see its ID, layout, area, room counts and availability.
3. Select Open apartment plan. The SVG shows walls, window lines, door swings and balconies. The back action preserves the selected floor.
4. Choose Take a 360° tour. Switch between Living + Kitchen and Bedroom. Drag, swipe or focus the scene and use the arrow keys.
5. Choose Book a viewing from the apartment plan to include the unit, or use the hero button for a general enquiry.
Apartments on each floor	Layout	Area	Bedrooms	Bathrooms	Balconies
A and D	Terrace	1,280 sq ft	2	2	1
B and C	Gallery	1,720 sq ft	3	2	2


For example, 6A is an available Terrace apartment. 6B is a reserved Gallery apartment. Availability is illustrative. Sending an enquiry does not reserve the unit or confirm an appointment.
Architecture
Floor selection. The Next.js App Router frontend uses TypeScript, Three.js and React Three Fiber. One reusable storey component is drawn twelve times. Its vertical position is calculated from its level number. The dropdown updates a single selected level that controls the highlight and the floor overview. Typed local inventory supplies all 48 apartment records and maps each to one of two SVG layouts.

Room tours. The exterior camera orbits a point near the centre of the tower. Indoors, the camera stays at eye height and turns in response to pointer or keyboard input. Both apartment layouts share the two representative furnished interiors.

Booking. The form posts JSON to the Bun and Elysia API. The server validates contact details, the preferred date and the optional apartment ID. It derives the floor from the ID and awaits Nodemailer’s SMTP result. The authenticated mailbox is the sender, the sales inbox is the recipient, and the visitor address is Reply-To. The UI reports success after SMTP acceptance. Inbox arrival is checked separately.
Repository guide
Path	Responsibility
frontend/app/page.tsx	Hero navigation and general viewing enquiries
frontend/app/TowerScene.tsx	Building geometry, landscaping, orbit controls and level selection
frontend/app/inventory.ts	Typed inventory, layouts and availability
frontend/app/FloorOverview.tsx, ApartmentPlan.tsx	Interactive floor overview and detailed apartment plans in the same directory
frontend/app/RoomTour.tsx, BookingForm.tsx	Room navigation and booking form in the same directory
backend/src/index.ts	API routes, validation, duplicate checks and email delivery
backend/src/check-smtp.ts	Standalone SMTP authentication check
backend/vercel.json	Bun runtime selection for Vercel
frontend/.env.example, backend/.env.example	Public configuration templates
frontend/package-lock.json, backend/bun.lock	Reproducible dependency installs


Windows setup
The project was developed with Node.js 24, npm 11 and Bun 1.4.5. Install Git and open PowerShell in VS Code. For a fresh checkout, run:
git clone https://github.com/raja2571/-3D-Real-Estate-Website.git aurelia-residences
Set-Location .\aurelia-residences
npm.cmd ci --prefix .\frontend
Push-Location .\backend
bun install --frozen-lockfile
Pop-Location
if (!(Test-Path .\frontend\.env.local)) { Copy-Item .\frontend\.env.example .\frontend\.env.local }
if (!(Test-Path .\backend\.env)) { Copy-Item .\backend\.env.example .\backend\.env }
code .
Edit the two local environment files privately. Only the frontend API URL is public. Use the hostnames below consistently because the browser origin check includes the scheme, hostname and port.
File	Variable	Local value or purpose
frontend/.env.local	NEXT_PUBLIC_API_URL	http://127.0.0.1:4000
backend/.env	PORT	4000
backend/.env	FRONTEND_ORIGIN	http://localhost:3000
backend/.env	SMTP_HOST	smtp.gmail.com for Gmail
backend/.env	SMTP_PORT	465 for implicit TLS or 587 for STARTTLS
backend/.env	SMTP_USER	Full address of the authenticated sending mailbox
backend/.env	SMTP_APP_PASSWORD	Provider-issued SMTP app password
backend/.env	SALES_EMAIL	Real inbox that receives viewing enquiries


For Gmail, enable two-step verification and generate an app password for the sending account. Enter it only into the backend’s private settings. Keep real environment files out of Git. Google App Passwords
Run locally
Open two PowerShell terminals in the repository root.

Terminal 1 — Frontend
Set-Location .\frontend
npm.cmd run dev -- --port 3000
Open the local website.

Terminal 2 — Backend
Set-Location .\backend
bun run src/check-smtp.ts
bun run dev
Open the local health check. The standalone SMTP check verifies login. The health endpoint confirms the API is running.
API
Method	Route	Purpose
GET	/health	Returns service name and status
POST	/book-viewing	Validates an enquiry and emails the sales team


The POST body includes name, email, phone, preferredDate (YYYY-MM-DD), and message (an empty string is allowed). Include apartmentId, such as 6B, for an apartment-specific enquiry. Viewing dates use India time. Successful responses include ok: true. Validation, disallowed origins, concurrent duplicates, rate limiting and SMTP failures have distinct failure responses.
Deploy on Vercel
Import the same repository twice in a personal Hobby workspace, using branch main.
Setting	Backend project	Frontend project
Root directory	backend	frontend
Framework	Elysia	Next.js
Install	bun install --frozen-lockfile	npm ci
Build	Elysia framework default	npm run build
Production entry	Default export from src/index.ts, Bun 1.x	Next.js managed runtime
Local production start	bun run start	npm.cmd run start after building


1. Add all five SMTP and sales variables to the backend project’s Production environment. Set FRONTEND_ORIGIN as well. During initial setup it can temporarily point at the local frontend.
2. Deploy the backend and open its production domain with /health appended.
3. Set the frontend’s NEXT_PUBLIC_API_URL to the backend’s HTTPS origin, without a trailing slash or route. Deploy the frontend. Changes to this public value require a frontend rebuild.
4. Copy the frontend’s stable production origin. Set that exact value as the backend’s FRONTEND_ORIGIN and redeploy the backend. Use the production domain to run the booking test below.
5. Record the frontend link in the project links table and mark live delivery verified only after the message arrives in the intended inbox.
Verification
From the frontend directory, run npm.cmd run lint and npm.cmd run build. From the backend directory, run bun run tsc --project tsconfig.json --pretty false.
Test	Expected result
Select levels 1, 6 and 12	Exactly one storey highlights, and the floor plan matches the selected level
Compare 6A and 6B	The area, room counts, availability and plan match the inventory
Use a narrow viewport and touch emulation	Tapping shows the same card as desktop hover or keyboard focus
Switch tour rooms and make a full turn	Furniture changes with the room, and the back action returns to the same apartment
Submit an empty form or invalid phone/date	Validation requests a correction
Stop the local backend, submit, restart and retry	The form retains entries and reports the outcome of the retry
Submit an apartment enquiry from the live frontend	The sales inbox receives the selected apartment, level, date, contact details and a unique test message. Reply targets the visitor
Open booking from the hero	The form displays a general enquiry without a selected apartment


Assets and limitations
The tower, landscaping, room furniture and finishes use original procedural Three.js geometry and materials. The floor and apartment drawings are original SVGs. The property scenes use no external photos, panoramas, textures or model downloads. The third-party software packages retain their upstream licences.

Inventory is static and plans are schematic. The project has no database, enquiry history or appointment calendar. The server keeps duplicate requests and rate-limit counters in memory for ten minutes. These safeguards are local to each running instance and reset on restart. SMTP acceptance confirms that the receiving server accepted a message, while final delivery can still depend on mailbox filtering.
Seven-minute walkthrough
Time	Demonstration
0:00–1:00	Introduce the fictional tower and orbit it. Explain how reusable storeys form the building.
1:00–2:00	Select levels 1, 6 and 12. Show how one level number drives both the highlight and floor plan.
2:00–3:30	Compare 6A and 6B. Open each layout and trace its data back to the inventory.
3:30–4:30	Switch between Living + Kitchen and Bedroom. Demonstrate the fixed-position tour camera.
4:30–6:00	Request a viewing for 6B. Explain validation, SMTP acceptance and Reply-To. Show the test email with personal details hidden.
6:00–7:00	Show the two Vercel projects, the health endpoint and the separation between public configuration and private credentials.
