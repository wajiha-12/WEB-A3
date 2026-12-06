Members:
Wajiha Abbasi  24i-2059
Hanaa Sajid    24i-2029
Afnan Abbas    24I-2018

Group No: 25
Topic: Pet adoption (56)

Description:
FurEver lets customers adopt or rehome pets and book vet appointments. it lets vets approve and complete those appointments and lets admins manage pets, vets and customers

How to run:
1. npm install
2. Copy .env.example to .env, then set DATABASE_URL and AUTH_SECRET (generate one with: npx auth secret)
3. npx prisma db push
4. npx prisma db seed
5. npm run dev

Database(MongoDB + Prisma)
we used mongo db compass. Prisma does not support migrations for MongoDB, so there is no prisma/migrations folder and "npx prisma migrate dev" is not used. The schema in prisma/schema.prisma is applied with "npx prisma db push" instead and it is the single source of truth. The seed script is prisma/seed.ts.

Test logins arecreated by the seed
Admin: admin@furever.com /Admin@123

Vet: ayesha@furever.com / Vet@1234  
kamran@furever.com is deactivated

Customer: sara@example.com / User@1234
omar@example.com is banned

Backend overview
Stack: Next.js App Router, React, TypeScript, Tailwind, Prisma, MongoDB, Auth.js (Credentials, JWT session), bcryptjs, zod.

6 models: User, CustomerProfile, VetProfile, Speciality, Pet, Appointment. 

One-to-many: User to Pets, User to Appointments, Pet to Appointments

Many-to-many: VetProfile and Speciality.

Request path: proxy.ts turns away logged-out users and wrong roles before a page loads. Then every Server Component, Route Handler and Server Action checks the session and role again (lib/session.ts, lib/services.ts). The role and ban status are read from the database on every request.


Server Components that read the database: app/layout.tsx (session and page data) and app/adopt/[id]/page.tsx.


Server Actions (app/actions.ts): login, signup, logout, adopt, add/update/remove pet, add/deactivate/update vet, ban, update profile, book/cancel/reschedule/approve/reject/complete appointment.

Business logic is in lib/services.ts and is shared by the Route Handlers and the Server Actions, so a rule cannot be skipped by using the other one.

Validation: lib/validation.ts (zod). Same rules as the forms, repeated on the server.

Secrets live in .env (ignored by git). Responses never include password hashes. Unexpected errors return a plain message and are logged on the server only.

Loading and error screens: app/loading.tsx, app/error.tsx, app/global-error.tsx, app/adopt/loading.tsx, app/adopt/[id]/loading.tsx.

Who can open which page (proxy.ts)
Public: /, /adopt, /adopt/[id], /about, /welcome, /login and /signup (logged-in users are sent to their dashboard)
Customer only: /customer, /adopted-pets, /rehome, /book-appt, /upcoming-appt, /cancel-appt, /modify-appt, /profile
Vet only: /vet and everything under it
Admin only: /admin and everything under it
Logged out users are sent to /login?callbackUrl=<page> and return to that page after login. Other roles are sent to their own dashboard.

API endpoints
Errors always look like { "error": "message" }. Codes: 200/201 success, 400 invalid input, 401 not logged in, 403 not allowed, 404 not found, 409 conflict, 500 server error.

GET    /api/pets                  Public    Query: q, species, status, sort (name,-name,age,-age,newest), page, limit. Returns { items, total, page, limit, totalPages }
POST   /api/pets                  Admin or customer    Body: name, species, breed, age, status, description. A customer's pet is saved as Pending (rehoming request)
GET    /api/pets/:id              Public    Returns the pet
PUT    /api/pets/:id              Admin     Body: any pet fields
PATCH  /api/pets/:id              Admin     Body: any pet fields
DELETE /api/pets/:id              Admin     Removes the pet and its appointments
POST   /api/pets/:id/adopt        Customer  Body: phone, address. 409 if already taken
GET    /api/vets                  Public    Returns all vets
POST   /api/vets                  Admin     Body: name, email, password, speciality, experienceYears, phoneNumber, bio
GET    /api/vets/:id              Public    Returns one vet
PATCH  /api/vets/:id              Admin, or the vet themself    Body: name, speciality, experienceYears, phoneNumber, bio
DELETE /api/vets/:id              Admin     Deactivates the vet. 409 if they have pending or approved appointments
GET    /api/customers             Admin     Returns all customers
GET    /api/customers/:id         Admin, or the customer themself
PATCH  /api/customers/:id         Admin, or the customer themself    Body: name, phoneNumber, address, dateOfBirth. Only an admin can send banned
GET    /api/appointments          Logged in Query: status, page, limit. Customers get their own, vets get theirs, admins get all
POST   /api/appointments          Customer  Body: petId, vetId, date, startTime, endTime, reason, medicalHistory. 409 if the vet is busy
GET    /api/appointments/:id      Owner customer, owner vet, or admin (403 for anyone else)
PATCH  /api/appointments/:id      Body: { action: "cancel" | "reschedule" | "approve" | "reject" | "complete", ... }. Customer owner: cancel, reschedule. The vet: approve, reject, complete (notes)
POST   /api/auth/register         Public    Body: name, email, password, dateOfBirth
GET    /api/me                    Logged in Returns the current user
GET/POST /api/auth/[...nextauth]  Auth.js (session, csrf, signin, signout)

