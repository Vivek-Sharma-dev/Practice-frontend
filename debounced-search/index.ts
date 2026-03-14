const inp = document.querySelector<HTMLInputElement>("#inp");

let timer: number;
const searchQuery = (event: HTMLInputElement) => {
  if (event?.value === "") return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log(event?.value);
  }, 500);
};
inp?.addEventListener("input", () => {
  searchQuery(inp);
});
