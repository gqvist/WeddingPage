import { useState } from "react";
import Header from "../components/header/Header.jsx";
import MainButton from "../components/mainbutton/MainButton.jsx";
import { TextField } from "../components/rsvpform/FormFields.jsx";
import ScriptHeading from "../components/scriptheading/ScriptHeading.jsx";
import { exampleRsvps } from "../data/exampleRsvps.js";
import { cn } from "../utils/cn.js";
import { downloadCsv } from "../utils/downloadCsv.js";

// Hidden page for the two of us: not linked from the menu, only reached at /#/admin.
// Design only for now: the login accepts anything and the answers are example data.
// TODO: Real login and data from the database. Hiding the page is not security,
// the answers must be protected by the backend.

function formatDate(isoDate) {
  return new Date(isoDate).toLocaleString("sv-SE", {
    dateStyle: "short",
    timeStyle: "short",
  });
}

// One list of columns, used by both the table and the exported file.
// isShort: keep the text on one line in the table.
const columns = [
  { header: "Namn", value: (rsvp) => rsvp.name, isShort: true },
  { header: "Mejl", value: (rsvp) => rsvp.email, isShort: true },
  {
    header: "Kommer",
    value: (rsvp) => (rsvp.attending ? "Ja" : "Nej"),
    isShort: true,
  },
  { header: "Delar av dagen", value: (rsvp) => rsvp.parts, isShort: true },
  { header: "Allergier och kost", value: (rsvp) => rsvp.allergies },
  { header: "Övrigt", value: (rsvp) => rsvp.other },
  {
    header: "Svarade",
    value: (rsvp) => formatDate(rsvp.answeredAt),
    isShort: true,
  },
];

function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleLogin(event) {
    event.preventDefault();
    // TODO: Log in for real here.
    setIsLoggedIn(true);
  }

  return (
    <>
      <Header isSolid />

      {/* pt-16 / md:pt-25 leaves room for the fixed header. */}
      <div className="flex-auto bg-cream px-6 pt-16 pb-16 text-[0.9375rem] text-olive md:px-11 md:pt-25">
        {isLoggedIn ? (
          <RsvpList
            rsvps={exampleRsvps}
            onLogout={() => setIsLoggedIn(false)}
          />
        ) : (
          <LoginForm onSubmit={handleLogin} />
        )}
      </div>
    </>
  );
}

function LoginForm({ onSubmit }) {
  return (
    <div className="mx-auto max-w-sm px-5">
      <ScriptHeading as="h1" className="mt-15">
        Logga in
      </ScriptHeading>

      <form className="mt-12 space-y-5" onSubmit={onSubmit}>
        <TextField label="Mejl" type="email" autoComplete="username" />
        <TextField
          label="Lösenord"
          type="password"
          autoComplete="current-password"
        />

        <div className="flex justify-end pt-5">
          <MainButton type="submit" variant="olive">
            Logga in
          </MainButton>
        </div>
      </form>
    </div>
  );
}

function RsvpList({ rsvps, onLogout }) {
  const attendingCount = rsvps.filter((rsvp) => rsvp.attending).length;
  const notAttendingCount = rsvps.length - attendingCount;

  function handleExport() {
    const today = new Date().toLocaleDateString("sv-SE");
    downloadCsv(`osa-svar-${today}.csv`, columns, rsvps);
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mt-6 flex h-4 justify-end">
        <button
          className="cursor-pointer text-xs font-medium text-khaki hover:opacity-75"
          type="button"
          onClick={onLogout}
        >
          Logga ut
        </button>
      </div>

      <ScriptHeading as="h1" className="mt-5.5">
        Svar
      </ScriptHeading>

      <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <dl className="flex gap-8">
          <Count label="Svar" value={rsvps.length} />
          <Count label="Kommer" value={attendingCount} />
          <Count label="Kommer inte" value={notAttendingCount} />
        </dl>

        <MainButton variant="olive" onClick={handleExport}>
          Ladda ner Excel-fil
        </MainButton>
      </div>

      {/* The table scrolls sideways on small screens instead of squeezing the columns. */}
      <div className="mt-8 overflow-x-auto rounded-[0.3rem] border border-sand bg-white">
        <table className="w-full min-w-[56rem] text-left text-[0.8125rem]">
          <thead className="bg-olive text-cream">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.header}
                  className="px-3 py-2.5 font-medium whitespace-nowrap"
                  scope="col"
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rsvps.map((rsvp) => (
              <tr key={rsvp.id} className="border-t border-sand align-top">
                {columns.map((column) => (
                  <td
                    key={column.header}
                    className={cn(
                      "px-3 py-2.5",
                      column.isShort && "whitespace-nowrap",
                    )}
                  >
                    {column.value(rsvp)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Count({ label, value }) {
  return (
    <div>
      <dt className="text-xs text-taupe">{label}</dt>
      <dd className="text-2xl font-medium">{value}</dd>
    </div>
  );
}

export default AdminPage;
