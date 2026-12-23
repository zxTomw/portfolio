const root = document.documentElement;
const theme = document.querySelector<HTMLButtonElement>(".theme")!;
theme.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
theme.addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  root.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    /* Theme still applies for this page. */
  }
});

const clock = document.querySelector("#clock")!;
const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Toronto",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZoneName: "short",
});
function showTime() {
  clock.textContent = formatter.format(new Date());
  setTimeout(showTime, 60000 - (Date.now() % 60000));
}
showTime();

const jobs = [...document.querySelectorAll<HTMLDetailsElement>("#experience details")];
const expand = document.querySelector<HTMLButtonElement>("#expand")!;
const allOpen = () => jobs.every((job) => job.open);
function updateExpand() {
  const open = allOpen();
  expand.querySelector("span")!.textContent = open ? "Collapse all" : "Expand all";
  expand.dataset.expanded = String(open);
}
jobs.forEach((job) => job.addEventListener("toggle", updateExpand));
expand.addEventListener("click", () => {
  const open = !allOpen();
  jobs.forEach((job) => {
    job.open = open;
  });
});
function openLinkedJob() {
  if (location.hash === "#faire") jobs[0].open = true;
}
openLinkedJob();
window.addEventListener("hashchange", openLinkedJob);
document.querySelector('a[href="#faire"]')!.addEventListener("click", () => {
  jobs[0].open = true;
});

const copy = document.querySelector<HTMLButtonElement>("#copy")!;
const email = document.querySelector<HTMLAnchorElement>(".email-row a")!;
const copyStatus = document.querySelector(".email-row [role=status]")!;
let reset: number;
copy.addEventListener("click", async () => {
  window.clearTimeout(reset);
  try {
    await navigator.clipboard.writeText(email.textContent!.trim());
    copy.classList.add("copied");
    copyStatus.textContent = "Copied";
  } catch {
    window.getSelection()?.selectAllChildren(email);
    copyStatus.textContent = "Select and copy the address";
  }
  reset = window.setTimeout(() => {
    copy.classList.remove("copied");
    copyStatus.textContent = "";
  }, 2400);
});
