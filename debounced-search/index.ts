const inp = document.querySelector<HTMLInputElement>("#inp");

let timer: number | undefined;
const searchQuery = (event: HTMLInputElement) => {
  clearTimeout(timer);
  if (event?.value.trim() === "") return;
  timer = setTimeout(() => {
    console.log(event?.value);
  }, 500);
};
inp?.addEventListener("input", () => {
  searchQuery(inp);
});
