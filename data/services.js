/*
  PROCESS – all services in one place.
  The home page, the category pages and (later) a chat bot all read this file.

  For each service you can fill in:
    price:  e.g. "₹5 per page", "₹150 – ₹400", "From ₹250"   (leave "" to show "Ask for price")
    time:   e.g. "10 minutes", "Same day", "2–3 days"          (leave "" to hide)
    note:   anything a customer should bring or know           (leave "" to hide)
    available: set to false to hide a service for a while

  image: a photo in media/web (without .jpg); "-sm" is the small version
*/
window.PROCESS = {
  phone: "919895431044",
  categories: [
    {
      id: "photos",
      image: "media/web/shelves",
      name: "Photos & albums",
      short: "Photos",
      line: "Prints from your phone, polaroids and albums.",
      color: "#ffd23f",
      services: [
        { name: "Epson photo printing", desc: "Prints from your phone, pen drive or WhatsApp, from small to large sizes.", price: "", time: "", note: "", available: true },
        { name: "Polaroids", desc: "Polaroid-style prints of your photos. For walls, gifts and scrapbooks.", price: "", time: "", note: "", available: true },
        { name: "Album making", desc: "Photo albums for weddings, birthdays, trips and college memories.", price: "", time: "", note: "", available: true }
      ]
    },
    {
      id: "printing",
      image: "media/web/press-labels",
      name: "Printing & copies",
      short: "Printing",
      line: "Colour and B/W prints, photostat, big sizes up to A0.",
      color: "#a8c5ff",
      services: [
        { name: "Colour printing", desc: "Colour prints of documents, posters and notes.", price: "", time: "", note: "", available: true },
        { name: "Black & white printing", desc: "Notes, records, forms and documents.", price: "", time: "", note: "", available: true },
        { name: "Photostat", desc: "Copies of documents, certificates and books.", price: "", time: "", note: "", available: true },
        { name: "A0, A1, A2 printing", desc: "Large prints for plans, charts, posters and project work.", price: "", time: "", note: "", available: true },
        { name: "Project printing", desc: "Project reports and theses, printed and ready to bind.", price: "", time: "", note: "", available: true },
        { name: "Lamination", desc: "Protect certificates, ID cards and documents.", price: "", time: "", note: "", available: true }
      ]
    },
    {
      id: "custom",
      image: "media/web/lanyards",
      name: "T-shirts, badges & ID cards",
      short: "Custom prints",
      line: "Your design on t-shirts, badges, name tags and ID cards.",
      color: "#ff7ab8",
      services: [
        { name: "T-shirt printing", desc: "Your design, name or photo on a t-shirt. One piece or a full team set.", price: "", time: "", note: "", available: true },
        { name: "Screen printing", desc: "For bulk orders on fabric, bags and more.", price: "", time: "", note: "", available: true },
        { name: "Button badges", desc: "Round pin badges with your own design. For clubs, events and gifts.", price: "", time: "", note: "", available: true },
        { name: "Badges", desc: "Printed badges for staff, events and college fests.", price: "", time: "", note: "", available: true },
        { name: "Name tags", desc: "For staff, events and conferences.", price: "", time: "", note: "", available: true },
        { name: "ID cards", desc: "For schools, colleges, offices and events.", price: "", time: "", note: "", available: true }
      ]
    },
    {
      id: "business",
      image: "media/web/cards",
      name: "Cards, DTP & business",
      short: "Business",
      line: "Invitations, letterheads, bill books, seals and design.",
      color: "#ffb199",
      services: [
        { name: "Invitation cards", desc: "Wedding, housewarming, birthday and function invitations.", price: "", time: "", note: "", available: true },
        { name: "DTP & designing", desc: "Typing, layout and design work for any document or print.", price: "", time: "", note: "", available: true },
        { name: "Letterheads", desc: "Printed letterheads for your shop, office or business.", price: "", time: "", note: "", available: true },
        { name: "Bill books", desc: "Bill books and receipt books with your shop name.", price: "", time: "", note: "", available: true },
        { name: "LMO sheets", desc: "Ask us for sizes and quantities.", price: "", time: "", note: "", available: true },
        { name: "Rubber seals", desc: "Seals for shops, offices and institutions.", price: "", time: "", note: "", available: true }
      ]
    },
    {
      id: "binding",
      image: "media/web/thesis",
      name: "Binding",
      short: "Binding",
      line: "Hard, soft and wiro binding for projects and notes.",
      color: "#9fe8d6",
      services: [
        { name: "Hard binding", desc: "For project reports, theses and records.", price: "", time: "", note: "", available: true },
        { name: "Soft binding", desc: "For notes, assignments and copies.", price: "", time: "", note: "", available: true },
        { name: "Wiro binding", desc: "Spiral binding that opens flat. Good for notes and presentations.", price: "", time: "", note: "", available: true }
      ]
    },
    {
      id: "online",
      image: "media/web/fastag",
      name: "Online services",
      short: "Online",
      line: "Applications, registrations, FASTag, tickets and internet.",
      color: "#c9b6ff",
      services: [
        { name: "FASTag", desc: "Get a FASTag for your vehicle.", price: "", time: "", note: "Bring your RC and ID.", available: true },
        { name: "PAN card", desc: "New PAN card applications and corrections.", price: "", time: "", note: "", available: true },
        { name: "Passport application", desc: "Fill and submit your passport application online.", price: "", time: "", note: "", available: true },
        { name: "PSC registration", desc: "Kerala PSC one-time registration, applications and related work.", price: "", time: "", note: "", available: true },
        { name: "University & board applications", desc: "Admissions, exam registrations and forms.", price: "", time: "", note: "", available: true },
        { name: "Exam applications & results", desc: "Apply for exams and get results printed.", price: "", time: "", note: "", available: true },
        { name: "IRCTC train tickets", desc: "Book train tickets with help from the staff.", price: "", time: "", note: "", available: true },
        { name: "Email & fax", desc: "Send and receive email and fax.", price: "", time: "", note: "", available: true },
        { name: "Internet café", desc: "Computers with fast internet for your own work.", price: "", time: "", note: "", available: true }
      ]
    }
  ]
};
