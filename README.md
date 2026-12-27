<p align="center">
  <img src="docs/banner.svg" alt="IronPulse Fitness: gym website demo" width="100%" />
</p>

<p align="center">
  <a href="https://ironpulse-fitness-orcin.vercel.app/"><b>View Live Demo →</b></a>
</p>

<p align="center">React · Vite · Tailwind CSS · Lucide Icons</p>

> [!NOTE]
> This is a **sample website**. The gym name, trainers, timings and prices are fictional.

## The problem it solves

Gym visitors often message just to ask about fees and timings, then never follow up. This site answers those questions up front and turns interest into a detailed WhatsApp inquiry.

| Visitor asks | The website answers with |
| :--- | :--- |
| What are your fees? | Clear plans with monthly and 3-month pricing |
| Are there ladies timings? | Separate ladies and gents schedules |
| Which program suits me? | A 3-step Plan Finder |
| Can I try it first? | A free trial form that opens WhatsApp |

## Highlights

<table>
  <tr>
    <td width="50%"><b>Plan Finder</b><br />Goal, group and time lead to a program, timing and fee.</td>
    <td width="50%"><b>Smart booking</b><br />Selections carry into the trial form automatically.</td>
  </tr>
  <tr>
    <td><b>Quick search</b><br />Jump straight to fees, timings or programs.</td>
    <td><b>Filterable gallery</b><br />Category filters with a full-size photo view.</td>
  </tr>
  <tr>
    <td><b>Responsive design</b><br />Separate hero images for mobile and desktop.</td>
    <td><b>Lighter images</b><br />Photos compressed with Sharp and lazy loaded.</td>
  </tr>
</table>

## Run locally

```bash
git clone https://github.com/mehreencodes/ironpulse-fitness.git
cd ironpulse-fitness
npm install
npm run dev
```

To use it for a real gym, update the WhatsApp number and address in `src/data/site.js`, the timings in `src/data/schedule.js` and the programs in `src/data/programs.js`. Plan prices are in `src/components/Plans.jsx` and `PlanFinder.jsx`.

---

<p align="center">
  Designed and built by <a href="https://github.com/mehreencodes"><b>Mehreen Khalid</b></a>
</p>