Members:
Wajiha Abbasi  24i-2059
Hanaa Sajid    24i-2029
Afnan Abbas    24i-

Group No: 25
Topic: Pet adoption (56)

Description:
FurEver lets customers adopt or rehome pets and book vet appointments. it lets vets approve and complete those appointments and lets admins manage pets, vets and customers

How to run: 
npm install
npm run dev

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
Hanaa:
Afnan:
Wajiha: 

1. customer side

Pages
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

2. vet side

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

3.admin side and public pages

Pages
app/layout.tsx
app/page.tsx
app/not-found.tsx
app/about/page.tsx
app/login/page.tsx
app/signup/page.tsx
app/welcome/page.tsx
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
components/AuthForm.tsx
components/WelcomeRedirect.tsx
components/Navbar.tsx
components/Footer.tsx

SHARED FILES built by all members together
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



Video link: 

Vercel link:
AI tools used: claude to help with errors in some files


