const inp = document.querySelector<HTMLInputElement>("#inp");

let timer: number | undefined;
const searchQuery = (event: HTMLInputElement) => {
  if (event?.value.trim() === "") return;
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log(event?.value);
  }, 500);
};
inp?.addEventListener("input", () => {
  searchQuery(inp);
});