Business rules:
A pet can only be adopted while it is Available (one atomic update, so two customers cannot both win).
A customer can only book for a pet they adopted, with an active vet, and never over another active booking for the same vet (touching times such as 10:30 to 11:00 after 10:00 to 10:30 are allowed).
Customers cancel Pending or Approved visits and reschedule Pending ones. Vets approve or reject Pending visits and complete Approved ones, only their own.
A vet with pending or approved appointments cannot be deactivated. Banned customers and deactivated vets cannot log in, and an existing session stops working at once.
Only an admin can edit or remove pets, add vets, ban customers or read the customer list.


Links
Repository: https://github.com/wajiha-12/WEB-A3.git
video: https://canva.link/ev09lhnggzmh58c

Routes:
/: shows the home page with hero featured pets and services
/adopt: shows the pet list with search species and status filters and sorting
/adopt/ID: is the dynamic pet detail page with an adoption form and an unknown ID shows the not found page
/about:  shows information about the website
/login and /signup: show the login and signup forms
/welcome: shows a welcome screen then sends the user to their dashboard

Customer routes
/customer: shows the dashboard with live stats and action cards
/adopted-pets: shows the pets the customer adopted
/rehome: shows the rehome a pet form
/book-appt: shows the four step booking wizard
/upcoming-appt: shows pending and approved appointments
/cancel-appt: lets the customer cancel pending appointments
/modify-appt: lets the customer reschedule pending appointments
/profile: lets the customer edit their profile

Vet routes
/vet: shows the vet dashboard with live stats
/vet/appointments: shows links to the three appointment lists
/vet/appointments/waiting: lets the vet approve or reject requests
/vet/appointments/pending: lets the vet add notes and mark approved visits as done
/vet/appointments/past: shows completed visits with search and date filter
/vet/pets: shows all pets with search filter and sort
/vet/profile: lets the vet edit their profile

Admin routes
/admin: shows the admin dashboard with live stats
/admin/pets:lets the admin search modify and remove pets
/admin/pets/add: shows the add pet form
/admin/vets: shows all vets with search and sort
/admin/vets/add: shows the add vet form
/admin/vets/remove: lets the admin deactivate a vet
/admin/customers: all customers
/admin/customers/ban: lets the admin ban or unban customers

Contribution:
1. Wajiha: customer side

Pages
app/layout.tsx
app/page.tsx
app/not-found.tsx
app/about/page.tsx
app/login/page.tsx
app/signup/page.tsx
app/welcome/page.tsx
app/(customer)/layout.tsx
app/(customer)/customer/page.tsx
app/(customer)/adopted-pets/page.tsx
app/(customer)/rehome/page.tsx
app/(customer)/book-appt/page.tsx
app/(customer)/upcoming-appt/page.tsx
app/(customer)/cancel-appt/page.tsx
app/(customer)/modify-appt/page.tsx
app/(customer)/profile/page.tsx
app/adopt/page.tsx
app/adopt/loading.tsx
app/adopt/[id]/page.tsx

Components
components/PetBrowser.tsx
components/PetDetail.tsx
components/BookingWizard.tsx
components/PetForm.tsx
components/PetCard.tsx
components/AuthForm.tsx
components/WelcomeRedirect.tsx
components/Navbar.tsx
components/Footer.tsx

2. Afnan: vet side

Pages
app/vet/layout.tsx
app/vet/page.tsx
app/vet/appointments/page.tsx
app/vet/appointments/waiting/page.tsx
app/vet/appointments/pending/page.tsx
app/vet/appointments/past/page.tsx
app/vet/pets/page.tsx
app/vet/profile/page.tsx

Components
components/AppointmentList.tsx
components/ProfileForm.tsx
components/StatCards.tsx

3.Hanaa: admin side

Pages
app/admin/layout.tsx
app/admin/page.tsx
app/admin/pets/page.tsx
app/admin/pets/add/page.tsx
app/admin/vets/page.tsx
app/admin/vets/add/page.tsx
app/admin/vets/remove/page.tsx
app/admin/customers/page.tsx
app/admin/customers/ban/page.tsx

Components
components/VetBrowser.tsx
components/VetForm.tsx
components/VetCard.tsx
components/CustomerTable.tsx
components/AdminPetManager.tsx



----
all:
context/AppContext.tsx
types/index.ts
data/pets.ts
data/vets.ts
data/customers.ts
data/appointments.ts
lib/utils.ts
app/globals.css
components/Button.tsx
components/FormField.tsx
components/Modal.tsx
components/SearchBar.tsx
components/SelectFilter.tsx
components/StatusBadge.tsx
components/SectionHeading.tsx
components/ActionCard.tsx
components/PanelNav.tsx
components/RoleGuard.tsx
components/UserGreeting.tsx



AI tools used: claude to help with errors in some files and prisma


